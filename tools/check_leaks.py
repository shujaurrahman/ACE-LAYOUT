"""Is the office light-tight? Rays from inside every room; a ray that leaves the model and does not pass a
window glass is a leak, and daylight would come in there.

.venv/bin/python tools/run_blender.py -- -b --factory-startup --python-exit-code 1 -P tools/check_leaks.py
Reads build/soup.npz (scene dump) and web/data/plan.json. Prints LEAKS OK or the places.
"""
import json, math, sys
from collections import Counter
from pathlib import Path
import numpy as np
from mathutils import Vector
from mathutils.bvhtree import BVHTree

ROOT = Path(__file__).resolve().parents[1]
S = np.load(ROOT / "build/soup.npz")
J = json.loads((ROOT / "build/soup.json").read_text())
plan = json.loads((ROOT / "web/data/plan.json").read_text())
mat = [m.split("|")[0] for m in J["materials"]]
P, M, C = S["P"], S["mat"], S["coll"]
clear = [i for i, m in enumerate(mat) if m in ("glass", "glass_band")]
keep = ~np.isin(M, clear) & (C != J["coll"].index("PLANVIEW"))
window = np.isin(M, [i for i, m in enumerate(mat) if m == "glass_window"])[keep]
V = P[keep].reshape(-1, 3)
faces = [(4 * i, 4 * i + 1, 4 * i + 2, 4 * i + 3) for i in range(int(keep.sum()))]
same = (P[keep][:, 3] == P[keep][:, 2]).all(-1)
faces = [f[:3] if s else f for f, s in zip(faces, same)]
tree = BVHTree.FromPolygons(V.tolist(), faces, epsilon=0.0)
print("faces", len(faces), flush=True)

out = np.array(plan["outline"], float)          # metres, x east, z south
if np.abs(out).max() > 100:
    out /= 1000
rng = np.random.default_rng(4)
def directions(n):
    d = rng.normal(size=(n, 3))
    return d / np.linalg.norm(d, axis=1)[:, None]

def inside(ring, x, z):
    c = False
    for (x0, z0), (x1, z1) in zip(ring, np.roll(ring, -1, 0)):
        if (z0 > z) != (z1 > z) and x < (x1 - x0) * (z - z0) / (z1 - z0) + x0:
            c = not c
    return c

def leave(p, d):
    """Where the ray crosses the outside of the building: (kind, x, z, height)."""
    best = (1e9, None)
    for h, name in ((3.13, "top"), (-.02, "bottom")):
        t = (h - p[2]) / d[2] if abs(d[2]) > 1e-9 else -1
        if t > 0:
            q = p + t * d
            if inside(out, q[0], -q[1]):
                best = min(best, (t, name), key=lambda a: a[0])
    for (x0, z0), (x1, z1) in zip(out, np.roll(out, -1, 0)):
        a, b = np.array((x0, -z0)), np.array((x1, -z1))
        e = b - a
        k = d[0] * -e[1] + d[1] * e[0]
        if abs(k) < 1e-12:
            continue
        w = a - p[:2]
        t, s = (w[0] * -e[1] + w[1] * e[0]) / k, (d[0] * w[1] - d[1] * w[0]) / k
        if t > 0 and 0 <= s <= 1:
            best = min(best, (t, "side"), key=lambda a: a[0])
    q = p + best[0] * d
    return best[1], q

spots = [(r["id"], r.get("ring") or r.get("poly")) for r in plan["rooms"]]
areas = [(a["id"], a["rect"]) for a in plan["areas"]]
n, total, bad = 3000, 0, 0
for name, ring in spots + areas:
    ring = np.array(ring, float)
    if ring.ndim == 1:
        ring = np.array([(ring[0], ring[1]), (ring[2], ring[1]), (ring[2], ring[3]), (ring[0], ring[3])])
    lo, hi = ring.min(0), ring.max(0)
    hits, wins, where = 0, 0, Counter()
    for d in directions(n):
        for _ in range(50):
            x, z = rng.uniform(lo, hi)
            if inside(ring, x, z):
                break
        p = np.array((x, -z, rng.uniform(.3, 2.3)))
        loc, nor, i, dist = tree.ray_cast(Vector(p), Vector(d))
        total += 1
        if loc is None:
            k, q = leave(p, d)
            bad += 1
            hits += 1
            where[f"{k} x{q[0]:.1f} z{-q[1]:.1f} h{q[2]:.1f}"] += 1
        elif window[i]:
            wins += 1
    if hits:
        print(f"{name:18s} {hits:5d} of {n} leave, {wins} through windows:", "; ".join(f"{k} ({v})" for k, v in where.most_common(4)), flush=True)
print("LEAKS OK" if not bad else f"LEAKS {bad} of {total} rays", flush=True)
