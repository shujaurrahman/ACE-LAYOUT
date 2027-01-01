"""Scanned real objects (Poly Haven, CC0) from assets/props and assets/plants as kit meshes.

    from gltf import put, model, size
    put(part, "vase_bottle", x, y, z, turn=20)                    # foot at (x, y, z), adds everything to your Part
    put(part, "calathea_low", x, y, z, variant="b", scale=.95)
    w, d, h = size("bowl_wood")                                     # mm: along x, along y, height

Props: vase_bottle, vase_shoulder, vase_square, jug_handle, bowl_wood, tray_board, desk_lamp, wall_clock.
Plants: pachira_tall a-d, syngonium_medium (leaves | potted), calathea_low a-e, anthurium_low a-f, fern_low a-d, haworthia_desk.

The front looks to the plan south, like everything in the kit; turn = degrees counter-clockwise on the drawing or "S" "E" "N" "W".
True size, faces outwards, the smooth normals and the texture places of the file. The files have far more triangles than
a walkthrough can carry; SHARE says how many are kept (chosen so that the outline does not change at 0.5 m), share= sets another value.
desk_lamp has a clamp that reaches 88 mm below its origin: z is the desk top, the clamp takes its edge.
wall_clock hangs on a wall: (x, z) is its centre, its back lies at y, front to the south (320 mm across, 47 deep).
check.py may name a few SAME-PLACE pairs inside one desk_lamp or vase_square: a false alarm, the two sides of the thin sheet lie .5 mm (lamp)
and 6 mm (vase) apart, measured.

The files are only read as data (json and numpy), nothing in them is ever executed.
Materials prop_* and plant_* stand in model/materials_plants.json.  `python model/gltf.py` measures the pictures and writes that list again.
"""
import json, os, sys
import numpy as np
from scipy.sparse import coo_matrix
from scipy.sparse.csgraph import connected_components
from scipy.spatial import cKDTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from kit import Mesh, Part, join, rng, _flat
import plan as pl

ASSETS = os.path.join(pl.ROOT, "assets")
CT = {5120: np.int8, 5121: np.uint8, 5122: np.int16, 5123: np.uint16, 5125: np.uint32, 5126: np.float32}
NC = {"SCALAR": 1, "VEC2": 2, "VEC3": 3, "VEC4": 4}
# material in the file -> name in our list. Glass and the lamp's glowing face use the list everybody shares.
NAMES = {"pachira_aquatica_01_bark": "plant_pachira_bark", "pachira_aquatica_01_leaves": "plant_pachira_leaf", "potted_plant_02_leaves": "plant_syngonium_leaf", "potted_plant_02_pot": "plant_syngonium_pot",
         "calathea_orbifolia_01": "plant_calathea_leaf", "anthurium_botany_01": "plant_anthurium_leaf", "fern_02": "plant_fern_leaf", "potted_plant_04": "plant_haworthia",
         "ceramic_vase_01": "prop_vase_bottle", "ceramic_vase_02": "prop_vase_shoulder", "ceramic_vase_03": "prop_vase_square", "ceramic_vase_04": "prop_jug_handle", "wooden_bowl_02": "prop_bowl_wood",
         "wooden_cutting_board": "prop_tray_board", "desk_lamp_arm_01": "prop_desk_lamp", "desk_lamp_arm_01_light": "glow_30", "wall_clock": "prop_wall_clock", "wall_clock_glass": "glass"}
# share of the triangles that is kept: name or name/variant -> number, or one number per material
SHARE = {"vase_bottle": .5, "vase_shoulder": .5, "vase_square": .45, "jug_handle": .6, "bowl_wood": .7, "tray_board": .6, "desk_lamp": .6, "wall_clock": 1.,
         "pachira_tall/a": {"plant_pachira_bark": .4, "plant_pachira_leaf": .9}, "pachira_tall": {"plant_pachira_bark": .6, "plant_pachira_leaf": .9}, "syngonium_medium": {"plant_syngonium_leaf": .8, "plant_syngonium_pot": .25}, "calathea_low": .85, "anthurium_low": .4, "haworthia_desk": .9}
_raw, _done = {}, {}


# ------------------------------------------------------------------ reading
def _file(name, variant):
    """The file of an object. Without a variant: the only one, or a, or (syngonium) the leaves without their nursery pot."""
    for d in ("props", "plants"):
        f = os.path.join(ASSETS, d, name)
        if not os.path.isdir(f): continue
        for n in [f"{name}_{variant}.gltf"] if variant else [f"{name}_a.gltf", f"{name}_leaves.gltf", f"{name}.gltf"]:
            if os.path.exists(os.path.join(f, n)): return os.path.join(f, n)
        raise ValueError(f"{name} has no variant {variant}, only {variants(name)}")
    raise ValueError(f"no scanned object called {name}")


