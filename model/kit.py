"""Geometry kit. Plain Python with numpy and shapely, no Blender.

You write in PLAN MILLIMETRES: x to the east (right on the drawing), y to the south (down on the drawing), z up from
the finished floor. Meshes are stored in Blender metres (X = x/1000, Y = -y/1000, Z = z/1000) with all faces outwards.
Read model/CONTRACT.md before you use it.

A Mesh is a soup of quads. A triangle is a quad whose last two corners are the same. Per corner: position P, normal N,
texture place UV in metres, light place LM in metres. Per face: chart CH (a flat patch of the lightmap), tint T.
"""
import json, math, os, zlib
import numpy as np
from shapely.geometry import Polygon, MultiPolygon, LineString, box as sbox
from shapely.geometry.polygon import orient as _orient
from shapely.ops import unary_union
import mapbox_earcut as _earcut

TURN = {"S": 0, "E": 90, "N": 180, "W": 270}                # turn of a thing whose front looks south in its own frame


def _seed(*a):
    return zlib.crc32(repr(a).encode()) & 0xffffffff


def rng(*a):
    """Random numbers that are the same in every run."""
    return np.random.default_rng(_seed(*a))


def B(p):
    """plan mm -> Blender metres"""
    p = np.asarray(p, np.float64)
    return p * np.array([.001, -.001, .001])


def _flat(P):
    n = np.cross(P[:, 2] - P[:, 0], P[:, 3] - P[:, 1])
    a = np.linalg.norm(n, axis=1)
    return n / np.maximum(a, 1e-15)[:, None], a * .5


class Mesh:
    __slots__ = ("P", "N", "UV", "LM", "CH", "T")

    def __init__(s, P, N=None, UV=None, LM=None, CH=None, T=None):
        s.P = np.asarray(P, np.float64).reshape(-1, 4, 3); n = len(s.P)
        s.N = np.repeat(_flat(s.P)[0][:, None], 4, 1) if N is None else np.asarray(N, np.float64).reshape(n, 4, 3)
        s.UV = np.zeros((n, 4, 2)) if UV is None else np.asarray(UV, np.float64).reshape(n, 4, 2)
        s.LM = np.zeros((n, 4, 2)) if LM is None else np.asarray(LM, np.float64).reshape(n, 4, 2)
        s.CH = np.full(n, -1, np.int64) if CH is None else np.asarray(CH, np.int64).reshape(n)
        s.T = np.ones((n, 3)) if T is None else np.broadcast_to(np.asarray(T, np.float64), (n, 3)).copy()

    # ---- basic facts
    def __len__(s): return len(s.P)
    def __add__(s, o): return join([s, o])
    @property
    def tris(s): return int(len(s.P) * 2 - s._tri().sum())
    def _tri(s): return np.abs(s.P[:, 3] - s.P[:, 2]).max(1) < 1e-9
    def copy(s): return Mesh(s.P.copy(), s.N.copy(), s.UV.copy(), s.LM.copy(), s.CH.copy(), s.T.copy())
    def bounds(s):
        """[x0, y0, z0, x1, y1, z1] in plan mm"""
        p = s.P.reshape(-1, 3) * [1000, -1000, 1000]; return [round(float(v), 2) for v in (*p.min(0), *p.max(0))]

    # ---- moving
    def _rot(s, R, c):
        s.P = (s.P - c) @ R.T + c; s.N = s.N @ R.T; return s
    def move(s, x=0, y=0, z=0): s.P = s.P + B([x, y, z]); return s
    def turn(s, how, about=(0, 0)):
        """Turn about the vertical through a plan point. how = "S" "E" "N" "W" (the front looked south before) or degrees, counter-clockwise on the drawing."""
        a = math.radians(TURN.get(how, how) if isinstance(how, str) else how); c, n = math.cos(a), math.sin(a)
        return s._rot(np.array([[c, -n, 0], [n, c, 0], [0, 0, 1.]]), B([about[0], about[1], 0]))
    def tilt(s, deg, axis="x", about=(0, 0, 0)):
        """Tip about a horizontal axis. axis "x": positive lifts the south side. axis "y": positive lifts the west side... check in the preview."""
        a = math.radians(deg); c, n = math.cos(a), math.sin(a)
        R = np.array([[1, 0, 0], [0, c, n], [0, -n, c]]) if axis == "x" else np.array([[c, 0, n], [0, 1, 0], [-n, 0, c]])
        return s._rot(R.astype(float), B(about))
    def mirror(s, axis="x", at=0):
        k = 0 if axis == "x" else 1; v = at * (.001 if k == 0 else -.001)
        s.P[..., k] = 2 * v - s.P[..., k]; s.N[..., k] *= -1; return s.flip(False)
    def scale(s, f, about=(0, 0, 0)): c = B(about); s.P = (s.P - c) * f + c; return s
    def flip(s, normals=True):
        """Turn the faces inside out (winding), and the normals too unless told not to."""
        t = s._tri(); q = np.where(t[:, None], [[2, 1, 0, 0]], [[3, 2, 1, 0]])
        for k in ("P", "N", "UV", "LM"):
            a = getattr(s, k); setattr(s, k, np.take_along_axis(a, np.broadcast_to(q[:, :, None], a.shape), 1))
        if normals: s.N = -s.N
        return s

    # ---- looks
    def tint(s, v): s.T = s.T * np.asarray(v, float); return s
    def vary(s, amount=.03, *key):
        """One slightly different brightness for the whole mesh, so that neighbours are not identical."""
        return s.tint(1 + amount * (rng("vary", *key).random() * 2 - 1))
    def shift_uv(s, *key):
        """Start the texture somewhere else, so that neighbours do not show the same grain."""
        s.UV = s.UV + rng("uv", *key).random(2) * 7.3; return s
    def turn_uv(s): s.UV = s.UV[..., ::-1].copy(); return s
    def smooth(s, angle=40):
        """Soft normals across edges flatter than angle. Big faces win, so flat faces stay flat and bevels look round."""
        fn, area = _flat(s.P); n = len(s.P); key = np.round(s.P.reshape(-1, 3) * 2e4).astype(np.int64)
        _, inv = np.unique(key, axis=0, return_inverse=True); inv = inv.reshape(-1); order = np.argsort(inv, kind="stable"); si = inv[order]
        start = np.r_[0, np.flatnonzero(np.diff(si)) + 1]; cnt = np.diff(np.r_[start, len(si)]); face = np.repeat(np.arange(n), 4); lim = math.cos(math.radians(angle))
        N = np.zeros((n * 4, 3)); t = s._tri(); w = area.copy(); wc = np.repeat(w, 4); wc[3::4] = np.where(t, 0, wc[3::4])
        for c in np.unique(cnt):
            g = start[cnt == c]; idx = order[g[:, None] + np.arange(c)]; f = fn[face[idx]]; dot = np.einsum("gik,gjk->gij", f, f) >= lim
            N[idx.reshape(-1)] = np.einsum("gij,gj,gjk->gik", dot.astype(float), wc[idx] + 1e-12, f).reshape(-1, 3)
        s.N = (N / np.maximum(np.linalg.norm(N, axis=1), 1e-15)[:, None]).reshape(n, 4, 3); return s
    def dice(s, size=250):
        """Cut faces into pieces no longer than size mm. Needed where light is stored per corner (light="vx")."""
        d = size * .001; L = lambda a, b: np.linalg.norm(s.P[:, a] - s.P[:, b], axis=1)
        nu = np.maximum(1, np.ceil((np.maximum(L(0, 1), L(3, 2)) - .012) / d)).astype(int); nv = np.maximum(1, np.ceil((np.maximum(L(1, 2), L(0, 3)) - .012) / d)).astype(int)
        t = s._tri(); nu[t & (nu < 3)] = 1; nv[t & (nv < 3)] = 1; out = []
        for a, b in {(int(i), int(j)) for i, j in zip(nu, nv)}:
            m = (nu == a) & (nv == b)
            if a == 1 and b == 1: out.append(Mesh(s.P[m], s.N[m], s.UV[m], s.LM[m], s.CH[m], s.T[m])); continue
            u, v = np.meshgrid(np.arange(a), np.arange(b)); u = u.reshape(-1); v = v.reshape(-1); k = len(u)
            cu = np.stack([u, u + 1, u + 1, u], 1) / a; cv = np.stack([v, v, v + 1, v + 1], 1) / b
            W = np.stack([(1 - cu) * (1 - cv), cu * (1 - cv), cu * cv, (1 - cu) * cv], 2)             # (k, 4 corners, 4 weights)
            f = lambda A: np.einsum("kcw,mwd->mkcd", W, A[m]).reshape(-1, 4, A.shape[2])
            N = f(s.N); N /= np.maximum(np.linalg.norm(N, axis=2, keepdims=True), 1e-15)
            q = Mesh(f(s.P), N, f(s.UV), f(s.LM), np.repeat(s.CH[m], k), np.repeat(s.T[m], k, 0)); keep = _flat(q.P)[1] > 1e-10
            for key in Mesh.__slots__: setattr(q, key, getattr(q, key)[keep])
            out.append(q)
        return join(out, False)


