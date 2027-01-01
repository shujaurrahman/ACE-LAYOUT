"""Everything green: the planters PL1 to PL10, the planting of the collab planter, small plants for desks and shelves.

    from plants import desk_plant
    desk_plant(part, x, y, z, key)        # a small potted plant, foot at (x, y, z); key picks the kind and turns it

Boxes: fluted smoked oak along the main passage and in the cafeteria (PL4 PL5 PL6 PL9, the language of the collab planter), folded bronze-black
sheet everywhere else. All have a recessed foot, a rim of 12 mm over a shadow line, a black liner, bark on the soil and a water gauge.
Parts of a planter: PLANT_PL4 (the box, carries the plan_id), PLANT_PL4_SOIL and PLANT_PL4_GREEN (no plan_id, leaves hang over the rim).

Planting: the scanned plants of assets/plants, set leaf by leaf (class Bed). A leaf that would go through the box, a wall, a desk, the ground or
another leaf is turned about its plant, raised or made a little smaller until it stands free; when nothing helps it is left out.
"""
import math
import numpy as np, shapely
from scipy.spatial import cKDTree
from kit import *
import kit, plan as pl, gltf, check
from gltf import _pick

RIM, RIM_H, GAP, FOOT, BACK = 12, 12, 4, 60, 25                     # rim width and height, shadow line, height of the foot and how far it stands back
FLUTE = 11                                                         # depth of the ribs
MM = np.array([1000, -1000, 1000.])                                # Blender metres -> plan mm

# short name -> file, (blade, stalk) share of triangles near the eye and further inside, usual brightness of the leaf
KIND = {"pachira": ("pachira_tall", (.24, .2), (.14, .1)), "syngonium": ("syngonium_medium", (.28, .14), (.16, .08)), "calathea": ("calathea_low", (.36, .15), (.2, .08)),
        "anthurium": ("anthurium_low", (.1, 1), (.055, 1)), "fern": ("fern_low", (.55, 1), (.36, 1))}
BARK = {"a": .12, "b": 1, "c": .4, "d": .5}                         # share of the triangles of the pachira stems


# ------------------------------------------------------------------ the scanned plants, taken apart into leaves
class Leaf:
    __slots__ = ("mat", "near", "far", "base", "phi", "S", "N", "top", "area")


def _samples(m, step, *key):
    """Points on a mesh about step mm apart (metres, Blender axes) with the direction of the surface there."""
    P = m.P; n, a = kit._flat(P); c = np.cumsum(a); k = max(24, int(c[-1] * 1e6 / step ** 2)); g = rng("samples", *key); i = np.minimum(np.searchsorted(c, (np.arange(k) + g.random(k)) / k * c[-1]), len(P) - 1); u, v = g.random((2, k)); f = u + v > 1; u[f], v[f] = 1 - u[f], 1 - v[f]
    return P[i, 0] + u[:, None] * (P[i, 1] - P[i, 0]) + v[:, None] * (P[i, 2] - P[i, 0]), n[i]


_grown = {}
def grow(kind, variant):
    """(stem or None, list of leaves) of a scanned plant, in metres around its own foot."""
    if (kind, variant) in _grown: return _grown[kind, variant]
    name, near, far = KIND[kind]; stem = None; out = []
    for mat, m in gltf.model(name, variant, share=1):
        if mat.endswith("bark"): stem = (mat, gltf.reduce(m, BARK[variant]), *_samples(m, 7, kind, variant)); wood = cKDTree(m.P.reshape(-1, 3)); continue
        num, stalk = gltf.leaves(m); n = num.max() + 1; m.T[:, 0] = num; cut = []
        for blade, thin in (near, far):                             # the number of the leaf travels through reduce() in the tint
            q = join([gltf.reduce(_pick(m, ~stalk), blade)] + ([gltf.reduce(_pick(m, stalk), thin)] if stalk.any() else [])); i = q.T[:, 0].round().astype(int); q.T[:] = 1; cut.append([_pick(q, i == j) for j in range(n)])
        for j in range(n):
            f = Leaf(); f.mat = mat; f.near, f.far = cut[0][j], cut[1][j]; whole = _pick(m, num == j); f.S, f.N = _samples(whole, 9, kind, variant, j); f.top = f.S[:, 2].max(); f.area = kit._flat(whole.P)[1].sum(); q = whole.P.reshape(-1, 3)
            f.base = q[wood.query(q)[0].argmin()] if stem else q[(np.hypot(q[:, 0], q[:, 1]) + .4 * np.abs(q[:, 2])).argmin()]; d = f.S.mean(0) - (f.base if stem else 0); f.phi = math.atan2(d[1], d[0]); out.append(f)
    _grown[kind, variant] = stem, out; return _grown[kind, variant]


