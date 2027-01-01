"""Where light is measured for everything that has light per corner (chairs, props, ribs, doors). Used by tools/bake.py and tools/export_web.py; numpy only."""
import math
import numpy as np


def weld(P, N, pull=.08, cap=.015, off=.001):
    """P, N (n,4,3), metres, a triangle repeats its last corner. Corners at the same place with the same normal share one point.
    The point is drawn a little into its faces (so that it does not sit in an edge) and lies off the surface.
    -> points (m,3), normals (m,3), index (n,4)"""
    P = np.asarray(P, np.float64); N = np.asarray(N, np.float64); n = len(P)
    if not n: return np.zeros((0, 3)), np.zeros((0, 3)), np.zeros((0, 4), np.int32)
    tri = np.abs(P[:, 3] - P[:, 2]).max(1) < 1e-7; w = np.ones((n, 4)); w[tri, 3] = 0; mid = (P * w[..., None]).sum(1) / w.sum(1)[:, None]; d = mid[:, None] - P; l = np.linalg.norm(d, axis=2)
    d = d * np.minimum(pull, cap / np.maximum(l, 1e-6))[..., None]
    k = np.concatenate([np.round(P / 1e-4), np.round(N * 24)], 2).reshape(-1, 6).astype(np.int64); m = np.array([1, 2654435761, 40503 * 2654435769, 97 * 1000003, 193 * 15485863, 389 * 32452843], np.int64)
    with np.errstate(over="ignore"): h = (k * m).sum(1); h ^= h >> 29; h = h * np.int64(6364136223846793005) ^ (h >> 31)
    _, inv = np.unique(h, return_inverse=True); c = inv.max() + 1; W = w.reshape(-1); s = lambda v: np.stack([np.bincount(inv, v.reshape(-1, 3)[:, i] * W, c) for i in range(3)], 1); t = np.maximum(np.bincount(inv, W, c), 1e-9)[:, None]
    q = s(P + d) / t; nn = s(N) / t; nn /= np.maximum(np.linalg.norm(nn, axis=1, keepdims=True), 1e-9); return q + nn * off, nn, inv.reshape(n, 4).astype(np.int32)


def as_quads(T): return np.concatenate([T, T[:, 2:]], 1)


def turn_z(a): c, s = math.cos(a), math.sin(a); return np.array([[c, -s, 0], [s, c, 0], [0, 0, 1.]])


def rodrigues(axis, a):
    x, y, z = np.asarray(axis, float) / np.linalg.norm(axis); K = np.array([[0, -z, y], [z, 0, -x], [-y, x, 0]]); return np.eye(3) + math.sin(a) * K + (1 - math.cos(a)) * K @ K


def move(mv, t):
    """Rotation and shift of a moving part at t (0 shut, 1 open), Blender metres: p' = R p + v for a part given in its shut place."""
    b = lambda p: np.array([p[0], -p[1], p[2]]) / 1000
    if mv["type"] == "slide": return np.eye(3), b(mv["by"]) * t
    R = rodrigues(mv["axis"], math.radians(mv["deg"]) * t); o = b(mv["at"]); return R, o - R @ o


def groups(S, J, C):
    """All light points. S = soup arrays, J = soup.json, C = chairs.npz.
    static: every still face with light class 2.  movers: the same for each moving part (points in the shut place).  models: points of each seat model around its own origin."""
    vx = np.flatnonzero((S["light"] == 2) & (S["mover"] < 0)); p, n, ix = weld(S["P"][vx], S["N"][vx]); out = dict(static=dict(faces=vx, P=p, N=n, index=ix), movers=[], models={})
    for m in range(len(J["movers"])): f = np.flatnonzero((S["light"] == 2) & (S["mover"] == m)); p, n, ix = weld(S["P"][f], S["N"][f]); out["movers"].append(dict(faces=f, P=p, N=n, index=ix))
    for m in J["seat_mats"]: p, n, ix = weld(as_quads(C[m + "_P"]), as_quads(C[m + "_N"]), pull=.12); out["models"][m] = dict(P=p, N=n, index=ix[:, :3])
    return out