def join(meshes, renumber=True):
    ms = [m for m in meshes if m is not None and len(m)]
    if not ms: return Mesh(np.zeros((0, 4, 3)))
    ch = []; at = 0
    for m in ms:
        ch.append(np.where(m.CH >= 0, m.CH + at, -1) if renumber else m.CH); at += (int(m.CH.max()) + 1 if len(m.CH) and m.CH.max() >= 0 else 0) if renumber else 0
    r = Mesh.__new__(Mesh)
    for k in ("P", "N", "UV", "LM", "T"): setattr(r, k, np.concatenate([getattr(m, k) for m in ms]))
    r.CH = np.concatenate(ch); return r


def _out(P, ref):
    """Wind each face so that it looks along ref."""
    bad = np.einsum("ij,ij->i", _flat(P)[0], ref) < 0; t = np.abs(P[:, 3] - P[:, 2]).max(1) < 1e-9
    o = np.tile(np.arange(4), (len(P), 1)); o[bad & ~t] = [3, 2, 1, 0]; o[bad & t] = [2, 1, 0, 0]; return o


def _take(A, o): return np.take_along_axis(A, np.broadcast_to(o[:, :, None], (*o.shape, A.shape[2])), 1)


# ------------------------------------------------------------------ boxes
def box(x0, y0, z0, x1, y1, z1, bevel=2.0, skip="", grain=None, uv="local", key=None):
    """A box with softly broken edges. Give plan mm.
    skip   faces nobody can see: any of N S E W T B (north, south, east, west, top, bottom). Always skip a face that touches another thing.
    grain  "x" "y" or "z": the way the wood grain (texture U) runs. None: along the longer visible side
    uv     "local": texture starts at a random place. "world": texture lies on plan coordinates, so that neighbours join up"""
    lo = np.array([min(x0, x1), min(y0, y1), min(z0, z1)], float); hi = np.array([max(x0, x1), max(y0, y1), max(z0, z1)], float); size = hi - lo
    if (size < 1e-6).any(): return Mesh(np.zeros((0, 4, 3)))
    b = min(bevel, size.min() * .45); FACE = {"W": (0, 0), "E": (0, 1), "N": (1, 0), "S": (1, 1), "B": (2, 0), "T": (2, 1)}
    gone = {FACE[c] for c in skip.upper()}; bev = np.array([[0. if (a, k) in gone else b for k in (0, 1)] for a in range(3)])
    if grain is None: grain = "xyz"[int(np.argmax(size))]
    g = "xyz".index(grain); off = rng("box", key if key is not None else (*lo.round(1), *hi.round(1))).random(2) * 5 if uv == "local" else np.zeros(2)
    def vert(c, a):                                     # corner c = (0/1, 0/1, 0/1), lying on the face of axis a
        return np.array([(hi[k] if c[k] else lo[k]) if k == a else (hi[k] - bev[k, 1] if c[k] else lo[k] + bev[k, 0]) for k in range(3)])
    axes = {0: (1, 2), 1: (0, 2), 2: (0, 1)}
    for a, (u, v) in list(axes.items()):
        if v == g: axes[a] = (v, u)
    P, N, UV, LM, CH, R = [], [], [], [], [], []; chart = {}
    def normal(a, k): n = np.zeros(3); n[a] = (1 if k else -1) * (-1 if a == 1 else 1); return n           # already in Blender's directions
    def place(p, a, k):                                 # texture and light place of p on the face (a, k)
        u, v = axes[a]; t = (np.array([p[u], p[v]]) - (0 if uv == "world" else np.array([lo[u], lo[v]]))) * .001 + off + (0 if uv == "world" else .37 * (a * 2 + k))
        q = np.array([np.clip(p[w], lo[w] + bev[w, 0], hi[w] - bev[w, 1]) - lo[w] for w in (u, v)]) * .001; return t, q
    def face(pts, ns, a, k, ref):
        P.append(pts); N.append(ns); t = [place(p, a, k) for p in pts]; UV.append([i[0] for i in t]); LM.append([i[1] for i in t]); CH.append(chart[(a, k)]); R.append(ref)
    for a in range(3):
        o1, o2 = [i for i in range(3) if i != a]
        for k in (0, 1):
            if (a, k) in gone: continue
            chart[(a, k)] = len(chart); ring = []
            for i, j in ((0, 0), (1, 0), (1, 1), (0, 1)):
                c = [0, 0, 0]; c[a], c[o1], c[o2] = k, i, j; ring.append(vert(c, a))
            face(ring, [normal(a, k)] * 4, a, k, normal(a, k))
    if b > 0:
        for a in range(3):
            for d in range(a + 1, 3):
                e = 3 - a - d
                for ka in (0, 1):
                    for kd in (0, 1):
                        if (a, ka) in gone or (d, kd) in gone: continue
                        c0 = [0, 0, 0]; c0[a], c0[d], c0[e] = ka, kd, 0; c1 = list(c0); c1[e] = 1
                        fa = size[[i for i in range(3) if i != a]].prod(); fd = size[[i for i in range(3) if i != d]].prod(); m = (a, ka) if fa >= fd else (d, kd)
                        face([vert(c0, a), vert(c1, a), vert(c1, d), vert(c0, d)], [normal(a, ka)] * 2 + [normal(d, kd)] * 2, *m, normal(a, ka) + normal(d, kd))
        for c in np.ndindex(2, 2, 2):
            if any((a, c[a]) in gone for a in range(3)): continue
            p = [vert(c, a) for a in range(3)]; n = [normal(a, c[a]) for a in range(3)]; m = int(np.argmax([size[[i for i in range(3) if i != a]].prod() for a in range(3)]))
            face([p[0], p[1], p[2], p[2]], [n[0], n[1], n[2], n[2]], m, c[m], n[0] + n[1] + n[2])
    if not P: return Mesh(np.zeros((0, 4, 3)))
    P = B(np.array(P)); o = _out(P, np.array(R)); return Mesh(_take(P, o), _take(np.array(N, float), o), _take(np.array(UV), o), _take(np.array(LM), o), CH)