def _spin(a): c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]])
def _raise(a, phi):
    """Turn about the level axis across the direction phi: the tip of a leaf that points to phi goes up by the angle a."""
    k = np.array([math.sin(phi), -math.cos(phi), 0]); K = np.array([[0, -k[2], k[1]], [k[2], 0, -k[0]], [-k[1], k[0], 0]]); return np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K


def _poses(spin, up, small):
    """Every way to move a leaf, the smallest change first: (turn about the plant, raise, size)."""
    q = [(abs(s) / 40 + abs(u - 2) / 13 * (1.6 if u < 0 else 1) + (1 - f) * 7, math.radians(s), math.radians(u), f) for s in spin for u in up for f in small]; return [p[1:] for p in sorted(q, key=lambda p: (round(p[0], 6), p[1]))]
ROSETTE = _poses([0, 12, -12, 25, -25, 40, -40, 60, -60, 85, -85, 115, -115, 150, -150], [0, 9, 18, 28, 38, -7], [1, .9, .8])
FROND = _poses([0, 15, -15, 30, -30, 50, -50, 75, -75, 105, -105, 140, -140], [0, 12, 24, 36, 48, 60], [1, .88, .76])
CROWN = _poses([0, 14, -14, 28, -28, 45, -45, 70, -70, 100, -100], [0, 10, -10, 20, -20, 34, 48], [1, .9, .8])


