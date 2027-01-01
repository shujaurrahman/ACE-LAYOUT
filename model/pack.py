"""Give every face its cell (room or open area), its zone and its place in the light map.
    .venv/bin/python model/pack.py [--cap=190]
build/model/*.npz|json (from make.py) + web/data/plan.json -> build/ready/*.npz|json, build/ready/_charts.npz
Faces of moving parts get light per corner, everything else keeps the class the kit chose. Run it after make.py, before tools/build_office.py."""
import glob, json, math, os, sys, time
from multiprocessing import Pool
import numpy as np
from PIL import Image, ImageDraw
from scipy import ndimage, signal
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); RAW = os.path.join(ROOT, "build", "model"); OUT = os.path.join(ROOT, "build", "ready")
SIZE = 2048; GAP = 8; STEP = 4                                             # texels: map, free space between two pieces, raster of the packer
ZONES = [("lobby", ["LIFT-LOBBY", "WEST-COMMON", "SERVICE-NW", "SERVICE-SW"]), ("reception", ["RECEPTION", "RECEPTION-EXIT"]), ("desks_nw", ["WS-NW", "PASSAGE-N", "REPRO"]),
         ("cabins", ["CABIN-01", "CABIN-02", "CABIN-03", "CABIN-04"]), ("desks_ne", ["WS-N-WALL", "WS-NE", "BOOTHS", "AISLE-NE", "WS-MID"]), ("collab", ["PASSAGE-MAIN", "COLLAB", "AISLE-EAST"]),
         ("conference", ["CONFERENCE"]), ("desks_se", ["WS-SE", "PASSAGE-S", "AISLE-SE", "WAITING", "VESTIBULE"]), ("heads", ["MEETING-01", "MEETING-02", "HEAD-CABIN-01", "HEAD-CABIN-02"]),
         ("cafe", ["CAFETERIA", "TOILET-LOBBY", "CAFE-ENTRY"]), ("wet", ["FEMALE-TOILET", "MALE-TOILET", "STORE", "SERVER", "BATTERY-UPS", "STAIR"])]
ZONE_OF = {c: i for i, (_, cs) in enumerate(ZONES) for c in cs}
PLAIN = {"SERVICE-NW", "SERVICE-SW", "SERVER", "BATTERY-UPS", "STAIR", "STORE"}      # rooms nobody looks at closely


def cells():
    """20 mm raster of cell numbers, names, and which points lie outside the building."""
    P = json.load(open(os.path.join(ROOT, "web/data/plan.json"))); x0, z0, x1, z1 = P["bounds"]; x0 -= .4; z0 -= .4; n = (int((x1 + .4 - x0) / .02) + 1, int((z1 + .4 - z0) / .02) + 1)
    names = [r["id"] for r in P["rooms"]] + [a["id"] for a in P["areas"]]; g = Image.new("I", n, 0); d = ImageDraw.Draw(g); px = lambda r: [((x - x0) / .02, (z - z0) / .02) for x, z in r]
    for i, a in reversed(list(enumerate(P["areas"], len(P["rooms"])))): r = a["rect"]; d.rectangle([*px([r[:2]])[0], *px([r[2:]])[0]], fill=i + 1)         # smallest last, so that it wins
    o = Image.new("L", n, 0); ImageDraw.Draw(o).polygon(px(P["outline"]), fill=1); walk = np.array(g); walk[np.array(o) == 0] = 0
    for s in P["solids"]:                                                   # walls divide the areas; what stands in a room belongs to it
        if s["kind"] in ("wall", "column", "shaft", "glass"): m = Image.new("L", n, 0); ImageDraw.Draw(m).polygon(px(s["ring"]), fill=1); walk[np.array(m) > 0] = 0
    g = Image.fromarray(walk.astype(np.int32), "I"); d = ImageDraw.Draw(g)
    for i, r in enumerate(P["rooms"]): d.polygon(px(r["ring"]), fill=i + 1)
    a = np.array(g); near = ndimage.distance_transform_edt(a == 0, return_distances=False, return_indices=True); full = a[near[0], near[1]] - 1
    missing = [c for c in names if c not in ZONE_OF]
    if missing: raise SystemExit(f"cells without a zone: {missing}")
    return dict(grid=full.astype(np.int16), x0=x0, z0=z0, names=names, outside=np.array(o) == 0)