def rbox(r, z0, z1, **k):
    """box() from a plan rectangle [x0, y0, x1, y1]."""
    return box(r[0], r[1], z0, r[2], r[3], z1, **k)


# ------------------------------------------------------------------ outlines (lists of plan points)
def arc(cx, cy, r, a0, a1, seg=None):
    """Points on a circle. Degrees, 0 = east, 90 = south (as on the drawing)."""
    seg = seg or max(3, int(abs(a1 - a0) / 90 * max(5, min(14, r / 25)))); t = np.radians(np.linspace(a0, a1, seg + 1)); return [(cx + r * math.cos(i), cy + r * math.sin(i)) for i in t]
def circle(cx, cy, r, seg=48): return arc(cx, cy, r, 0, 360, seg)[:-1]
def rrect(x0, y0, x1, y1, r=50, seg=None):
    """Rectangle with round corners. r = one radius or four: [north-west, north-east, south-east, south-west]."""
    q = [r] * 4 if np.isscalar(r) else list(r); out = []
    for (cx, cy, a), k in zip(((x0, y0, 180), (x1, y0, 270), (x1, y1, 0), (x0, y1, 90)), q):
        sx = 1 if cx == x0 else -1; sy = 1 if cy == y0 else -1; out += arc(cx + sx * k, cy + sy * k, k, a, a + 90, seg) if k > .5 else [(cx, cy)]
    return out
def poly(x):
    """Anything (points, rectangle [x0,y0,x1,y1], shapely) -> shapely polygon."""
    if isinstance(x, (Polygon, MultiPolygon)): return x
    if len(x) == 4 and np.isscalar(x[0]): return sbox(*x)
    p = Polygon(x); return p if p.is_valid else p.buffer(0)
def polys(x):
    x = poly(x); return [g for g in (x.geoms if hasattr(x, "geoms") else [x]) if g.geom_type == "Polygon" and g.area > 1]
def _rings(p):
    p = _orient(p, 1.0); return [np.array(p.exterior.coords)[:-1]] + [np.array(i.coords)[:-1] for i in p.interiors]
def _clean(r, tol=.05):
    keep = np.linalg.norm(r - np.roll(r, 1, 0), axis=1) > tol; return r[keep]
def _inset(ring, d):
    """Move a ring by d mm to its left (rings are counter-clockwise in x, y: left = inside; holes run the other way, so left = into the material)."""
    a = ring - np.roll(ring, 1, 0); b = np.roll(ring, -1, 0) - ring; a /= np.linalg.norm(a, axis=1)[:, None]; b /= np.linalg.norm(b, axis=1)[:, None]
    na = np.stack([-a[:, 1], a[:, 0]], 1); nb = np.stack([-b[:, 1], b[:, 0]], 1); return ring + d * (na + nb) / np.maximum(1 + (na * nb).sum(1), .25)[:, None]
def _earcut_poly(rings):
    v = np.concatenate(rings); ends = np.cumsum([len(r) for r in rings]).astype(np.uint32); t = _earcut.triangulate_float64(v.astype(np.float64), ends).reshape(-1, 3).astype(int); return v, t
def _uv2(xy, grain, uv, off): q = xy * .001 if uv == "world" else xy * .001 + off; return q if grain != "y" else q[..., ::-1]