class Bed:
    """The planted surface of one planter: where leaves may be and everything that already grows there. Outlines in plan mm.
    inner, outer: the inside and outside line of the box; soil, rim: heights. low, high: how far leaves may reach out below and above `split`.
    solid: [(outline, height)] things nearby that no leaf may enter."""
    def __init__(s, key, inner, outer, soil, rim, low, high, split=1150, solid=()):
        s.key, s.soil, s.rim, s.split = key, soil, rim, split; s.inner = poly(inner); s.box = poly(outer)
        s.inside, s.wall, s.low, s.high = s.inner.buffer(-5), s.box.buffer(4), poly(low), poly(high); s.solid = [(poly(q), h) for q, h in solid]
        b = s.high.union(s.low).bounds; s.free = check.allowed().intersection(sbox(b[0] - 900, b[1] - 900, b[2] + 900, b[3] + 900))
        for q in (s.inside, s.wall, s.low, s.high, s.free, *[q for q, _ in s.solid]): shapely.prepare(q)
        s.P, s.N, s.who, s.tree, s.n = np.zeros((0, 3)), np.zeros((0, 3)), np.zeros(0, int), None, 0; s.items = {}; s.log = []; s.dots = []

    def fits(s, p, base):
        """Is every point of a leaf in free air: not in the box, the ground or a neighbour, and not too far out?"""
        x, y, z = p.T; i = z < s.split
        if not shapely.contains_xy(s.high, x[~i], y[~i]).all() or not shapely.contains_xy(s.low, x[i], y[i]).all(): return False
        i = z < s.rim + 5; q = shapely.contains_xy(s.inside, x[i], y[i])
        if not (q | ~shapely.contains_xy(s.wall, x[i], y[i])).all(): return False
        dip = (z[i] < s.soil + 6) & q & (np.hypot(x[i] - base[0], y[i] - base[1]) > 30)
        if dip.sum() > 2: return False
        return not any((shapely.contains_xy(q, x, y) & (z < h)).any() for q, h in s.solid)

    def crossing(s, p):
        """How many points of a leaf have gone through another leaf."""
        if s.tree is None: return 0
        d, j = s.tree.query(p, distance_upper_bound=24); k = np.isfinite(d); d, j = d[k], j[k]; h = np.einsum("ij,ij->i", p[k] - s.P[j], s.N[j]); g = (d * d - h * h < 81) & (np.abs(h) > .6); w, up = s.who[j[g]], h[g] > 0
        return int(np.minimum(np.bincount(w[up], minlength=s.n), np.bincount(w[~up], minlength=s.n)).sum())

    def outside(s, P):
        """Largest plan area of one face over free floor below 2 m, as check.py measures it."""
        P = P[P[..., 2].min(1) < 2000]; o = ~shapely.contains_xy(s.free, P[..., 0], P[..., 1]).all(1)
        return 0 if not o.any() else shapely.area(shapely.difference(shapely.buffer(shapely.polygons(np.concatenate([P[o][..., :2], P[o][:, :1, :2]], 1)), .5), s.free)).max()

    def add(s, mat, m, p, n):
        s.items.setdefault(mat, []).append(m); s.P = np.r_[s.P, p]; s.N = np.r_[s.N, n]; s.who = np.r_[s.who, np.full(len(p), s.n)]; s.n += 1; s.tree = cKDTree(s.P)

    def plant(s, kind, variant, x, y, turn=None, scale=1.0, lean=0, to=0, sink=None, tone=1.0, skip=(), limit=3):
        """Set one plant at plan (x, y). lean = degrees it leans towards `to` (degrees on the drawing, 0 east, 90 south). tone = brightness. skip = numbers of leaves to leave out."""
        stem, leaves = grow(kind, variant); key = (s.key, kind, variant, round(x), round(y)); g = rng(*key); sink = (34 if stem else 4) if sink is None else sink; at = np.array([x, -y, s.soil - sink]) * .001
        a = math.radians(to); L = _raise(-math.radians(lean), math.atan2(-math.sin(a), math.cos(a))); order = sorted((i for i in range(len(leaves)) if i not in skip), key=lambda i: -leaves[i].top); best = (-1, None)
        for t in ([turn] if turn is not None else [15 * k + float(g.uniform(-6, 6)) for k in g.permutation(24)]):                # the turn in which most leaves stand free by themselves
            R = _spin(math.radians(t)) @ L; b = R @ np.zeros(3) + at; ok = sum(leaves[i].area for i in order if s.fits(((leaves[i].S[::3] * scale) @ R.T + at) * MM, (R @ (leaves[i].base * scale) + at) * MM))
            if ok > best[0]: best = (ok, R)
        R = best[1]; hue = np.array([1, 1, 1]) * tone * g.uniform(.86, 1) * (1 - np.array([.10, 0, .06]) * g.random()); done = moved = 0
        if stem:
            mat, m, q, n = stem; m = m.copy(); m.P = (m.P * scale) @ R.T + at; m.N = m.N @ R.T; keep = m.P[..., 2].max(1) * 1000 > s.soil - 12; s.add(mat, _pick(m, keep).tint(g.uniform(.85, 1)), ((q * scale) @ R.T + at) * MM, (n @ R.T) * [1, -1, 1])
        for i in order:
            f = leaves[i]
            for spin, up, small in (CROWN if stem else FROND if kind == "fern" else ROSETTE):
                M = _raise(up, f.phi) * small; c = f.base - M @ f.base
                if stem: Z = _spin(spin); c = f.base - Z @ (M @ f.base); M = Z @ M
                else: Z = _spin(spin); c = Z @ c; M = Z @ M
                M = R @ M * scale; c = R @ c * scale + at; base = (M @ f.base + c) * MM
                if not s.fits((f.S[::4] @ M.T + c) * MM, base): continue
                p = (f.S @ M.T + c) * MM
                if not s.fits(p, base) or s.crossing(p) > limit: continue
                front = p[:, 2].max() > s.rim + 260 or not shapely.contains_xy(s.inner, p[:, 0], p[:, 1]).all(); m = f.near if front else f.far
                if s.outside((m.P @ M.T + c) * MM) > 140: continue
                m = m.copy(); m.P = m.P @ M.T + c; Q = M / (scale * small); m.N = m.N @ Q.T; old = g.random() < .07
                s.add(f.mat, m.tint(hue * g.uniform(.86, 1) * ([1, .93, .62] if old else 1)), p, (f.N @ Q.T) * [1, -1, 1]); s.dots.append(p); done += 1; moved += abs(spin) + abs(up) > .02; break
        s.log.append(f"{kind} {variant} {done}/{len(order)} leaves, {moved} moved"); return s

    def part(s, name):
        p = Part(name, coll="PLANTS")
        for mat, m in s.items.items(): p.add(mat, *m, light="vx")
        return p

    def overhang(s):
        """How far leaves reach over the outside line of the box: [below 1 m, above 1 m] in mm."""
        if not s.dots: return [0, 0]
        q = np.concatenate(s.dots); d = shapely.distance(s.box, shapely.points(q[:, 0], q[:, 1])); i = q[:, 2] < 1000; return [round(float(d[k].max(initial=0))) for k in (i, ~i)]