def variants(name):
    """The variants of an object, [] when there is only one."""
    for d in ("props", "plants"):
        f = os.path.join(ASSETS, d, name)
        if os.path.isdir(f): return sorted(n[len(name) + 1:-5] for n in os.listdir(f) if n.startswith(name + "_") and n.endswith(".gltf"))
    return []


def _read(f):
    """[(node name, our material, Mesh of triangles)] of one glTF file. y up in metres becomes z up, front to the south."""
    if f in _raw: return _raw[f]
    g = json.load(open(f)); here = os.path.dirname(os.path.abspath(f)); buf = []
    for b in g["buffers"]:
        q = os.path.abspath(os.path.join(here, b["uri"]))
        if not q.startswith(here + os.sep): raise ValueError(f"{f}: buffer outside its folder")
        buf.append(open(q, "rb").read())
    def acc(i):
        a = g["accessors"][i]; v = g["bufferViews"][a["bufferView"]]; o = v.get("byteOffset", 0) + a.get("byteOffset", 0); n = NC[a["type"]]; t = np.dtype(CT[a["componentType"]]); w = v.get("byteStride", 0)
        if w and w != t.itemsize * n: return np.ndarray((a["count"], n), t, buf[v["buffer"]], o, (w, t.itemsize)).copy()
        return np.frombuffer(buf[v["buffer"]], t, a["count"] * n, o).reshape(-1, n)
    out = []
    for i in g["scenes"][g.get("scene", 0)]["nodes"]:
        n = g["nodes"][i]
        if set(n) - {"mesh", "name", "translation", "scale", "extras"}: raise ValueError(f"{f}: node {n.get('name')} has something new: {sorted(n)}")
        for p in g["meshes"][n["mesh"]]["primitives"]:
            P = acc(p["attributes"]["POSITION"]).astype(float) * np.array(n.get("scale", [1, 1, 1.])) + np.array(n.get("translation", [0, 0, 0.])); N = acc(p["attributes"]["NORMAL"]).astype(float); U = acc(p["attributes"]["TEXCOORD_0"]).astype(float)
            t = acc(p["indices"]).reshape(-1, 3).astype(int); t = np.c_[t, t[:, 2]]; turn = lambda a: np.stack([a[:, 0], -a[:, 2], a[:, 1]], 1)
            P, N = turn(P), turn(N); N /= np.maximum(np.linalg.norm(N, axis=1), 1e-12)[:, None]; m = Mesh(P[t], N[t], np.stack([U[:, 0], 1 - U[:, 1]], 1)[t]); a = _flat(m.P)[1] > 1e-12
            if not a.all(): m = _pick(m, a)
            name = g["materials"][p["material"]]["name"]; out.append((n.get("name", ""), NAMES.get(name, name), m))
    _raw[f] = out; return out


def _pick(m, k): return Mesh(m.P[k], m.N[k], m.UV[k], m.LM[k], m.CH[k], m.T[k])


# ------------------------------------------------------------------ fewer triangles
def _ids(a, step):
    _, i = np.unique(np.round(a / step).astype(np.int64), axis=0, return_inverse=True); return i.reshape(-1)


def pieces(mesh):
    """Number of the connected piece (a blade, a stalk, a pebble) for every face."""
    n = len(mesh); i = _ids(mesh.P.reshape(-1, 3), 1e-5).reshape(n, 4); k = i.max() + 1
    c = connected_components(coo_matrix((np.ones(n * 2), (np.r_[i[:, 0], i[:, 0]], np.r_[i[:, 1], i[:, 2]])), (k, k)), directed=False)[1]; return np.unique(c[i[:, 0]], return_inverse=True)[1].reshape(-1)