# ------------------------------------------------------------------ flat faces: floors, ceilings, table glass
def flat(shape, z, up=True, grain="x", uv="world", tile=None, origin=(0, 0), turn_tiles=False, tile_tint=0.0, tints=None, key="flat"):
    """One flat face in the shape of a polygon (holes allowed), at height z, seen from above (up) or below.
    tile = (w, d): cuts it into tiles laid out from origin. Every tile takes another piece of the texture and a slightly
    different brightness (tile_tint, e.g. 0.02), turn_tiles turns every second one by 90 degrees (carpet tiles).
    tints = list of brightness values picked at random per tile (e.g. two carpet greys)."""
    out = []; ch = 0
    for p in polys(shape):
        v, t = _earcut_poly(_rings(p)); T = v[t]; x0, y0 = v.min(0)
        if tile is None:
            Q = [T]; U = [_uv2(T, grain, uv, rng(key, round(x0), round(y0)).random(2) * 5)]; C = [np.ones(len(T))]
        else:
            Q, U, C = [], [], []; w, d = tile
            for a in T:
                i0, j0 = np.floor((a.min(0) - origin) / (w, d) + 1e-9).astype(int); i1, j1 = np.ceil((a.max(0) - origin) / (w, d) - 1e-9).astype(int)
                for i in range(i0, i1):
                    for j in range(j0, j1):
                        c = _clip(a, origin[0] + i * w, origin[1] + j * d, origin[0] + (i + 1) * w, origin[1] + (j + 1) * d)
                        if len(c) < 3: continue
                        g = rng(key, i, j); f = np.array([[c[0], c[k], c[k + 1]] for k in range(1, len(c) - 1)]); q = (f - (origin[0] + i * w, origin[1] + j * d)) * .001 + g.random(2) * 7
                        if turn_tiles and (i + j) % 2: q = q[..., ::-1]
                        elif grain == "y": q = q[..., ::-1]
                        m = 1 + tile_tint * (g.random() * 2 - 1)
                        if tints: m *= tints[int(g.integers(len(tints)))]
                        Q.append(f); U.append(q); C.append(np.full(len(f), m))
            if not Q: continue
        Q = np.concatenate(Q); U = np.concatenate(U); C = np.concatenate(C); keep = np.abs(np.cross(Q[:, 1] - Q[:, 0], Q[:, 2] - Q[:, 0])) > .01; Q, U, C = Q[keep], U[keep], C[keep]
        P = B(np.concatenate([Q, np.full((*Q.shape[:2], 1), z)], 2))[:, [0, 1, 2, 2]]; UV = U[:, [0, 1, 2, 2]]; LM = ((Q - (x0, y0)) * .001)[:, [0, 1, 2, 2]]
        ref = np.tile([0, 0, 1. if up else -1.], (len(P), 1)); o = _out(P, ref); out.append(Mesh(_take(P, o), np.repeat(ref[:, None], 4, 1), _take(UV, o), _take(LM, o), np.full(len(P), 0), C[:, None] * np.ones(3)))
    return join(out)


def _clip(a, x0, y0, x1, y1):
    pts = [tuple(p) for p in a]
    for k, lim, s in ((0, x0, 1), (0, x1, -1), (1, y0, 1), (1, y1, -1)):
        new = []
        for i, p in enumerate(pts):
            q = pts[(i + 1) % len(pts)]; ip, iq = s * (p[k] - lim) >= -1e-9, s * (q[k] - lim) >= -1e-9
            if ip: new.append(p)
            if ip != iq: t = (lim - p[k]) / (q[k] - p[k]); r = [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]; r[k] = lim; new.append(tuple(r))
        pts = new
        if len(pts) < 3: return []
    out = []
    for p in pts:
        if not out or abs(p[0] - out[-1][0]) + abs(p[1] - out[-1][1]) > 1e-6: out.append(p)
    if len(out) > 1 and abs(out[0][0] - out[-1][0]) + abs(out[0][1] - out[-1][1]) < 1e-6: out.pop()
    return [np.array(p) for p in out]


def wall(p0, p1, z0, z1, holes=(), uv="world", grain="x", key=None):
    """One upright face from plan point p0 to p1, seen from its RIGHT side when you walk from p0 to p1 on the drawing
    (walking east, the right side is south). holes = [(a, b, za, zb)]: a and b measured from p0 along the wall, in mm."""
    p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); d = (p1 - p0) / L
    xs = sorted({0, L, *[min(max(v, 0), L) for h in holes for v in h[:2]]}); zs = sorted({z0, z1, *[min(max(v, z0), z1) for h in holes for v in h[2:]]}); Q = []
    for a, b in zip(xs, xs[1:]):
        for c, e in zip(zs, zs[1:]):
            m, n = (a + b) / 2, (c + e) / 2
            if b - a < .01 or e - c < .01 or any(h[0] < m < h[1] and h[2] < n < h[3] for h in holes): continue
            Q.append([(a, c), (b, c), (b, e), (a, e)])
    if not Q: return Mesh(np.zeros((0, 4, 3)))
    Q = np.array(Q, float); xy = p0 + Q[..., :1] * d; P = B(np.concatenate([xy, Q[..., 1:]], 2)); ref = np.tile(np.array([-d[1], -d[0], 0.]), (len(P), 1))
    s = np.dot(p0, d) if uv == "world" else rng("wall", key, *p0.round()).random() * 5000; U = np.stack([(Q[..., 0] + s) * .001, Q[..., 1] * .001], 2); U = U if grain == "x" else U[..., ::-1]
    LM = (Q - (0, z0)) * .001; o = _out(P, ref); return Mesh(_take(P, o), np.repeat(ref[:, None], 4, 1), _take(U, o), _take(LM, o), np.zeros(len(P), int))


def picture(p0, p1, z0, z1):
    """An upright face for an image or a screen: p0 is the left edge for the person who looks at it. Texture runs from 0 to 1 over the whole face."""
    m = wall(p0, p1, z0, z1); q = B([[*p0, z0], [*p1, z0], [*p1, z1], [*p0, z1]]); d = q[1] - q[0]
    m = Mesh(q[None], LM=[[[0, 0], [np.linalg.norm(d), 0], [np.linalg.norm(d), (z1 - z0) * .001], [0, (z1 - z0) * .001]]], CH=[0], UV=[[[0, 0], [1, 0], [1, 1], [0, 1]]]); return m


