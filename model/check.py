"""Rules every module must keep. Used by make.py; also run on the whole model.
    .venv/bin/python model/check.py            all built modules together: same-place faces, clearances, drawn sizes"""
import json, os, sys, glob
import numpy as np, shapely
from shapely.geometry import box as sbox, Polygon, Point
from shapely.ops import unary_union
from shapely.strtree import STRtree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import plan as pl
OUT = os.path.join(pl.ROOT, "build", "model")
MATS = pl.materials()


def load(mod):
    a = np.load(os.path.join(OUT, mod + ".npz")); return json.load(open(os.path.join(OUT, mod + ".json"))), {k: a[k] for k in a.files}


def drawn_rects():
    """id -> footprint the gate wants"""
    r = {**pl.WALLS, **pl.COLUMNS, **pl.GLASS, **{k: d["opening"] for k, d in pl.DOORS.items()}, **{k: s["outer"] for k, s in pl.SHAFTS.items() if "outer" in s}}
    for f in pl.P["furniture"]:
        q = pl.furn_rect(f)
        if q: r[f["id"] + ("_DESK" if "desk" in f else "")] = q
    return r


def allowed():
    """Where things that are not drawn may stand between 15 mm and 2 m height: on drawn pieces and flat against walls."""
    g = [sbox(*q).buffer(6, join_style=2) for q in [*drawn_rects().values(), *pl.JOINTS.values()]] + [pl.SOLID.buffer(48, join_style=2), pl.CURVED.buffer(48)]
    g += [sbox(*pl.LIFTS[k]["car"]).buffer(5) for k in pl.LIFTS] + [pl.ROOMS["STAIR"].buffer(5)]
    return unary_union(g)


def allowed_high():
    """The same for things that hang entirely above 900 mm: pictures, screens, letters, wall lamps may stand 120 mm off a wall."""
    return unary_union([allowed(), pl.SOLID.buffer(122, join_style=2), pl.CURVED.buffer(122)])


def tri_parts(ix, a):
    for p in ix["parts"]:
        for it in p["items"]: yield p, it, slice(it["a"], it["a"] + it["n"])


def rules(mod, ix, a, verbose=True):
    bad = []; P = a["P"] * [1000, -1000, 1000]; names = [p["name"] for p in ix["parts"]]
    dup = {n for n in names if names.count(n) > 1}
    if dup: bad.append(f"part names used twice: {sorted(dup)[:6]}")
    unknown = {it["mat"] for p in ix["parts"] for it in p["items"]} - set(MATS)
    if unknown: bad.append(f"materials not in model/materials.json: {sorted(unknown)}")
    if len(P) and not np.isfinite(P).all(): bad.append("numbers that are not finite")
    if len(P):
        fn = np.cross(a["P"][:, 2] - a["P"][:, 0], a["P"][:, 3] - a["P"][:, 1]); ln = np.linalg.norm(fn, axis=1); d = np.einsum("ij,ikj->ik", fn / np.maximum(ln, 1e-20)[:, None], a["N"]).min(1)
        for p, it, s in tri_parts(ix, a):
            q = d[s] < .05
            if q.mean() > .02: bad.append(f"{p['name']} / {it['mat']}: {q.sum()} of {it['n']} faces look inwards or have wrong normals")
            z = (ln[s] < 1e-12).sum()
            if z: bad.append(f"{p['name']} / {it['mat']}: {z} faces without area")
    want = drawn_rects(); ok = allowed(); okh = allowed_high(); route = pl.tour_line(); prepared = shapely.prepared.prep(ok); near = route.buffer(250)
    for p in ix["parts"]:
        if not p["items"]: bad.append(f"{p['name']} is empty"); continue
        q = np.concatenate([P[it["a"]:it["a"] + it["n"]] for it in p["items"]]); r = [q[..., 0].min(), q[..., 1].min(), q[..., 0].max(), q[..., 1].max()]
        if p["id"] and p["id"] in want:
            off = max(abs(u - v) for u, v in zip(r, want[p["id"]])); lim = 9 if p["id"][:2] in ("D1", "D2", "GL") or p["id"] in pl.DOORS or p["id"] in pl.WALLS or p["id"].startswith("COL") and p["id"][3:].isdigit() else 24
            same = [k for k in ix["parts"] if k["id"] == p["id"]]
            if len(same) == 1 and off > lim: bad.append(f"{p['name']} ({p['id']}): footprint {np.round(r).tolist()} but drawn {want[p['id']]} ({off:.0f} mm off)")
        if p["move"] or p["coll"] in ("CEILING", "PLANVIEW"): continue
        low = (q[..., 2].max(1) > 15) & (q[..., 2].min(1) < 2000); q = q[low]
        if not len(q): continue
        w = np.ptp(q[..., :2], axis=1).min(1); c = shapely.polygons(np.concatenate([q[..., :2], q[:, :1, :2]], 1)); c = shapely.buffer(c, .5)
        if p["id"] is None:
            out = shapely.area(shapely.difference(c, okh if q[..., 2].min() > 900 else ok)); k = out > 150
            if k.any(): at = np.round(q[k].reshape(-1, 3).mean(0)).tolist(); bad.append(f"{p['name']}: not drawn, but {k.sum()} faces stand in free floor space near {at} (only on drawn pieces or within 45 mm of a wall)")
        hit = shapely.intersects(c, near)
        if hit.any() and p["coll"] != "SHELL": at = np.round(q[hit].reshape(-1, 3).mean(0)).tolist(); bad.append(f"{p['name']}: closer than 250 mm to the camera route near {at}")
    return bad