# ------------------------------------------------------------------ the ground
def hills(x, y, size, *key):
    """Soft random hills between -1 and 1, about size mm wide."""
    g = rng("hills", *key).random((32, 32)) * 2 - 1; x = np.asarray(x, float) / size; y = np.asarray(y, float) / size; i = np.floor(x).astype(int); j = np.floor(y).astype(int); f = x - i; h = y - j; f = f * f * (3 - 2 * f); h = h * h * (3 - 2 * h)
    q = lambda a, b: g[a % 32, b % 32]; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - h) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * h


BARK_MAP = np.array([(1220, 1010, 1400, 1130), (1230, 1170, 1460, 1300), (1260, 1450, 1500, 1680), (1330, 1770, 1500, 1900)], float)        # plain bark in the picture of the pachira stem, pixels of 2048
def _bark_uv(q, size, g, px):
    """Texture places for pieces given in mm around their middle: each gets its own cut of the bark, px pixels per mm."""
    k = BARK_MAP[g.integers(4, size=len(q))]; half = size * px / 2; mid = k[:, :2] + half + g.random((len(q), 2)) * np.maximum(k[:, 2:] - k[:, :2] - 2 * half, 1); u = (mid[:, None] + q * px) / 2048; return np.stack([u[..., 0], 1 - u[..., 1]], 2)


def chips(shape, height, n, bed=None, key=0):
    """A layer of bark pieces on the ground. shape = where, height(x, y) = the ground there. They lie closest where no leaf hides them."""
    p = poly(shape).buffer(-3); b = p.bounds; g = rng("chips", key); k = n * 16; xy = g.uniform(b[:2], b[2:], (k, 2)); L = g.gamma(9, 4.6, k).clip(20, 70); W = L * g.uniform(.32, .6, k); w = g.uniform(0, 2 * math.pi, k); c, s = np.cos(w)[:, None], np.sin(w)[:, None]
    e = g.uniform(-.13, .13, (k, 4, 2)) + [[-.5, -.5], [.5, -.5], [.5, .5], [-.5, .5]]; q = e * np.c_[L, W][:, None]; X = q[..., 0] * c - q[..., 1] * s + xy[:, :1]; Y = q[..., 0] * s + q[..., 1] * c + xy[:, 1:]; dark = np.zeros(k)
    if bed is not None and bed.dots: t = np.concatenate(bed.dots); t = t[t[:, 2] > bed.soil]; dark = np.minimum([len(i) / 45 for i in cKDTree(t[:, :2]).query_ball_point(xy, 32)], 1.6)
    ok = np.flatnonzero(shapely.contains_xy(p, X, Y).all(1)); ok = ok[np.argsort(dark[ok] * .5 + g.random(len(ok)))]; free = np.sqrt(L * W) * (.62 + .3 * dark); take = []
    for i in ok:                                                    # the next piece lies beside the others, not in them
        if len(take) >= n: break
        if not take or (np.hypot(*(xy[take] - xy[i]).T) > (free[take] + free[i]) / 2).all(): take.append(i)
    i = np.array(take); n = len(i); xy, L, W, q, c, s = xy[i], L[i], W[i], q[i], c[i], s[i]; H = g.uniform(4, 9.5, n) * (.55 + L / 80); r = np.stack([np.c_[g.uniform(-.38, -.16, n), g.uniform(-.16, .16, n)], np.c_[g.uniform(.16, .38, n), g.uniform(-.16, .16, n)]], 1) * np.c_[L, W][:, None]
    q = np.concatenate([q, r], 1); z = np.c_[np.full((n, 4), -4.), H, H * g.uniform(.7, 1.1, n)] + q[..., 0] * g.normal(0, .11, (n, 1)) + q[..., 1] * g.normal(0, .11, (n, 1)) + height(xy[:, 0], xy[:, 1])[:, None] + g.uniform(0, 5, (n, 1))         # four corners in the ground, a ridge of two points
    P = B(np.stack([q[..., 0] * c - q[..., 1] * s + xy[:, :1], q[..., 0] * s + q[..., 1] * c + xy[:, 1:], z], 2)); U = _bark_uv(q, np.c_[L, W] * 1.26, g, 1.9); F = [[0, 1, 5, 4], [2, 3, 4, 5], [1, 2, 5, 5], [3, 0, 4, 4]]
    P = np.concatenate([P[:, f] for f in F]); U = np.concatenate([U[:, f] for f in F]); T = np.tile(np.exp(g.normal(-.3, .22, n)).clip(.42, 1)[:, None] * (1 - np.array([0, .10, .16]) * g.random((n, 1))), (4, 1)); o = kit._out(P, np.tile([0, 0, 1.], (len(P), 1)))
    return Mesh(kit._take(P, o), None, kit._take(U, o), T=T)