# ------------------------------------------------------------------ extruded outlines
def prism(shape, z0, z1, bevel=2.0, skip="B", grain="x", uv="local", smooth=50, key=None, rows=1):
    """Pull an outline (with holes) up from z0 to z1. Top and bottom edges are broken by bevel; round the upright corners in the outline itself (rrect).
    skip: T, B or R (the rim). grain "x" or "y" on top; on the rim the grain runs around."""
    out = []; b = min(bevel, (z1 - z0) * .45); skip = skip.upper()
    for p in polys(shape):
        rings = [_clean(r) for r in _rings(p)]; lo = rings[0].min(0); off = rng("prism", key, *lo.round(), z0).random(2) * 5
        for top in (True, False):
            if ("T" if top else "B") in skip: continue
            ins = [_inset(r, b) if "R" not in skip else r for r in rings]; v, t = _earcut_poly(ins)
            if not len(t): continue
            z = z1 if top else z0; T = v[t]; P = B(np.concatenate([T, np.full((*T.shape[:2], 1), z)], 2))[:, [0, 1, 2, 2]]; ref = np.tile([0, 0, 1. if top else -1.], (len(P), 1)); o = _out(P, ref)
            out.append(Mesh(_take(P, o), None, _take(_uv2(T, grain, uv, off)[:, [0, 1, 2, 2]], o), _take(((T - lo) * .001)[:, [0, 1, 2, 2]], o), np.zeros(len(P), int)))
        if "R" in skip: continue
        for r in rings:
            r2 = _inset(r, b); n = len(r); j = (np.arange(n) + 1) % n; s = np.r_[0, np.cumsum(np.linalg.norm(r[j] - r, axis=1))]; zl = [z0] if "B" in skip else [z0 + b]; zh = z1 if "T" in skip else z1 - b
            zz = np.linspace(zl[0], zh, rows + 1); lev = [(r, z) for z in zz]
            if "B" not in skip: lev = [(r2, z0)] + lev
            if "T" not in skip: lev = lev + [(r2, z1)]
            hgt = np.r_[0, np.cumsum([max(1e-3, math.hypot(np.abs(b_[0] - a_[0]).max(), b_[1] - a_[1])) for a_, b_ in zip(lev, lev[1:])])]
            piece = 0; first = 0; cuts = []                                         # long rims get several charts
            while first < n:
                e = first + 1
                while e < n and s[e + 1] - s[first] < 6000: e += 1
                cuts.append((first, e)); first = e
            for c0, c1 in cuts:
                i = np.arange(c0, c1); q = []
                for k in range(len(lev) - 1):
                    (ra, za), (rb, zb) = lev[k], lev[k + 1]; z_ = lambda v: np.full((len(i), 1), v)
                    P = B(np.stack([np.c_[ra[i], z_(za)], np.c_[ra[j[i]], z_(za)], np.c_[rb[j[i]], z_(zb)], np.c_[rb[i], z_(zb)]], 1)); su0, su1 = s[i] * .001, s[i + 1] * .001
                    UV = np.stack([np.c_[su0, z_(hgt[k] * .001)], np.c_[su1, z_(hgt[k] * .001)], np.c_[su1, z_(hgt[k + 1] * .001)], np.c_[su0, z_(hgt[k + 1] * .001)]], 1); LM = UV.copy(); LM[..., 0] -= s[c0] * .001
                    d = r[j[i]] - r[i]; ref = np.c_[d[:, 1], d[:, 0], np.zeros(len(i))]; o = _out(P, ref); q.append(Mesh(_take(P, o), None, _take(UV + off, o), _take(LM, o), np.zeros(len(i), int)))
                out.append(join(q, False))
    return join(out).smooth(smooth)


# ------------------------------------------------------------------ surfaces from a grid of points
def grid(G, closed_u=False, closed_v=False, smooth=40, flip=False, solid=False, uv_turn=False, key=None):
    """Surface through points G[row][column] = plan mm. u runs along the columns, v along the rows. solid=True: a closed body, the faces are turned outwards automatically."""
    G = np.asarray(G, float)
    if closed_u: G = np.concatenate([G, G[:, :1]], 1)
    if closed_v: G = np.concatenate([G, G[:1]], 0)
    du = np.linalg.norm(np.diff(G, axis=1), axis=2).max(0); dv = np.linalg.norm(np.diff(G, axis=0), axis=2).max(1); u = np.r_[0, np.cumsum(du)] * .001; v = np.r_[0, np.cumsum(dv)] * .001
    U = np.stack(np.meshgrid(u, v), 2); p = B(G); f = lambda A: np.stack([A[:-1, :-1], A[:-1, 1:], A[1:, 1:], A[1:, :-1]], 2).reshape(-1, 4, A.shape[2]); P = f(p); UV = f(U); LM = UV.copy()
    off = rng("grid", key, *G[0, 0].round()).random(2) * 5; m = Mesh(P, None, (UV[..., ::-1] if uv_turn else UV) + off, LM, np.zeros(len(P), int))
    d01 = np.linalg.norm(P[:, 0] - P[:, 1], axis=1) < 1e-7                          # poles: make them real triangles
    if d01.any(): q = np.tile(np.arange(4), (len(P), 1)); q[d01] = [1, 2, 3, 3]; m = Mesh(_take(m.P, q), None, _take(m.UV, q), _take(m.LM, q), m.CH)
    keep = _flat(m.P)[1] > 1e-11
    for k in Mesh.__slots__: setattr(m, k, getattr(m, k)[keep])
    if solid and volume(m) < 0: m.flip()
    if flip: m.flip()
    return m.smooth(smooth) if smooth else Mesh(m.P, None, m.UV, m.LM, m.CH, m.T)


def volume(m):
    a, b, c, d = (m.P[:, k] for k in range(4)); return float((np.einsum("ij,ij->i", a, np.cross(b, c)) + np.einsum("ij,ij->i", a, np.cross(c, d))).sum() / 6)


def sides(r, seg=0):
    """Number of sides of a round thing: at most .1 mm between the sides and the true circle, never fewer than asked for."""
    return max(seg, min(72, 4 * math.ceil(math.pi / math.sqrt(2 * .1 / max(1., r)) / 4)))


def lathe(cx, cy, profile, seg=40, smooth=40, key=None):
    """Turn a profile [(radius, height), ...] about the upright axis at (cx, cy). Give the points from bottom to top along the outside, then down the inside if it is a vessel."""
    seg = sides(max(r for r, _ in profile), seg)
    t = np.linspace(0, 2 * math.pi, seg, endpoint=False); pr = np.array(profile, float); G = np.stack([cx + pr[:, :1] * np.cos(t), cy + pr[:, :1] * np.sin(t), np.repeat(pr[:, 1:], seg, 1)], 2)
    closed = pr[0, 0] < .01 and pr[-1, 0] < .01; m = grid(G, closed_u=True, smooth=0, solid=closed, key=key or (cx, cy))
    if not closed: m.flip()                                                           # open shell: going up it faces away from the axis, going down towards it, going outwards it faces down, going inwards up
    return m.smooth(smooth)