def leaves(mesh):
    """(number of the whole leaf, True where it is a stalk) for every face. In the scans of pachira, calathea and syngonium a blade and its stalk are
    two pieces that only touch each other; they get the same number. Anthurium and fern have one piece per leaf."""
    c = pieces(mesh); n = c.max() + 1; S = [mesh.P[c == i][:, :3].reshape(-1, 3) for i in range(n)]; area = np.bincount(c, _flat(mesh.P)[1]); lo = np.array([q.min(0) for q in S]); hi = np.array([q.max(0) for q in S])
    slim = area / np.maximum(np.linalg.norm(hi - lo, axis=1), 1e-9) ** 2 < .13; num = np.arange(n); pairs = []                # a stalk has about .06, a blade .17 to .45
    for j in np.flatnonzero(~slim):
        near = [i for i in np.flatnonzero(slim) if (lo[i] < hi[j] + .006).all() and (hi[i] > lo[j] - .006).all()]
        if near: t = cKDTree(S[j]); pairs += [(t.query(S[i])[0].min(), i, j) for i in near]
    used = set()
    for d, i, j in sorted(pairs):
        if d < .006 and i not in used and j not in used: num[i] = j; used |= {i, j}
    return np.unique(num[c], return_inverse=True)[1].reshape(-1), slim[c]


def thin(mesh, share, key="thin"):
    """Leave out whole leaves (blade and stalk) until about `share` of the triangles is left. Leaves deep inside and low in the crown go first, the outline stays."""
    c = leaves(mesh)[0]; n = c.max() + 1; q = mesh.P.mean(1); w = np.bincount(c); mid = np.stack([np.bincount(c, q[:, i]) / w for i in range(3)], 1); lo, hi = mid.min(0), mid.max(0)
    d = np.linalg.norm((mid - (lo + hi) / 2) / np.maximum(hi - lo, 1e-6) * [2, 2, 1.3], axis=1) + .25 * (mid[:, 2] - lo[2]) / max(hi[2] - lo[2], 1e-6) + .18 * rng(key).random(n); o = np.argsort(d); drop = np.cumsum(w[o]) <= len(mesh) * (1 - share)
    return _pick(mesh, ~np.isin(c, o[drop]))