def ground(shape, z, key):
    """(uneven ground of crumbs, function that gives its height)"""
    height = lambda x, y: z + 5 * hills(x, y, 130, key) + 1.6 * hills(x, y, 31, key, 1); m = flat(shape, z, tile=(48, 48), key=("soil", key)); q = m.P * MM; q[..., 2] = height(q[..., 0], q[..., 1]); m.P = q / MM; g = rng("ground", key)
    m.UV = _bark_uv(q[..., :2] - (q[..., :2].min(1, keepdims=True) + q[..., :2].max(1, keepdims=True)) / 2, np.full((len(q), 2), 48.), g, 2.2); m.T = np.tile(g.uniform(.3, .46, len(q))[:, None], (1, 3)); return m.smooth(80), height


# ------------------------------------------------------------------ the boxes
def band(line, z0, z1, side=1, shut=True, grain="x", key=None):
    """Upright faces along a line of plan points, seen from the right of the walking direction (side 1) or from the left (-1)."""
    p = np.array(line, float); a = p if shut else p[:-1]; b = np.roll(p, -1, 0) if shut else p[1:]; k = np.linalg.norm(b - a, axis=1) > .01; a, b = a[k], b[k]; d = b - a; l = np.linalg.norm(d, axis=1); s = np.r_[0, np.cumsum(l)]; c = lambda q, z: np.c_[q, np.full(len(q), z)]; P = B(np.stack([c(a, z0), c(b, z0), c(b, z1), c(a, z1)], 1))
    U = np.stack([np.stack([s[:-1], s[1:], s[1:], s[:-1]], 1), np.tile([0, 0, z1 - z0, z1 - z0], (len(a), 1))], 2) * .001 + rng("band", key).random(2) * 5; ref = np.c_[-d[:, 1], -d[:, 0], np.zeros(len(a))] * side; o = kit._out(P, ref)
    return Mesh(kit._take(P, o), None, kit._take(U if grain == "x" else U[..., ::-1], o)).smooth(40)