def look_up(C, p):
    """Cell of points given in Blender metres (y points north)."""
    i = np.clip(((p[:, 0] - C["x0"]) / .02).astype(int), 0, C["grid"].shape[1] - 1); j = np.clip(((-p[:, 1] - C["z0"]) / .02).astype(int), 0, C["grid"].shape[0] - 1); return C["grid"][j, i], C["outside"][j, i]


def weight(coll, name, down, top=False):
    if coll == "CEILING" or down: return .72
    if top and coll in ("FURNITURE", "DETAIL"): return 1.9                     # table tops carry the small things people look at: finer shadows
    return 1.2 if name.startswith("FLOOR") or coll == "FURNITURE" else .96


def place(job):
    """Pack the pieces of one zone. pieces = [(w m, h m, weight, polygons or None)] -> best scale and places. Raster packer: shapes with holes let others in."""
    zone, pieces, cap = job; n = SIZE // STEP
    def attempt(s):
        occ = np.zeros((n, n), np.uint8); got = []; dims = []
        for w, h, k, shape in pieces:
            turn = h > w; a, b = (h, w) if turn else (w, h); D = min(s * k, (SIZE - GAP - 2) / max(a, 1e-6)); dims.append((turn, max(2, round(a * D) + 1), max(2, round(b * D) + 1)))
        order = sorted(range(len(pieces)), key=lambda i: (-dims[i][2], -dims[i][1])); res = [None] * len(pieces)
        for i in order:
            turn, a, b = dims[i]; ca = -(-(a + GAP) // STEP); cb = -(-(b + GAP) // STEP); shape = pieces[i][3]
            if shape is not None and min(ca, cb) > 6:
                w, h = pieces[i][:2]; im = Image.new("L", (ca, cb), 0); d = ImageDraw.Draw(im); fx = (a - 1) / (h if turn else w) / STEP; fy = (b - 1) / (w if turn else h) / STEP
                for f in shape: d.polygon([((v if turn else u) * fx + .5 * GAP / STEP, (u if turn else v) * fy + .5 * GAP / STEP) for u, v in f], fill=1)
                mask = ndimage.binary_dilation(np.array(im) > 0, iterations=2); hit = signal.fftconvolve(occ.astype(np.float32), mask[::-1, ::-1].astype(np.float32), "valid") > .5; free = ~hit
            else:
                S = np.zeros((n + 1, n + 1), np.int32); S[1:, 1:] = occ.cumsum(0, dtype=np.int32).cumsum(1, dtype=np.int32); mask = None
                if ca > n or cb > n: return None
                free = S[cb:, ca:] - S[:-cb, ca:] - S[cb:, :-ca] + S[:-cb, :-ca] == 0
            y = np.flatnonzero(free.any(1))
            if not len(y): return None
            y = y[0]; x = int(np.argmax(free[y])); part = occ[y:y + cb, x:x + ca]; part |= 1 if mask is None else mask.astype(np.uint8); res[i] = (x * STEP + GAP // 2, int(y) * STEP + GAP // 2, a, b, turn)
        return res
    lo, best = 20., None; hi = cap
    r = attempt(hi)
    if r: return zone, hi, r
    for _ in range(7):
        mid = math.sqrt(lo * hi); r = attempt(mid)
        if r: lo, best = mid, r
        else: hi = mid
    if best is None: best = attempt(lo)
    if best is None: raise RuntimeError(f"zone {zone} does not fit")
    return zone, lo, best


def overlaps(mods):
    """Draw every piece twice, forwards and backwards: a texel with two owners differs. Then look for a second owner within 4 texels."""
    bad = 0
    for zn in range(len(ZONES)):
        maps = [Image.new("I", (SIZE, SIZE), 0) for _ in (0, 1)]; dr = [ImageDraw.Draw(i) for i in maps]; todo = []
        for m, v in mods.items():
            f = np.flatnonzero(v[4] == zn); todo += list(zip((v[5][f] * SIZE - .5).round(3).tolist(), (v[7][f] + 1).tolist()))
        for d, t in zip(dr, (todo, todo[::-1])):
            for uv, c in t: d.polygon([tuple(p) for p in uv], fill=c)
        a, b = (np.array(i) for i in maps); k = int((a != b).sum()); hi = ndimage.maximum_filter(a, 9); lo = -ndimage.maximum_filter(np.where(a > 0, -a, -2 ** 30), 9); near = int(((a > 0) & (hi != lo)).sum()); bad += k + near
        if k or near: print(f"  zone {ZONES[zn][0]}: {k} texels with two owners, {near} texels closer than 4 to another piece")
    return bad


def main():
    t0 = time.time(); cap = float(next((a[6:] for a in sys.argv if a.startswith("--cap=")), 190)); C = cells(); os.makedirs(OUT, exist_ok=True)
    np.savez(os.path.join(OUT, "_cells.npz"), grid=C["grid"], x0=C["x0"], z0=C["z0"], names=np.array(C["names"]), outside=C["outside"], zone=np.array([ZONE_OF[c] for c in C["names"]]), zones=np.array([z for z, _ in ZONES]))
    zone_of = np.array([ZONE_OF[c] for c in C["names"]]); mods = {}; jobs = [[] for _ in ZONES]; back = [[] for _ in ZONES]; plain = np.array([c in PLAIN for c in C["names"]])
    for f in sorted(glob.glob(RAW + "/[!_]*.json")):
        m = os.path.basename(f)[:-5]; ix = json.load(open(f)); z = np.load(f[:-5] + ".npz"); a = {k: z[k] for k in z.files}; parts = []; arr = {k: [] for k in ("P", "N", "UV", "LM", "CH", "T")}; at = 0
        for p in ix["parts"]:
            its = []
            for i in p["items"]:
                s = slice(i["a"], i["a"] + i["n"]); light = i["light"]; q = {k: a[k][s] for k in arr}
                if p["move"] and light == "lm":                             # a moving part cannot use a map: it would show the light of its old place
                    M = kit.Mesh(*(q[k] for k in ("P", "N", "UV", "LM", "CH", "T"))).dice(250); q = {k: getattr(M, k) for k in arr}; light = "vx"
                for k in arr: arr[k].append(q[k].astype(np.int32 if k == "CH" else np.float32))
                its.append(dict(mat=i["mat"], a=at, n=len(q["P"]), light=light)); at += len(q["P"])
            parts.append({**p, "items": its})
        b = {k: np.concatenate(v) for k, v in arr.items()}; P = b["P"]; tri = np.abs(P[:, 3] - P[:, 2]).max(1) < 1e-9; w = np.where(tri, 3, 4); c = np.where(tri[:, None], P[:, :3].mean(1), P.mean(1))
        nrm = np.cross(P[:, 2] - P[:, 0], P[:, 3] - P[:, 1]); nrm[tri] = np.cross(P[tri, 1] - P[tri, 0], P[tri, 2] - P[tri, 0]); area = np.linalg.norm(nrm, axis=1) / 2; nrm /= np.maximum(area[:, None] * 2, 1e-12)
        cell, out = look_up(C, c + nrm * .08); ZONE = np.full(len(P), -1, np.int16); LM = np.zeros((len(P), 4, 2), np.float32); CHART = np.full(len(P), -1, np.int32)
        for p in parts:
            if not p["items"]: continue
            s = slice(p["items"][0]["a"], p["items"][-1]["a"] + p["items"][-1]["n"]); e = P[s].reshape(-1, 3); 
            if (np.ptp(e, axis=0)[:2] < 4).all() and p["coll"] not in ("SHELL", "CEILING") and not p["name"].startswith("FLOOR"): cell[s] = np.argmax(np.bincount(cell[s], np.maximum(area[s], 1e-9), minlength=len(C["names"])))
            for i in p["items"]:
                if i["light"] != "lm": continue
                s = np.arange(i["a"], i["a"] + i["n"]); ch = b["CH"][s]
                if (ch < 0).any(): raise SystemExit(f"{m} {p['name']} {i['mat']}: faces without a chart")
                for k in np.unique(ch):
                    f = s[ch == k]; uv = b["LM"][f]; lo = uv.reshape(-1, 2).min(0); wh = np.maximum(uv.reshape(-1, 2).max(0) - lo, 1e-4); home = np.argmax(np.bincount(cell[f], np.maximum(area[f], 1e-9), minlength=len(C["names"]))); zn = zone_of[home]
                    big = area[f] > 1e-7; full = area[f].sum() / (wh[0] * wh[1]); k_ = weight(p["coll"], p["name"], (nrm[f] * area[f, None]).sum(0)[2] < -.5 * area[f].sum(), (nrm[f] * area[f, None]).sum(0)[2] > .5 * area[f].sum() and area[f].sum() < 6)
                    if out[f][np.argmax(area[f])] or plain[home]: k_ *= .35
                    jobs[zn].append((float(wh[0]), float(wh[1]), k_, [q[:3] if t else q for q, t in zip((uv[big] - lo).tolist(), tri[f][big])] if full < .8 and wh.min() > .3 else None)); back[zn].append((m, f, lo, wh)); ZONE[f] = zn
        mods[m] = (ix, parts, b, cell, ZONE, LM, out, CHART)
    with Pool(min(8, len(ZONES))) as pool: done = pool.map(place, [(i, j, cap) for i, j in enumerate(jobs) if j], chunksize=1)
    rows = []
    for zn, scale, res in done:
        used = 0
        for (m, f, lo, wh), (x, y, a, b_, turn) in zip(back[zn], res):
            uv = (mods[m][2]["LM"][f] - lo) / wh; uv = uv[..., ::-1] if turn else uv; mods[m][5][f] = ((uv * (a - 1, b_ - 1)) + (x + .5, y + .5)) / SIZE; mods[m][7][f] = len(rows); rows.append((zn, x, y, a, b_)); used += a * b_
        print(f"zone {zn:2d} {ZONES[zn][0]:11s} {len(res):4d} pieces, {scale:5.0f} px/m, {100 * used / SIZE ** 2:3.0f} % of the map")
    np.savez(os.path.join(OUT, "_charts.npz"), charts=np.array(rows, np.int32), density=np.array([(z, s) for z, s, _ in done]))
    bad = overlaps(mods)
    for m, (ix, parts, b, cell, ZONE, LM, out, CHART) in mods.items():
        t = os.path.join(OUT, f"{m}.{os.getpid()}.tmp")
        with open(t, "wb") as f: np.savez(f, P=b["P"], N=b["N"], UV=b["UV"], T=b["T"], LM=LM, ZONE=ZONE, CELL=cell, OUTSIDE=out, CHART=CHART)
        os.replace(t, os.path.join(OUT, m + ".npz"))
        with open(t, "w") as f: json.dump(dict(parts=parts, lamps=ix["lamps"]), f)
        os.replace(t, os.path.join(OUT, m + ".json"))
    for f in glob.glob(OUT + "/[!_]*.json"):
        if os.path.basename(f)[:-5] not in mods: os.remove(f); os.remove(f[:-5] + ".npz")
    print(f"{'PACK OK' if not bad else 'PACK FAILED'} {len(mods)} modules, {sum(len(v[2]['P']) for v in mods.values())} faces, {bad} texels shared or closer than 4 texels, {time.time() - t0:.0f} s"); sys.exit(1 if bad else 0)


if __name__ == "__main__": main()