def reduce(mesh, share, border=12.0, softness=.02):
    """Fewer triangles with the same shape: quadric edge collapse. Corners only move onto existing corners, so texture places and
    smooth normals stay those of the file. Outlines of leaves (open borders) and texture seams are kept. share = part of the triangles that is left.
    For plants with many leaves use thin() first when leaves inside the crown are never seen."""
    t = mesh._tri(); A = np.concatenate([np.arange(len(mesh)), np.flatnonzero(~t)]); C = np.concatenate([np.tile([0, 1, 2], (len(mesh), 1)), np.tile([0, 2, 3], (int((~t).sum()), 1))]); goal = max(4, int(round(len(A) * share)))
    P, N, U, T = mesh.P[A[:, None], C], mesh.N[A[:, None], C], mesh.UV[A[:, None], C], mesh.T[A]; m = len(P)
    if goal >= m: return Mesh(P[:, [0, 1, 2, 2]], N[:, [0, 1, 2, 2]], U[:, [0, 1, 2, 2]], T=T)
    V = _ids(P.reshape(-1, 3), 1e-5).reshape(m, 3); W = _ids(np.c_[V.reshape(-1), U.reshape(-1, 2) * 1e4, N.reshape(-1, 3) * 8], 1).reshape(m, 3); nv = V.max() + 1; nw = W.max() + 1
    X = np.zeros((nv, 3)); X[V.reshape(-1)] = P.reshape(-1, 3); mid = X.mean(0); size = np.ptp(X, axis=0).max(); X = (X - mid) / size; WU = np.zeros((nw, 2)); WU[W.reshape(-1)] = U.reshape(-1, 2); WN = np.zeros((nw, 3)); WN[W.reshape(-1)] = N.reshape(-1, 3)
    fn = np.cross(X[V[:, 1]] - X[V[:, 0]], X[V[:, 2]] - X[V[:, 0]]); a = np.linalg.norm(fn, axis=1); fn /= np.maximum(a, 1e-20)[:, None]; Q = np.zeros((nv, 4, 4))
    def planes(n, at, w, who):
        k = np.c_[n, -np.einsum("ij,ij->i", n, at)]; K = np.einsum("i,ij,ik->ijk", w, k, k)
        for c in who: np.add.at(Q, c, K)
    planes(fn, X[V[:, 0]], a / 6, V.T); va = np.bincount(V.reshape(-1), np.repeat(a / 6, 3), nv)                    # surface around every corner
    e = np.sort(np.concatenate([V[:, [0, 1]], V[:, [1, 2]], V[:, [2, 0]]]), 1); ek = e[:, 0].astype(np.int64) * nv + e[:, 1]; _, i, c = np.unique(ek, return_index=True, return_counts=True); i = i[c == 1]    # open borders stay where they are
    if len(i): d = X[e[i, 1]] - X[e[i, 0]]; n = np.cross(d, fn[i % m]); l = np.linalg.norm(n, axis=1); planes(n / np.maximum(l, 1e-20)[:, None], X[e[i, 0]], np.einsum("ij,ij->i", d, d) * border, e[i].T)
    quantile = .35
    while m > goal:
        # all directed pairs v -> u (corner v is moved onto its neighbour u)
        v = np.concatenate([V[:, i] for i in (0, 1, 2, 1, 2, 0)]); u = np.concatenate([V[:, i] for i in (1, 2, 0, 0, 1, 2)]); wv = np.concatenate([W[:, i] for i in (0, 1, 2, 1, 2, 0)]); wu = np.concatenate([W[:, i] for i in (1, 2, 0, 0, 1, 2)])
        key = v.astype(np.int64) * nv + u; o = np.argsort(key, kind="stable"); ks = key[o]; st = np.r_[0, np.flatnonzero(np.diff(ks)) + 1]; cnt = np.diff(np.r_[st, len(ks)]); K = ks[st]; pv, pu = K // nv, K % nv; f, s = o[st], o[np.minimum(st + 1, len(o) - 1)]
        rim = np.zeros(nv, bool); rim[pv[cnt == 1]] = True; bad = np.zeros(nv, bool); bad[pv[cnt > 2]] = True; q = np.unique(V.reshape(-1).astype(np.int64) * nw + W.reshape(-1)); wedges = np.bincount(q // nw, minlength=nv)
        ok = ~bad[pv] & np.where(cnt == 1, rim[pv] & (wedges[pv] == 1), ~rim[pv] & (((wedges[pv] == 1) & (wu[f] == wu[s])) | ((wedges[pv] == 2) & (wv[f] != wv[s]) & (cnt == 2))))
        y = np.c_[X[pu], np.ones(len(pu))]; cost = np.einsum("ij,ijk,ik->i", y, Q[pv] + Q[pu], y); d = X[pu] - X[pv]; cost = np.maximum(cost, 0) + softness * va[pv] * np.einsum("ij,ij->i", d, d); cost[~ok] = np.inf
        first = np.r_[0, np.flatnonzero(np.diff(pv)) + 1]; best = np.minimum.reduceat(cost, first); fin = best[np.isfinite(best)]
        if not len(fin): break
        lim = np.quantile(fin, quantile); cand = np.flatnonzero(cost <= lim)
        # do the faces around v keep their direction?
        co = np.argsort(V.reshape(-1), kind="stable"); vs = V.reshape(-1)[co]; cs = np.searchsorted(vs, pv[cand]); ce = np.searchsorted(vs, pv[cand], "right"); k = ce - cs; r = np.repeat(np.arange(len(cand)), k); j = co[np.arange(k.sum()) - np.repeat(np.cumsum(k) - k, k) + np.repeat(cs, k)]; tr, cr = j // 3, j % 3
        p, q = V[tr, (cr + 1) % 3], V[tr, (cr + 2) % 3]; uu = pu[cand][r]; stay = (p != uu) & (q != uu); b = np.cross(X[p] - X[uu], X[q] - X[uu]); lb = np.linalg.norm(b, axis=1); ln = np.maximum(lb, 1e-20)[:, None]; b = b / ln
        long = np.maximum.reduce([np.einsum("ij,ij->i", h, h) for h in (X[p] - X[uu], X[q] - X[uu], X[p] - X[q])]); wrong = stay & ((np.einsum("ij,ij->i", b, fn[tr]) < .5) | (np.einsum("ij,ij->i", b, WN[W[tr, (cr + 1) % 3]]) < .15) | (np.einsum("ij,ij->i", b, WN[W[tr, (cr + 2) % 3]]) < .15) | (lb < .04 * long))
        good = np.bincount(r, wrong, len(cand)) == 0
        # v and u may only share the neighbours that lie on their common faces
        cand = cand[good]; g0 = np.searchsorted(pv, pv[cand]); g1 = np.searchsorted(pv, pv[cand], "right"); k = g1 - g0; r = np.repeat(np.arange(len(cand)), k); j = np.arange(k.sum()) - np.repeat(np.cumsum(k) - k, k) + np.repeat(g0, k); look = pu[j] * nv + pu[cand][r]; at = np.minimum(np.searchsorted(K, look), len(K) - 1); both = np.bincount(r, K[at] == look, len(cand)); cand = cand[both == cnt[cand]]
        if len(cand):
            cand = cand[np.lexsort((cost[cand], pv[cand]))]; cand = cand[np.r_[True, np.diff(pv[cand]) != 0]]; cand = cand[np.argsort(cost[cand], kind="stable")]; rank = np.full(nv, len(cand) + 1); rank[pv[cand]] = np.arange(len(cand)); near = np.minimum.reduceat(rank[pu], first); low = np.full(nv, len(cand) + 1); low[pv[first]] = near
            take = cand[rank[pv[cand]] < low[pv[cand]]]; take = take[:max(1, (m - goal + 1) // 2)]
        if not len(cand) or not len(take):
            if quantile >= 1: break
            quantile = min(1, quantile + .25); continue
        fa, sa = f[take], s[take]; to = np.arange(nv); to[pv[take]] = pu[take]; wt = np.arange(nw); wt[wv[fa]] = wu[fa]; two = cnt[take] == 2; wt[wv[sa[two]]] = wu[sa[two]]; np.add.at(Q, pu[take], Q[pv[take]]); np.add.at(va, pu[take], va[pv[take]])
        V, W = to[V], wt[W]; k = (V[:, 0] != V[:, 1]) & (V[:, 1] != V[:, 2]) & (V[:, 2] != V[:, 0]); V, W, T = V[k], W[k], T[k]; m = len(V); fn = np.cross(X[V[:, 1]] - X[V[:, 0]], X[V[:, 2]] - X[V[:, 0]]); fn /= np.maximum(np.linalg.norm(fn, axis=1), 1e-20)[:, None]
    n = WN[W]; low = np.einsum("ijk,ik->ij", n, fn); n = n + np.maximum(0, .2 - low)[:, :, None] * fn[:, None]; n /= np.maximum(np.linalg.norm(n, axis=2), 1e-12)[:, :, None]        # no corner may look away from its own face
    c = [0, 1, 2, 2]; return Mesh((X * size + mid)[V][:, c], n[:, c], WU[W][:, c], T=T)


# ------------------------------------------------------------------ using it
def _unseen(name, m):
    """Faces of a prop that nobody can ever see: the foot that stands on something, and the inside of a vase deeper than 80 mm below its rim."""
    if name in ("desk_lamp", "wall_clock") or not os.path.isdir(os.path.join(ASSETS, "props", name)): return m
    z = m.P[..., 2]; n = _flat(m.P)[0]; drop = (n[:, 2] < -.9) & (z.max(1) < z.min() + .006)
    if name.startswith("vase"):
        c = m.P.mean(1); mid = (m.P.reshape(-1, 3).min(0) + m.P.reshape(-1, 3).max(0)) / 2; r = c[:, :2] - mid[:2]; into = np.einsum("ij,ij->i", n[:, :2], r) / np.maximum(np.linalg.norm(r, axis=1), 1e-6)
        drop |= (z.max(1) < z.max() - .08) & ((into < -.12) | ((n[:, 2] > .5) & (z.max(1) < z.min() + .15 * np.ptp(z))))
    return _pick(m, ~drop)


def model(name, variant=None, share=None):
    """[(material name, Mesh)] of a scanned object at plan (0, 0) on z 0, front to the south, true size. Your own copy: move it as you like."""
    key = (name, variant, repr(share))
    if key not in _done:
        s = share if share is not None else SHARE.get(f"{name}/{variant or ('a' if 'a' in variants(name) else '')}", SHARE.get(name, 1)); by = {}
        for _, mat, m in _read(_file(name, variant)): by.setdefault(mat, []).append(m)
        LEAF = {mat for mat in by if mat.endswith("_leaf")}
        _done[key] = [(mat, _unseen(name, reduce(upward(join(m)) if mat in LEAF else join(m), s.get(mat, 1) if isinstance(s, dict) else s))) for mat, m in by.items()]
    return [(mat, m.copy()) for mat, m in _done[key]]


def size(name, variant=None):
    """[along x, along y, height] in mm"""
    b = [m.bounds() for _, m in model(name, variant)]; return [round(max(q[i + 3] for q in b) - min(q[i] for q in b), 1) for i in range(3)]


def upward(mesh):
    """Turn over every leaf (connected piece) whose front looks down. The light of a leaf is taken on the side of its normals: a leaf modelled upside down would show the dark of its underside on top."""
    c = pieces(mesh); n, a = _flat(mesh.P); d = np.bincount(c, n[:, 2] * a) < 0; k = np.flatnonzero(d[c])
    if not len(k): return mesh
    f = np.flatnonzero(~d[c]); return join([_pick(mesh, f), _pick(mesh, k).flip()] if len(f) else [_pick(mesh, k).flip()])


def put(part, name, x, y, z=0, turn=0, scale=1, variant=None, light="vx", share=None, tint=None):
    """Add a scanned object to a Part: foot at plan (x, y, z), turned counter-clockwise on the drawing. Returns the Part."""
    kinds = pl.materials()
    for mat, m in model(name, variant, share):
        if scale != 1: m.scale(scale)
        if tint is not None: m.tint(tint)
        part.add(mat, m.turn(turn).move(x, y, z), light="none" if kinds.get(mat, {}).get("kind") in ("glow", "glass") else light)
    return part


# ------------------------------------------------------------------ the material list
def _measure():
    """Average colour and roughness of every picture, only where the object really uses it (its texture places, opaque pixels)."""
    from PIL import Image, ImageDraw
    use = {}
    for d in ("props", "plants"):
        for name in sorted(os.listdir(os.path.join(ASSETS, d))):
            f = os.path.join(ASSETS, d, name)
            if not os.path.isdir(f): continue
            for g in sorted(os.listdir(f)):
                if not g.endswith(".gltf"): continue
                j = json.load(open(os.path.join(f, g)))
                for _, mat, m in _read(os.path.join(f, g)): use.setdefault(mat, []).append(m.UV[:, :3])
                for q in j["materials"]:
                    p = q["pbrMetallicRoughness"]; uri = lambda t: os.path.relpath(os.path.join(f, j["images"][j["textures"][t["index"]]["source"]]["uri"]), pl.ROOT) if t else None
                    use.setdefault("file:" + NAMES.get(q["name"], q["name"]), (uri(p.get("baseColorTexture")), uri(p.get("metallicRoughnessTexture")), uri(q.get("normalTexture")), q.get("alphaMode") == "MASK"))
    out = {}
    for mat in sorted(k for k in use if not k.startswith("file:") and k not in ("glow_30", "glass")):
        col, rough, nor, cut = use["file:" + mat]; im = Image.open(os.path.join(pl.ROOT, col)); n = 1024; im = im.resize((n, n), Image.BOX); mask = Image.new("L", (n, n)); dr = ImageDraw.Draw(mask)
        for t in (np.concatenate(use[mat]) * [1, -1] + [0, 1]) * n: dr.polygon([tuple(p) for p in t % (n + .001)], fill=255)
        px = np.asarray(im).astype(float) / 255; k = np.asarray(mask) > 0
        if px.shape[2] == 4: k &= px[..., 3] > .9
        lin = np.where(px[..., :3] <= .04045, px[..., :3] / 12.92, ((px[..., :3] + .055) / 1.055) ** 2.4)[k].mean(0); g = np.asarray(Image.open(os.path.join(pl.ROOT, rough)).convert("RGB").resize((n, n), Image.BOX))[..., 1][k].mean() / 255
        out[mat] = dict(avg=lin, rough=float(g), col=col, rough_map=rough, normal=nor, cut=cut, used=float(k.mean()))
    return out


if __name__ == "__main__":
    f = os.path.join(pl.ROOT, "model", "materials_plants.json"); old = json.load(open(f)) if os.path.exists(f) else {}
    hexa = lambda c: "#" + "".join(f"{int(round(255 * float(12.92 * v if v <= .0031308 else 1.055 * v ** (1 / 2.4) - .055))):02X}" for v in c)
    for k, q in _measure().items():
        e = old.get(k, {}); print(f"{k:24s} average {hexa(q['avg'])} rough {q['rough']:.2f} uses {100 * q['used']:.0f} % of its picture; list says {e.get('color')} {e.get('rough')}")
        old[k] = {"color": e.get("color", hexa(q["avg"])), "rough": e.get("rough", round(q["rough"], 2)), "kind": "leaf" if q["cut"] else "solid", **({"cut": True} if q["cut"] else {}), "use": e.get("use", "scanned object " + k), "unit": True, "map": q["col"], "map_avg": [round(float(v), 4) for v in q["avg"]],
                  "normal": q["normal"], "normal_scale": e.get("normal_scale", 1.0), "rough_map": q["rough_map"], "rough_avg": round(q["rough"], 3)}
    json.dump(old, open(f, "w"), indent=1); print("written", os.path.relpath(f, pl.ROOT))