def planter(id, top, oak, seen, desk="", tube_at=None):
    """The box of a drawn planter at exactly the drawn rectangle. seen: sides one can see, walking order for the oak: "NWS" or "WS". desk: side where desk tops arrive.
    Returns (Part, outline of the soil, outline of the box)."""
    x0, y0, x1, y1 = pl.furn_rect(id); wall = [k for k in "NESW" if k not in seen + desk]; R = 34 if oak else 0
    def line(d, r=None):                                             # the outline d mm inside; 2 mm off a wall
        k = {s: d + 2 * (s in wall) for s in "NESW"}; r = R if r is None else r; return rrect(x0 + k["W"], y0 + k["N"], x1 - k["E"], y1 - k["S"], [max(r - d, 0) if a in seen and b in seen else 0 for a, b in ("NW", "NE", "SE", "SW")], 6)
    p = Part("PLANT_" + id, id=id, coll="FURNITURE"); z1 = top - RIM_H - GAP; hide = "".join(wall)
    f = {s: BACK * (s in seen + desk) for s in "NESW"}; p.add("bronze", box(x0 + f["W"], y0 + f["N"], 0, x1 - f["E"], y1 - f["S"], FOOT, bevel=0, skip="TB" + hide, key=id), light="vx")
    if oak:
        z0 = FOOT + 3; i = FLUTE + 1.5; r = R - i; a, b, c, d = x0 + i, y0 + i, x1 - (3 if desk else 1), y1 - i; w = 20; t = dict(bevel=2, grain="z")
        if desk: path = [(c - w, b), *arc(a + r, b + r, r, 270, 180, 6), *arc(a + r, d - r, r, 180, 90, 6), (c - w, d)]; n, s, e = y0 + 1.5, y1 - 1.5, c - w; ends = [band([(e, d), (e, s - 1.5), (e + 1.5, s), (c - 2, s), (c, s - 2), (c, n + 2), (c - 2, n), (e + 1.5, n), (e, n + 1.5), (e, b)], z0, z1, 1, False, "z", id)]
        else: path = [(a, y0 + 2 + w), *arc(a + r, d - r, r, 180, 90, 6), (c - w, d)]; ends = [box(x0 + 1.5, y0 + 2, z0, a + 8, y0 + 2 + w, z1, skip="TBNE", key=(id, 1), **t), box(c - w, d - 8, z0, c, y1 - 1.5, z1, skip="TBNE", key=(id, 2), **t)]
        p.add("oak_smoked", fluted(path, z0, z1, depth=FLUTE, seg=5, dice=240, key=id), *ends, light="vx")
    else:
        k = {s: 3 * (s in desk) + 2 * (s in wall) for s in "NESW"}; p.add("bronze", box(x0 + k["W"], y0 + k["N"], FOOT, x1 - k["E"], y1 - k["S"], z1, bevel=2.5, skip="TB" + hide, key=id))
    p.add("gap_dark", flat(poly(line(3.2)).difference(poly(line(9))), z1 - .5), band(line(9), z1 - 1, top - RIM_H, -1), light="vx")
    ring = poly(line(0)).difference(poly(line(RIM))); p.add("bronze_brushed" if oak else "bronze", prism(ring, top - RIM_H, top, bevel=1.5, skip="B", key=id), light="vx")
    soil = top - 50; p.add("plastic_black", band(line(RIM + 1), soil - 16, top - RIM_H), light="vx")
    if tube_at: u, v = tube_at; q = line(RIM + 30, 0); a = np.array(q).min(0); b = np.array(q).max(0); x, y = a + (b - a) * [u, v]; p.add("plastic_black", cyl(x, y, 7, soil - 8, soil + 34, 1, 14, key=id), cyl(x, y, 9.5, soil + 34, soil + 41, 1.5, 14, skip="", key=id), light="vx")
    return p, line(RIM + 1.6), line(0), soil


