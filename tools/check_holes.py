"""Where can the visitor look behind the scenes? The browser draws only the front of a face, so a slit in a
piece of furniture that shows the back of its other side is a hole there: one sees the sunlit floor through it.

.venv/bin/python tools/run_blender.py -- -b --factory-startup --python-exit-code 1 -P tools/check_holes.py -- [--rays=20000] [--every=40] [--rows=40] [--views=1]
Shoots rays from the twelve fixed views and along the camera route. Prints the bodies whose back side is hit first
(share of all rays in millionths, what shows instead, one place in plan millimetres). With --views=1 one ray for
every pixel of the fixed views instead, and the pixels as a box per body. The whole list goes to build/holes.txt.
"""
import json, math, sys, time
from collections import defaultdict
from pathlib import Path
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[1]; OUT = open(ROOT / "build/holes.txt", "w")
def say(*a): print(*a, flush=True); print(*a, file=OUT, flush=True)
opt = dict(a[2:].split("=") for a in sys.argv[sys.argv.index("--") + 1:]) if "--" in sys.argv else {}
RAYS, EVERY, ROWS = (int(opt.get(k, v)) for k, v in (("rays", 20000), ("every", 40), ("rows", 40)))
S = np.load(ROOT / "build/soup.npz"); J = json.loads((ROOT / "build/soup.json").read_text())
name = [m.split("|")[0] for m in J["materials"]]; made = J["made"]; things = J["things"]
P, M, C, T = S["P"], S["mat"], S["coll"], S["thing"]
def line(m): return made.get(m) or made.get(m.split("|")[0]) or {}
glass = [i for i, m in enumerate(name) if m.startswith("glass")]
both = {i for i, m in enumerate(J["materials"]) if line(m).get("kind") == "leaf" or line(m).get("cut") or line(m).get("cover") or "leaf" in m}
keep = np.flatnonzero(~np.isin(M, glass) & (C != J["coll"].index("PLANVIEW")))
Q = P[keep]; same = (Q[:, 3] == Q[:, 2]).all(-1)
tree = BVHTree.FromPolygons(Q.reshape(-1, 3).tolist(), [(4 * i, 4 * i + 1, 4 * i + 2) if s else (4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 3) for i, s in enumerate(same)], epsilon=0.0)
mat, thing = M[keep], T[keep]
views = json.loads((ROOT / "model/views.json").read_text())["views"]; tour = json.loads((ROOT / "build/tour_camera.json").read_text())
eyes = [(v["id"], (v["eye"][0] / 1000, -v["eye"][1] / 1000, (v["eye"][2] if len(v["eye"]) > 2 else 1600) / 1000)) for v in views if not v.get("plan")]
eyes += [(f"frame {i}", (p[0], p[1], 1.6)) for i, p in enumerate(tour["poses"]) if i % EVERY == 0]
if "views" in opt:                                                             # one ray per pixel, 1600 x 900, as the browser's camera sees it
    W, H = 1600, 900
    for v in views:
        if v.get("plan"): continue
        e, l = (np.array([p[0], -p[1], p[2]], float) / 1000 for p in (v["eye"] + [1600][:3 - len(v["eye"])], v["look"] + [1600][:3 - len(v["look"])])); f = l - e; f /= np.linalg.norm(f); r = np.cross(f, (0, 0, 1)); r /= np.linalg.norm(r); u = np.cross(r, f)
        t = math.tan(math.radians(v["hfov"]) / 2); x, y = np.meshgrid((np.arange(W) + .5) / W * 2 - 1, 1 - (np.arange(H) + .5) / H * 2); y = y * H / W - 2 * v.get("shift", 0)
        D = f + (x * t)[..., None] * r + (y * t)[..., None] * u; box = {}; eye = Vector(e)
        for j in range(H):
            for i, d in enumerate(D[j].tolist()):
                d = Vector(d).normalized(); hit, n, k, dist = tree.ray_cast(eye, d)
                if hit is None or n.dot(d) <= 1e-4 or int(mat[k]) in both: continue
                a = (things[thing[k]]["name"], name[mat[k]]); first = hit.copy(); at = [round(hit.x * 1000), round(-hit.y * 1000), round(hit.z * 1000)]
                for _ in range(40):
                    hit, n, k, dist = tree.ray_cast(hit + d * 2e-5, d)
                    if hit is None or n.dot(d) < 0 or int(mat[k]) in both: break
                if hit and (first - hit).length < .012: continue
                b = box.setdefault(a, [0, i, j, i, j, at, {}]); b[0] += 1; b[1], b[2], b[3], b[4] = min(b[1], i), min(b[2], j), max(b[3], i), max(b[4], j); w = things[thing[k]]["name"] + "/" + name[mat[k]] if hit else "nothing"; b[6][w] = b[6].get(w, 0) + 1
        say(f'{v["id"]}: {sum(b[0] for b in box.values())} pixels')
        for a, b in sorted(box.items(), key=lambda q: -q[1][0])[:ROWS]: say(f'  {b[0]:5}  {a[0][:26]:26} {a[1][:12]:12} {str(b[1:5]):24} shows {max(b[6].items(), key=lambda q: q[1])[0][:40]:40} {b[5]}')
    sys.exit()
rng = np.random.default_rng(7); got = defaultdict(lambda: [0, 0, {}, None, 0]); total = bad = 0; t0 = time.time()
for label, eye in eyes:
    d = rng.normal(size=(RAYS * (4 if label[0] == "0" or label[0] == "1" else 1), 3)); d[:, 2] *= .8; d /= np.linalg.norm(d, axis=1)[:, None]; e = Vector(eye)
    for v in d.tolist():
        v = Vector(v); hit, n, i, dist = tree.ray_cast(e, v); total += 1
        if hit is None or n.dot(v) <= 1e-4 or int(mat[i]) in both: continue
        first = (i, hit.copy(), dist)
        for _ in range(40):                                                    # what shows instead: the next face that looks at us
            hit, n, i, dist = tree.ray_cast(hit + v * 2e-5, v)
            if hit is None or n.dot(v) < 0 or int(mat[i]) in both: break
        behind = (first[1] - hit).length if hit else 99
        if behind < .012: continue                                             # a lining right behind it: nobody sees a difference
        bad += 1; g = got[(things[thing[first[0]]]["name"], name[mat[first[0]]])]; g[0] += 1
        what = (things[thing[i]]["name"] + "/" + name[mat[i]]) if hit else "nothing"; g[2][what] = g[2].get(what, 0) + 1
        if g[3] is None or first[2] < g[4]: g[3], g[4] = (label, [round(first[1].x * 1000), round(-first[1].y * 1000), round(first[1].z * 1000)]), first[2]
say(f"{len(eyes)} places, {total} rays, {time.time() - t0:.0f} s")
for (a, b), g in sorted(got.items(), key=lambda x: -x[1][0])[:ROWS]:
    top = max(g[2].items(), key=lambda x: x[1]); say(f"{g[0] / total * 1e6:8.1f}  {a[:30]:30} {b[:13]:13} shows {top[0][:44]:44} from {g[3][0]:22} {g[4]:5.2f} m at {g[3][1]}")
say(f"HOLES: {bad} of {total} rays = {bad / total * 1e6:.0f} in a million, {len(got)} kinds")
