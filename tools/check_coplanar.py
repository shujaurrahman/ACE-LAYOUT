"""No two faces in the same place: they turn black in the bake and flicker in the browser. Must report 0.
  .venv/bin/python -W ignore tools/check_coplanar.py            # reads build/soup.npz (dump of build/office.blend) and build/chairs.npz
Tests every pair of faces of the finished file that lie in one plane (within 0.25 mm) and cover each other by more than 60 mm2, also every chair at its own place against everything around it,
and every chair model against itself. Moving parts are tested shut. Left out: PLANVIEW caps, which are never drawn together with the rooms."""
import json, os, sys
import numpy as np, shapely
from shapely import STRtree
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); TOL, AREA = .25, 60


def pairs(Q, who, same=True):
    """[(mm2, a, b, where)] for faces Q (n,4,3) in mm. same=False leaves out pairs inside one owner."""
    n = np.cross(Q[:, 2] - Q[:, 0], Q[:, 3] - Q[:, 1]); ar = np.linalg.norm(n, axis=1) / 2; k = ar > AREA; Q, who, n = Q[k], who[k], n[k]; n /= np.linalg.norm(n, axis=1)[:, None]
    m = np.abs(n).argmax(1); n *= np.sign(n[np.arange(len(n)), m])[:, None]; d = np.einsum("ij,ij->i", n, Q.mean(1)); out = []
    seen = set()
    for half in (0., .5):                                                   # twice with shifted classes, so that two equal planes never end up in different classes
        for u, v, w in _pairs(Q, who, same, n, d, m, half):
            if (u, v) not in seen: seen.add((u, v)); out.append((w, int(who[u]), int(who[v]), np.round(Q[u].mean(0)).tolist()))
    return out


def _pairs(Q, who, same, n, d, m, half):
    key = np.c_[np.floor(n * 200 + half).astype(np.int64), np.floor(d / 2).astype(np.int64)]; order = np.lexsort(key.T[::-1]); ks = key[order]; cut = np.r_[0, np.flatnonzero((np.diff(ks, axis=0) != 0).any(1)) + 1, len(ks)]
    groups = {tuple(ks[a]): order[a:b] for a, b in zip(cut[:-1], cut[1:])}
    for g, idx in groups.items():
        nb = groups.get((*g[:3], g[3] + 1)); idx = idx if nb is None else np.r_[idx, nb[d[nb] < (g[3] + 1) * 2 + TOL]]
        if len(idx) < 2: continue
        ax = m[idx[0]]; uv = [i for i in range(3) if i != ax]; r = Q[idx][:, :, uv]; p = shapely.polygons(np.concatenate([r, r[:, :1]], 1)); ok = shapely.is_valid(p); p = np.where(ok, p, shapely.buffer(p, 0))
        i, j = STRtree(p).query(p, predicate="intersects"); q = (i < j) & (np.abs(d[idx[i]] - d[idx[j]]) < TOL); q &= same | (who[idx[i]] != who[idx[j]]); i, j = i[q], j[q]
        if not len(i): continue
        s = shapely.intersection(p[i], p[j]); x = shapely.area(s); q = x > AREA; i, j, s, x = i[q], j[q], s[q], x[q]
        if not len(i): continue
        c = shapely.get_coordinates(shapely.centroid(s)); z = [(d[f] - n[f][:, uv[0]] * c[:, 0] - n[f][:, uv[1]] * c[:, 1]) / n[f][:, ax] for f in (idx[i], idx[j])]      # height of both planes at the place itself
        for u, v, w, gap in zip(idx[i], idx[j], x, np.abs(z[0] - z[1])):
            if gap < TOL: yield (min(u, v), max(u, v), float(w))


def main():
    J = json.load(open(ROOT + "/build/soup.json")); S = np.load(ROOT + "/build/soup.npz"); C = np.load(ROOT + "/build/chairs.npz"); k = S["coll"] != J["coll"].index("PLANVIEW")
    P = S["P"][k].astype(np.float64) * 1000; names = [f"{t['name']}/{m}" for t in J["things"] for m in J["materials"]]; who = S["thing"][k].astype(np.int64) * len(J["materials"]) + S["mat"][k]
    found = [(w, names[a], names[b], at) for w, a, b, at in pairs(P, who)]; print(f"things: {len(P)} faces, {len(found)} pairs in the same place")
    models = sorted({s["model"] for s in J["seats"]}); mesh = {m: C[m + "_P"][:, [0, 1, 2, 2]].astype(np.float64) * 1000 for m in models}
    for m in models:
        f = pairs(mesh[m], np.zeros(len(mesh[m]), np.int64)); found += [(w, m, m, at) for w, _, _, at in f]; print(f"{m}: {len(mesh[m])} faces, {len(f)} pairs in the same place")
    Q, W = [], []; lo, hi = P.min(1), P.max(1)
    for i, s in enumerate(J["seats"]):
        c, n = np.cos(s["turn"]), np.sin(s["turn"]); q = mesh[s["model"]] @ np.array([[c, n, 0], [-n, c, 0], [0, 0, 1]]) + np.array(s["at"]) * 1000; Q.append(q); W.append(np.full(len(q), i))
        near = ((lo < q.max((0, 1)) + 1) & (hi > q.min((0, 1)) - 1)).all(1); f = pairs(np.concatenate([P[near], q]), np.r_[np.zeros(near.sum(), np.int64), np.ones(len(q), np.int64)], same=False); w2 = np.flatnonzero(near)
        found += [(w, s["id"], "room", at) for w, _, _, at in f]
    print(f"{len(J['seats'])} seats against the room and each other: {sum(b == 'room' for _, _, b, _ in found)} + {len(x := pairs(np.concatenate(Q), np.concatenate(W), same=False))} pairs"); found += [(w, J["seats"][a]["id"], J["seats"][b]["id"], at) for w, a, b, at in x]
    by = {}
    for w, a, b, at in found: q = by.setdefault((a, b), [0, 0, at]); q[0] += w; q[1] += 1
    for (a, b), (w, c, at) in sorted(by.items(), key=lambda x: -x[1][0])[:25]: print(f"   {a}  <>  {b}: {c} pairs, {w / 100:.1f} cm2, near {at}")
    print("SAME-PLACE FACES:", len(found), "->", "PASS" if not found else "FAIL"); return bool(found)


if __name__ == "__main__": sys.exit(main())