# ------------------------------------------------------------------ what grows where
# top, oak, sides one sees, desk side, front, corner of the water gauge, then the plants: kind, variant, place along the box (0 to 1 from the west or north end), place from the front (0) to the back (1), more
def _q(k, v, u, w, **o): return k, v, u, w, o
BEDS = {
    "PL1": (780, False, "ESW", "N", "S", (0, 0), [_q("pachira", "c", .27, .62, scale=.86), _q("syngonium", "leaves", .70, .60, scale=.92), _q("anthurium", "d", .93, .55, scale=.95, lean=8), _q("calathea", "b", .50, .34, lean=10), _q("fern", "d", .09, .40, lean=10), _q("calathea", "e", .74, .16, lean=14), _q("fern", "a", .34, .14, scale=.85, lean=12)]),
    "PL2": (780, False, "ESW", "N", "S", (1, 0), [_q("pachira", "a", .70, .64, scale=.88), _q("calathea", "a", .30, .55, scale=.98), _q("anthurium", "d", .50, .40, lean=8), _q("fern", "d", .92, .42, lean=10), _q("calathea", "c", .09, .45, lean=9), _q("anthurium", "f", .72, .14, lean=14), _q("fern", "d", .40, .12, scale=.85, lean=12)]),
    "PL3": (780, False, "ESW", "N", "S", (0, 0), [_q("syngonium", "leaves", .24, .58, scale=1.0), _q("pachira", "b", .62, .62, scale=1.1), _q("anthurium", "b", .82, .55, scale=.92, skip=(8, 9)), _q("fern", "a", .46, .30, scale=.95, lean=10), _q("calathea", "e", .06, .35, lean=10), _q("calathea", "b", .68, .16, lean=14), _q("fern", "d", .95, .25, scale=.9, lean=12)]),
    "PL4": (780, True, "NWS", "E", "W", (1, 1), [_q("pachira", "c", .30, .60, scale=.9), _q("calathea", "a", .60, .52, scale=1.0), _q("anthurium", "d", .84, .55, scale=1.05, lean=6), _q("fern", "a", .10, .42, scale=.95, lean=10), _q("calathea", "e", .43, .16, lean=14), _q("fern", "d", .76, .12, scale=.9, lean=14), _q("anthurium", "f", .96, .30, lean=12)]),
    "PL5": (780, True, "NWS", "E", "W", (1, 0), [_q("anthurium", "b", .24, .58, scale=.95, skip=(8, 9)), _q("pachira", "b", .74, .62, scale=1.12), _q("pachira", "b", .56, .66, scale=.9), _q("calathea", "c", .48, .36, lean=8), _q("fern", "a", .06, .40, scale=.92, lean=12), _q("calathea", "b", .92, .45, lean=8), _q("fern", "d", .74, .14, scale=.9, lean=14), _q("calathea", "d", .32, .12, lean=16)]),
    "PL6": (780, True, "NWS", "E", "W", (1, 1), [_q("pachira", "a", .38, .62, scale=.88), _q("syngonium", "leaves", .74, .58, scale=.95), _q("calathea", "a", .13, .50, scale=.92, lean=5), _q("fern", "d", .52, .16, lean=14), _q("anthurium", "f", .31, .12, lean=14), _q("fern", "a", .95, .42, scale=.9, lean=12), _q("calathea", "e", .72, .10, lean=16)]),
    "PL7": (600, False, "ES", "", "E", (1, 1), [_q("pachira", "c", .32, .60, scale=1.0), _q("anthurium", "a", .74, .55, scale=.92), _q("calathea", "a", .30, .26, scale=.92, lean=8), _q("syngonium", "leaves", .12, .55, scale=.8), _q("fern", "a", .93, .30, scale=1.0, lean=12), _q("calathea", "c", .56, .16, lean=14), _q("fern", "d", .06, .20, lean=12)]),
    "PL8": (600, False, "NE", "", "E", (0, 1), [_q("pachira", "a", .62, .62, scale=.95), _q("calathea", "b", .30, .55, scale=1.0, lean=6), _q("syngonium", "leaves", .78, .32, scale=.78), _q("fern", "a", .14, .28, scale=.9, lean=12), _q("anthurium", "f", .50, .16, lean=14), _q("fern", "d", .88, .12, scale=.9, lean=12)]),
    "PL9": (780, True, "WS", "", "S", (1, 0), [_q("pachira", "c", .74, .62, scale=.92), _q("anthurium", "a", .38, .60, scale=.85), _q("calathea", "a", .16, .50, scale=.92, lean=6), _q("fern", "a", .56, .22, lean=12), _q("calathea", "c", .90, .30, lean=8), _q("fern", "d", .05, .22, lean=12), _q("calathea", "e", .33, .10, lean=16)]),
    "PL10": (900, False, "NES", "", "E", (0, 0), [_q("syngonium", "leaves", .50, .60, scale=.86), _q("calathea", "b", .50, .28, scale=.95, lean=8), _q("fern", "d", .50, .06, scale=.95, lean=14), _q("anthurium", "f", .30, .86, scale=.95)]),
}
FRONT = {"E": 0, "S": 90, "W": 180, "N": 270}


def reach(r, out): return [r[0] - out["W"], r[1] - out["N"], r[2] + out["E"], r[3] + out["S"]]