def cyl(cx, cy, r, z0, z1, bevel=2.0, seg=40, skip="B", key=None):
    """Upright round bar, disc or post. skip T or B for ends nobody sees."""
    seg = sides(r, seg); b = min(bevel, (z1 - z0) * .45, r * .45); skip = skip.upper(); pr = ([] if "B" in skip else [(r - b, z0)]) + [(r, z0 if "B" in skip else z0 + b), (r, z1 if "T" in skip else z1 - b)] + ([] if "T" in skip else [(r - b, z1)])
    out = [lathe(cx, cy, pr, seg, 0, key)]
    for top, c in ((True, "T"), (False, "B")):
        if c not in skip: out.append(flat(circle(cx, cy, r - b, seg), z1 if top else z0, up=top, uv="local", key=("cyl", key)))
    return join(out).smooth(60)


def tube(path, r, seg=10, caps=True, closed=False, key=None):
    """Round bar along 3D points [(x, y, z), ...]. Use bend() first to round the corners."""
    p = np.array(path, float); n = len(p); d = np.roll(p, -1, 0) - np.roll(p, 1, 0) if closed else np.gradient(p, axis=0); d /= np.maximum(np.linalg.norm(d, axis=1), 1e-9)[:, None]
    a = np.array([0, 0, 1.]) if abs(d[0, 2]) < .9 else np.array([1., 0, 0]); u = np.cross(d[0], a); u /= np.linalg.norm(u); t = np.linspace(0, 2 * math.pi, seg, endpoint=False); G = []
    for i in range(n):
        u = u - d[i] * np.dot(u, d[i]); u /= np.linalg.norm(u); v = np.cross(d[i], u); G.append(p[i] + r * (np.cos(t)[:, None] * u + np.sin(t)[:, None] * v))
    G = np.array(G)
    C = np.concatenate([np.repeat(p[:1, None], seg, 1), G, np.repeat(p[-1:, None], seg, 1)], 0)
    if caps or closed: return grid(G if closed else C, closed_u=True, closed_v=closed, solid=True, smooth=60, uv_turn=True, key=key)
    m = grid(G, closed_u=True, solid=False, smooth=60, uv_turn=True, key=key)             # open ends: the closed bar tells which side is outside
    if volume(grid(C, closed_u=True, solid=False)) < 0: m.flip()
    return m


def bend(path, r, seg=5):
    """Round the corners of a 2D or 3D line with radius r."""
    p = [np.array(q, float) for q in path]; out = [p[0]]
    for a, b, c in zip(p, p[1:], p[2:]):
        u = a - b; v = c - b; lu, lv = np.linalg.norm(u), np.linalg.norm(v); u /= lu; v /= lv; half = math.acos(np.clip(np.dot(u, v), -1, 1)) / 2
        if half > math.pi / 2 - .02: out.append(b); continue
        t = min(r / math.tan(half), lu * .49, lv * .49); q = t * math.tan(half); m = (u + v) / np.linalg.norm(u + v); ctr = b + m * q / math.sin(half); s, e = b + u * t - ctr, b + v * t - ctr
        ang = math.acos(np.clip(np.dot(s, e) / q / q, -1, 1)); out += [ctr + (math.sin((1 - k / seg) * ang) * s + math.sin(k / seg * ang) * e) / math.sin(ang) for k in range(seg + 1)]
    return [tuple(q) for q in out + [p[-1]]]


def sweep(path, profile, closed=False, z=0, smooth=30, caps=True, key=None):
    """Pull a profile along a flat line on the plan (skirting, frames, light lines, trims). path = [(x, y), ...].
    profile = [(d, h), ...]: d = mm to the RIGHT of the walking direction, h = height above z. Corners are mitred.
    Order the profile so that the visible side is on your right when you follow the points (try flip() if it is inside out)."""
    p = _clean(np.array(path, float)) if closed else np.array(path, float); n = len(p); a = p - np.roll(p, 1, 0); b = np.roll(p, -1, 0) - p
    if not closed: a[0] = b[0]; b[-1] = a[-1]
    a /= np.linalg.norm(a, axis=1)[:, None]; b /= np.linalg.norm(b, axis=1)[:, None]; na = np.stack([-a[:, 1], a[:, 0]], 1); nb = np.stack([-b[:, 1], b[:, 0]], 1); m = (na + nb) / np.maximum(1 + (na * nb).sum(1), .2)[:, None]
    pr = np.array(profile, float); G = np.stack([np.c_[p + m * d, np.full(n, z + h)] for d, h in pr], 0); shut = np.allclose(pr[0], pr[-1]); q = grid(G, closed_u=closed, smooth=smooth, key=key, solid=False)
    if shut and volume(q) < 0: q.flip()
    if not shut:                                                                      # open profile: look away from the wall side (d = 0), else up
        nrm, ar = _flat(q.P); i = (np.arange(len(q.P)) % (n if closed else n - 1)) if len(q.P) == (len(pr) - 1) * (n if closed else n - 1) else None
        if i is not None:
            side = np.c_[nb[i][:, 0], -nb[i][:, 1], np.zeros(len(i))]; val = ((nrm * side).sum(1) * ar).sum() * (1 if pr[:, 0].mean() >= 0 else -1) + .001 * (nrm[:, 2] * ar).sum()
            if val < 0: q.flip()
    if shut and caps and not closed:
        for e, s in ((0, -1), (-1, 1)):
            d = b[0] if e == 0 else a[-1]; v, t = _earcut_poly([pr[:-1]]); k = np.array([[*(p[e] + (na if e else nb)[e] * c[0]), z + c[1]] for c in v]); T = B(k[t])[:, [0, 1, 2, 2]]
            ref = np.tile(np.array([d[0], -d[1], 0]) * s, (len(T), 1)); o = _out(T, ref); U = (v[t] * .001)[:, [0, 1, 2, 2]]; q = join([q, Mesh(_take(T, o), None, _take(U, o), _take(U, o), np.zeros(len(T), int))])
    return q