def coplanar(sets, tol=.25, min_area=60):
    """Pairs of faces that lie in the same place. sets = [(module, index, arrays)]. Returns [(area mm2, name a, name b, where)]."""
    Q, who = [], []; names = []
    for mod, ix, a in sets:
        for p, it, s in tri_parts(ix, a):
            if p["move"] and p["move"].get("rest") or p["coll"] == "PLANVIEW": continue    # an open door is not where it was modelled; plan view caps are never seen together with the rest
            names.append(f"{mod}:{p['name']}/{it['mat']}"); Q.append(a["P"][s].astype(np.float64) * [1000, -1000, 1000]); who.append(np.full(it["n"], len(names) - 1))
    Q = np.concatenate(Q); who = np.concatenate(who); n = np.cross(Q[:, 2] - Q[:, 0], Q[:, 3] - Q[:, 1]); ar = np.linalg.norm(n, axis=1) / 2; k = ar > min_area; Q, who, n = Q[k], who[k], n[k]; n /= np.linalg.norm(n, axis=1)[:, None]
    m = np.abs(n).argmax(1); s = np.sign(n[np.arange(len(n)), m]); n *= s[:, None]; d = np.einsum("ij,ij->i", n, Q.mean(1)); found = []
    key = np.c_[np.round(n * 200).astype(np.int64), np.floor(d / 2).astype(np.int64)]; order = np.lexsort(key.T[::-1]); ks = key[order]; cut = np.r_[0, np.flatnonzero((np.diff(ks, axis=0) != 0).any(1)) + 1, len(ks)]
    groups = {tuple(ks[a]): order[a:b] for a, b in zip(cut[:-1], cut[1:])}
    for g, idx in groups.items():
        nb = groups.get((*g[:3], g[3] + 1)); idx = idx if nb is None else np.r_[idx, nb[d[nb] < (g[3] + 1) * 2 + tol]]
        if len(idx) < 2: continue
        ax = m[idx[0]]; uv = [i for i in range(3) if i != ax]; poly = shapely.polygons(np.concatenate([Q[idx][:, :, uv], Q[idx][:, :1][:, :, uv]], 1)); poly = np.where(shapely.is_valid(poly), poly, shapely.buffer(poly, 0)); t = STRtree(poly); i, j = t.query(poly, predicate="intersects"); q = i < j; i, j = i[q], j[q]
        q = np.abs(d[idx[i]] - d[idx[j]]) < tol; i, j = i[q], j[q]
        if not len(i): continue
        x = shapely.area(shapely.intersection(poly[i], poly[j])); q = x > min_area
        for u, v, w in zip(idx[i[q]], idx[j[q]], x[q]): found.append((float(w), names[who[u]], names[who[v]], np.round(Q[u].mean(0)).tolist()))
    return sorted(found, reverse=True)


def report(sets, top=25):
    f = coplanar(sets); by = {}
    for w, a, b, at in f: k = (a, b); q = by.setdefault(k, [0, 0, at]); q[0] += w; q[1] += 1
    print(f"SAME-PLACE FACES: {len(f)}")
    for (a, b), (w, c, at) in sorted(by.items(), key=lambda x: -x[1][0])[:top]: print(f"   {a}  <>  {b}: {c} pairs, {w / 100:.0f} cm2, near {at}")
    return len(f)


def covered(sets, step=200):
    """Every spot of every room has a floor below and a ceiling (or something else closed) above it."""
    P = np.concatenate([a["P"][s] for m, ix, a in sets for p, it, s in tri_parts(ix, a) if p.get("coll") != "PLANVIEW"]) * [1000, -1000, 1000]
    n = np.cross(P[:, 2] - P[:, 0], P[:, 3] - P[:, 1]); flat = np.abs(n[:, 2]) > .3 * np.linalg.norm(n, axis=1); P = P[flat]; z = P[:, :, 2].mean(1); bad = []
    x0, y0, x1, y1 = pl.OUTLINE.bounds; gx, gy = np.meshgrid(np.arange(x0, x1, step) + 37, np.arange(y0, y1, step) + 41); gx, gy = gx.ravel(), gy.ravel()
    over = {}
    for what, keep in (("ceiling", z > 2150), ("floor", z < 60)):
        tree = STRtree(shapely.polygons(P[keep][:, :, :2])); hit = np.zeros(len(gx), bool); hit[tree.query(shapely.points(gx, gy), predicate="dwithin", distance=3)[0]] = True; over[what] = hit
    solid = unary_union([sbox(*(c["rect"] if isinstance(c, dict) else c)) for k in ("columns_600x600", "walls") for c in pl.P[k]])
    for id, shape in pl.ROOMS.items():
        q = shapely.contains_xy(shape.buffer(-60).difference(solid.buffer(30)), gx, gy)
        for what, hit in over.items():
            if what == "floor" and id == "STAIR": continue          # the flight goes down here
            k = (q & ~hit).sum()
            if k: bad.append(f"{id}: no {what} over {k} of {q.sum()} spots, as at " + ", ".join(f"{a:.0f},{b:.0f}" for a, b in list(zip(gx[q & ~hit], gy[q & ~hit]))[:10]))
    return bad


if __name__ == "__main__":
    mods = sys.argv[1:] or sorted(os.path.basename(f)[:-5] for f in glob.glob(OUT + "/[!_]*.json")); sets = [(m, *load(m)) for m in mods]; n = 0
    for m, ix, a in sets:
        for b in rules(m, ix, a): print(f"RULE {m}: {b}"); n += 1
    if len(sets) > 8:
        for b in covered(sets): print("OPEN", b); n += 1
    n += report(sets); print("CHECK", "PASS" if not n else f"FAIL ({n})"); sys.exit(1 if n else 0)