def bed(id):
    """[box, soil, green] of one drawn planter"""
    top, oak, seen, desk, front, gauge, plants = BEDS[id]; r = pl.furn_rect(id); p, inner, outer, soil = planter(id, top, oak, seen, desk, gauge)
    low = {s: 72 if s in seen else 34 if s in desk else -8 for s in "NESW"}; high = {s: 66 if s in seen else 210 if s in desk else -8 for s in "NESW"}
    s = Bed(id, inner, outer, soil, top, reach(r, low), reach(r, high)); n = -(FRONT[front] // 90 % 2 == 0)
    for kind, v, u, w, o in plants:
        x0, y0, x1, y1 = poly(inner).bounds
        if front in "EW": x = x0 + w * (x1 - x0) if front == "W" else x1 - w * (x1 - x0); y = y0 + u * (y1 - y0)
        else: y = y0 + w * (y1 - y0) if front == "N" else y1 - w * (y1 - y0); x = x0 + u * (x1 - x0)
        if id == "PL10": x, y = x1 - w * (x1 - x0), y0 + u * (y1 - y0)
        s.plant(kind, v, x, y, to=FRONT[front], **o)
    m, height = ground(inner, soil, id); q = Part(f"PLANT_{id}_SOIL").add("planter_mulch", m, light="vx"); area = poly(inner).area; q.add("planter_mulch", chips(inner, height, int(area / 1500), s, id), light="vx")
    print(f"   {id}: " + "; ".join(s.log), "| over the rim", s.overhang(), "mm | triangles", p_tris(p), p_tris(q), p_tris(s.part("x"))); return [p, q, s.part(f"PLANT_{id}_GREEN")]


def p_tris(p): return sum(m.tris for _, m, _ in p.items)


# ------------------------------------------------------------------ the tree of the collab island
def island():
    """The planting of the collab planter: the tallest pachira as the landmark of the floor, low plants at its foot. Soil and box belong to collab.py."""
    r = pl.furn_rect("COL-PLANTER")
    try: import collab; inner, soil, rim, outer = collab.PLANTER_SOIL, collab.PLANTER_SOIL_Z, collab.PLANTER_TOP, collab.arch(0)
    except Exception: inner = [r[0] + 30, r[1] + 30, r[2] - 30, r[3] - 30]; soil, rim, outer = 640, 700, r
    sofa, spine, ledge = (pl.furn_rect(k) for k in ("COL-SOFA-LONG", "COL-SPINE", "COL-LEDGE-E")); solid = [(sofa, 860), (spine, 830), (ledge, 830)]
    s = Bed("COLLAB", inner, outer, soil, rim, reach(r, dict(W=80, E=80, N=90, S=60)), reach(r, dict(W=270, E=300, N=270, S=420)), 1150, solid); cx, cy = (r[0] + r[2]) / 2, (r[1] + r[3]) / 2 + 20
    s.plant("pachira", "d", cx, cy, scale=.98, sink=30); s.plant("calathea", "a", cx + 135, cy - 40, scale=.95, lean=6, to=0); s.plant("anthurium", "c", cx - 130, cy - 20, scale=.9, lean=6, to=200)
    s.plant("fern", "a", cx - 40, cy - 185, scale=.95, lean=12, to=270); s.plant("calathea", "e", cx + 60, cy + 150, scale=1.0); s.plant("fern", "d", cx + 175, cy + 120, scale=.9, lean=10, to=20); s.plant("fern", "d", cx - 185, cy + 110, scale=.9, lean=10, to=160)
    q = Part("PLANT_COLLAB_SOIL").add("planter_mulch", chips(inner, lambda x, y: np.full(np.shape(x), soil + 3.), 200, s, "collab"), light="vx"); print("   COLLAB: " + "; ".join(s.log), "| over the rim", s.overhang(), "mm | triangles", p_tris(q), p_tris(s.part("x"))); return [q, s.part("PLANT_COLLAB_GREEN")]


# ------------------------------------------------------------------ small plants
def desk_plant(part, x, y, z, key=0, kind=None):
    """A small potted plant for a desk, a shelf or a counter: foot at plan (x, y, z), about 170 to 200 mm across, 200 to 290 high, under 1,300 triangles.
    kind 0 the scanned haworthia in its own pot, 1 a small calathea in a dark pot, 2 a fern in a white pot; without kind the key decides."""
    g = rng("desk plant", key); kind = int(g.integers(3)) if kind is None else kind; turn = float(g.uniform(0, 360))
    if kind == 0: return gltf.put(part, "haworthia_desk", x, y, z, turn=turn, scale=float(g.uniform(.9, 1.0)))
    r, h = (62, 96) if kind == 1 else (58, 104); pot = [(r * .74, 0), (r * .78, 2), (r, h - 2), (r - 1.2, h), (r - 4.8, h), (r - 6, h - 2), (r - 7, h - 16)]
    part.add("metal_dark" if kind == 1 else "ceramic", lathe(x, y, [(a, z + b) for a, b in pot], 32, key=key), light="vx"); m, height = ground(circle(x, y, r - 6.6, 20), z + h - 14, ("desk", key)); part.add("planter_mulch", m, light="vx")
    s = Bed(("desk", key), circle(x, y, r - 7, 32), circle(x, y, r, 32), z + h - 14, z + h, circle(x, y, 150, 40), circle(x, y, 150, 40), z + 3000); s.free = poly([x - 500, y - 500, x + 500, y + 500])
    if kind == 1: s.plant("calathea", "de"[int(g.integers(2))], x, y, turn=turn, scale=.86)
    else: s.plant("fern", "ad"[int(g.integers(2))], x, y, turn=turn, scale=.46)
    for mat, m in s.items.items(): part.add(mat, *m, light="vx")
    return part


def build():
    out = []
    for id in BEDS: out += bed(id)
    return out + island()