def fluted(path, z0, z1, pitch=30, depth=11, seg=6, kind="round", dice=220, key=None, closed=False):
    """Ribbed panel along a line on the plan; the ribs stand to the RIGHT of the walking direction. Rows of points every dice mm, for light per corner.
    kind "round": half-round ribs. "slat": flat slats with a groove. The base line itself is the back of the ribs. Follows round corners (use rrect or arc points)."""
    p = np.array(path, float)
    if closed: p = np.concatenate([p, p[:1]])
    sl = np.linalg.norm(np.diff(p, axis=0), axis=1); s = np.r_[0, np.cumsum(sl)]; L = s[-1]; n = max(1, round(L / pitch)); w = L / n
    sh = [(t, depth * math.sin(math.pi * t) ** .8) for t in np.linspace(0, 1, seg + 1)] if kind == "round" else [(0, 0), (.14, 0), (.15, depth - 1.5), (.18, depth), (.82, depth), (.85, depth - 1.5), (.86, 0), (1, 0)]
    at, off = [], []
    for i in range(n):
        for t, d in sh[:-1] if i < n - 1 or closed else sh: at.append((i + t) * w); off.append(d)
    at = np.array(at); off = np.array(off); k = np.clip(np.searchsorted(s, at, "right") - 1, 0, len(sl) - 1); f = ((at - s[k]) / sl[k])[:, None]; q = p[k] * (1 - f) + p[k + 1] * f; d = (p[k + 1] - p[k]) / sl[k][:, None]; nr = np.stack([-d[:, 1], d[:, 0]], 1)
    q = q + nr * off[:, None]; rows = max(1, math.ceil((z1 - z0) / dice)); G = np.stack([np.c_[q, np.full(len(q), z)] for z in np.linspace(z0, z1, rows + 1)], 0); m = grid(G, closed_u=closed, smooth=0, uv_turn=True, key=key)
    fn, ar = _flat(m.P); c = m.P.mean(1); ref = np.array([[nr[:, 0].mean(), -nr[:, 1].mean(), 0]]) if not closed else np.c_[c[:, :2] - c[:, :2].mean(0), np.zeros(len(c))]
    if (np.einsum("ij,ij->i", fn, np.broadcast_to(ref, fn.shape)) * ar).sum() < 0: m.flip()
    return m.smooth(50)


# ------------------------------------------------------------------ soft things
def cushion(x0, y0, z0, x1, y1, z1, r=45, puff=12, n=7, skip="", key=None):
    """Upholstered block: round edges (r) and slightly swollen faces (puff). skip faces nobody sees, letters as in box()."""
    lo = np.array([min(x0, x1), min(y0, y1), min(z0, z1)], float); hi = np.array([max(x0, x1), max(y0, y1), max(z0, z1)], float); c = (lo + hi) / 2; h = (hi - lo) / 2; r = min(r, h.min() * .98); out = []; FACE = ("W", "E", "N", "S", "B", "T")
    for a in range(3):
        u, v = [i for i in range(3) if i != a]
        def ticks(k):
            e = np.array([0, .12, .3, .5, .7, .88, 1.]) if n >= 7 else np.linspace(0, 1, 4); inner = np.linspace(-(h[k] - r), h[k] - r, max(2, min(n, int(h[k] * 2 / 90) + 2))); lead = -h[k] + r * (1 - np.cos(e * math.pi / 2) if False else e); return np.unique(np.r_[lead, inner, -lead].round(4))
        tu, tv = ticks(u), ticks(v)
        for k in (0, 1):
            if FACE[a * 2 + k] in skip.upper(): continue
            U, V = np.meshgrid(tu, tv); q = np.zeros((*U.shape, 3)); q[..., u] = U; q[..., v] = V; q[..., a] = h[a] * (1 if k else -1); core = np.clip(q, -(h - r), h - r); d = q - core; ln = np.linalg.norm(d, axis=2, keepdims=True); p = core + d / np.maximum(ln, 1e-9) * r
            sw = np.zeros((*U.shape, 3)); sw[..., a] = (1 if k else -1) * puff * (1 - (U / h[u]) ** 2) * (1 - (V / h[v]) ** 2); G = c + p + sw; m = grid(G, smooth=0, key=(key, a, k)); ref = np.zeros((len(m.P), 3)); ref[:, a] = (1 if k else -1) * (-1 if a == 1 else 1)
            if (np.einsum("ij,ij->i", _flat(m.P)[0], ref)).sum() < 0: m.flip()
            out.append(m)
    return join(out).smooth(80)


# ------------------------------------------------------------------ letters
_fonts = {}
def letters(text, height, font="assets/fonts/letters.ttf", spacing=0.0):
    """Outlines of a line of plain letters, cap height in mm, baseline at 0, starting at x = 0. Returns [(shapely polygon in x, up)], width."""
    from fontTools.ttLib import TTFont
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    if font not in _fonts: f = TTFont(font); _fonts[font] = (f, f.getGlyphSet(), f.getBestCmap(), f["OS/2"].sCapHeight or f["head"].unitsPerEm * .7)
    f, gs, cm, cap = _fonts[font]; k = height / cap; x = 0.0; out = []
    for ch in text:
        g = gs[cm[ord(ch)]]; pen = DecomposingRecordingPen(gs); g.draw(pen); rings = []; cur = []
        for op, a in pen.value:
            if op == "moveTo": cur = [a[0]]
            elif op == "lineTo": cur.append(a[0])
            elif op in ("qCurveTo", "curveTo"):
                pts = [cur[-1], *a]
                if op == "qCurveTo":
                    on = [pts[0]]; ctrl = pts[1:-1]; end = pts[-1]; segs = []
                    for i, c in enumerate(ctrl): e = end if i == len(ctrl) - 1 else ((c[0] + ctrl[i + 1][0]) / 2, (c[1] + ctrl[i + 1][1]) / 2); segs.append((on[-1], c, e)); on.append(e)
                    for s, c, e in segs: cur += [((1 - t) ** 2 * s[0] + 2 * t * (1 - t) * c[0] + t * t * e[0], (1 - t) ** 2 * s[1] + 2 * t * (1 - t) * c[1] + t * t * e[1]) for t in np.linspace(0, 1, 9)[1:]]
                else:
                    s, c, d, e = pts; cur += [tuple((1 - t) ** 3 * s[i] + 3 * t * (1 - t) ** 2 * c[i] + 3 * t * t * (1 - t) * d[i] + t ** 3 * e[i] for i in (0, 1)) for t in np.linspace(0, 1, 13)[1:]]
            elif op in ("closePath", "endPath"): rings.append(cur)
        shape = None
        for r in sorted((Polygon(r) for r in rings if len(r) > 2), key=lambda q: -q.area): r = r.buffer(0); shape = r if shape is None else shape.symmetric_difference(r)
        if shape is not None:
            from shapely.affinity import affine_transform
            out.append(affine_transform(shape, [k, 0, 0, k, x, 0]))
        x += (g.width + spacing * cap) * k
    return out, x - spacing * height


def upright(shape, p0, p1, z, depth, bevel=1.0, skip="B", back=0.0):
    """Stand a flat outline (x along the wall, y up, mm) on a wall: p0 is the left end for the person who looks at it. It sticks out by depth, starting back mm in front of the wall line."""
    m = prism(shape, 0, depth, bevel=bevel, skip=skip, uv="local", key="upright"); p = m.P * [1000, -1000, 1000]; n = m.N * [1, -1, 1]     # back to plan axes: x, y(up on the wall), z(out of the wall)
    p0, p1 = np.array(p0, float), np.array(p1, float); d = (p1 - p0) / np.linalg.norm(p1 - p0); o = np.array([-d[1], d[0]])                 # out of the wall = right of p0 > p1
    put = lambda q, w: np.concatenate([(p0 if w else 0) + q[..., :1] * d + (q[..., 2:] + (back if w else 0)) * o, q[..., 1:2] + (z if w else 0)], 2)
    m.P = put(p, 1) * [.001, -.001, .001]; m.N = put(n, 0) * [1, -1, 1]; bad = (np.einsum("ij,ij->i", _flat(m.P)[0], m.N.mean(1)) < 0).mean() > .5
    return m.flip(False) if bad else m


# ------------------------------------------------------------------ parts, lamps, saving
class Part:
    """One object in Blender. It may have several materials.
    id       plan_id of the drawn item (only for the drawn item itself at its drawn size, never for extras)
    coll     SHELL GLASS DOORS CEILING FURNITURE PLANTS DETAIL
    move     how it opens: hinge(...) or slide(...). Model it SHUT.
    stand_in True for furniture that stands in for a product whose file is missing
    step     largest face with light per corner, mm (250; larger only for outside walls in even light)"""
    step = 250
    def __init__(s, name, id=None, coll="DETAIL", move=None, stand_in=False, note=""):
        s.name, s.id, s.coll, s.move, s.stand_in, s.note, s.items = name, id, coll, move, stand_in, note, []
    def add(s, mat, *meshes, light="auto"):
        """light: "lm" lightmap for large quiet faces, "vx" light per corner for small, round or ribbed things, "auto" decides, "none" for glowing things and glass."""
        m = join(meshes)
        if len(m): s.items.append((mat, m, light))
        return s
    def each(s, f):
        for i, (a, m, l) in enumerate(s.items): s.items[i] = (a, f(m) or m, l)
        return s
    def at(s, x, y, facing="S", z=0):
        """Put a thing that was modelled around (0, 0), looking south, at plan point (x, y), looking to facing."""
        return s.each(lambda m: m.turn(facing).move(x, y, z))


def hinge(x, y, side, swing, open=1.0, angle=90, click=True, name=None):
    """A door leaf on an upright hinge at plan point (x, y). side: where the leaf lies from the hinge when shut (N S E W); swing: where it swings to. open: position at rest, 0 shut to 1 open."""
    D = {"N": (0, 1), "S": (0, -1), "E": (1, 0), "W": (-1, 0)}; a, b = D[side], D[swing]; ang = math.degrees(math.atan2(a[0] * b[1] - a[1] * b[0], a[0] * b[0] + a[1] * b[1])) * angle / 90
    return dict(type="hinge", at=[x, y, 0], axis=[0, 0, 1], deg=ang, rest=open, click=click, name=name)
def flap(at, axis, deg, name=None): return dict(type="hinge", at=list(at), axis=list(axis), deg=deg, rest=0.0, click=True, name=name)
def slide(dx=0, dy=0, dz=0, open=0.0, click=True, name=None, pair=None): return dict(type="slide", by=[dx, dy, dz], rest=open, click=click, name=name, pair=pair)


class Lamp:
    """A light source for Cycles. The glowing face you see is a separate Part with a glow_ material.
    kind: "area" (size = (along, across) mm), "spot" (cone = degrees), "point", "ies" (file name in assets/ies).
    at in plan mm; aim = direction in plan axes, (0, 0, -1) is straight down; along = direction of the long side of an area lamp on the plan."""
    def __init__(s, name, kind, at, lumen, kelvin=3500, aim=(0, 0, -1), size=(100, 100), along=(1, 0, 0), cone=60, blend=.6, ies=None, radius=20, spread=None):
        s.d = dict(name=name, kind=kind, at=[float(v) for v in at], lumen=float(lumen), kelvin=kelvin, aim=[float(v) for v in aim], size=[float(v) for v in size], along=[float(v) for v in along], cone=cone, blend=blend, ies=ies, radius=radius, spread=spread)


def light_class(m, want):
    if want != "auto": return want
    if not len(m) or (m.CH < 0).all(): return "vx"
    A = _flat(m.P)[1]; best = 0
    for c in np.unique(m.CH[m.CH >= 0]):
        q = m.CH == c; e = m.LM[q].reshape(-1, 2); s = np.ptp(e, axis=0); best = max(best, A[q].sum() if s.min() >= .14 else 0)
    return "lm" if best >= .06 else "vx"


def save(things, path):
    """Write parts and lamps to path.npz and path.json."""
    parts = [t for t in things if isinstance(t, Part)]; idx = []; arr = {k: [] for k in Mesh.__slots__}; at = 0
    for p in parts:
        its = []
        for mat, m, want in p.items:
            l = light_class(m, want)
            if l == "vx": m = m.dice(p.step)
            for k in Mesh.__slots__: arr[k].append(getattr(m, k).astype(np.int32 if k == "CH" else np.float32))
            its.append(dict(mat=mat, a=at, n=len(m), light=l)); at += len(m)
        idx.append(dict(name=p.name, id=p.id, coll=p.coll, move=p.move, stand_in=p.stand_in, note=p.note, items=its))
    empty = {"P": (0, 4, 3), "N": (0, 4, 3), "UV": (0, 4, 2), "LM": (0, 4, 2), "CH": (0,), "T": (0, 3)}
    tmp = f"{path}.{os.getpid()}.tmp"                                                          # written beside and renamed, so that others never read half a file
    with open(tmp, "wb") as f: np.savez(f, **{k: np.concatenate(v) if v else np.zeros(empty[k]) for k, v in arr.items()})
    os.replace(tmp, path + ".npz")
    with open(tmp, "w") as f: json.dump(dict(parts=idx, lamps=[t.d for t in things if isinstance(t, Lamp)]), f)
    os.replace(tmp, path + ".json")
    return dict(parts=len(parts), lamps=sum(isinstance(t, Lamp) for t in things), faces=at, tris=sum(m.tris for p in parts for _, m, _ in p.items))
