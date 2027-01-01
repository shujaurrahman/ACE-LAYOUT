"""Takes the grain out of light that was measured at single points (build/bake/vx_*.npz). Used by tools/export_web.py; numpy and scipy only.
Each point becomes a weighted mean of its neighbours on the same surface. Neighbours count less with distance, with another direction of the surface, off its plane,
and when their light differs by more than grain can explain, so that real shadow edges stay."""
import numpy as np
from scipy.spatial import cKDTree

GREY = np.array([.2126, .7152, .0722], np.float32)
SIDE = .06                                                 # metres a neighbour counts as farther away when it looks the other way: the back of a thin sheet must not take part


def neighbours(P, N, body=None, k=28, reach=.30, near=.16):
    """-> numbers (n,k), weights (n,k) and places on the surface (n,k,2) from the shape alone. body (n) = number of the thing and material: only points of the same one are neighbours."""
    k = min(k, len(P)); Q = np.concatenate([P, N * SIDE, np.zeros((len(P), 1)) if body is None else np.asarray(body, float)[:, None]], 1); d, ix = cKDTree(Q).query(Q, k=k, distance_upper_bound=reach, workers=-1); d = d.reshape(len(P), k); ix = ix.reshape(len(P), k); gone = ix >= len(P); ix = np.where(gone, np.arange(len(P))[:, None], ix).astype(np.int32)
    d = np.linalg.norm(P[ix] - P[:, None], axis=2); d[gone] = 0
    off = np.abs(np.einsum("nkd,nd->nk", P[ix] - P[:, None], N)); same = np.clip(np.einsum("nkd,nd->nk", N[ix], N), 0, 1)
    good = np.sort(np.where(gone | (same < .7) | (off > .25 * d + .002), np.inf, d), axis=1); far = np.minimum(np.isfinite(good).sum(1) - 1, 8); s = np.clip(good[np.arange(len(P)), np.maximum(far, 0)][:, None], .004, near)   # width of the mean = distance to the eighth point of the same side
    w = np.exp(-.5 * (d / s) ** 2) * same ** 12 * np.exp(-.5 * (off / (.15 * s + .0015)) ** 2); w[gone] = 0; w[:, 0] = 1
    a = np.where(np.abs(N[:, 2:]) < .9, [[0., 0, 1]], [[1., 0, 0]]); e1 = np.cross(a, N); e1 /= np.maximum(np.linalg.norm(e1, axis=1, keepdims=True), 1e-9); e2 = np.cross(N, e1); R = P[ix] - P[:, None]
    X = np.stack([np.einsum("nkd,nd->nk", R, e1) / s, np.einsum("nkd,nd->nk", R, e2) / s], 2); return ix, w.astype(np.float32), X.astype(np.float32)


def smooth(net, L, rounds=3, grain=(.55, .3, .2), step=150000):
    """L (n,3) light of the points -> the same without grain. Around each point a slanted plane is laid through the light of its neighbours, so that a soft falloff (under a cassette, towards a corner) stays a falloff;
    neighbours that do not fit the plane by more than grain can explain lose their say."""
    ix, w, X = net; L = L.astype(np.float32)
    def plane(g, X, V): # V (n,k,c) -> value at the point and the two slopes
        O = np.concatenate([np.ones(X.shape[:2] + (1,), np.float32), X], 2); GO = O * g[..., None]; A = np.einsum("nki,nkj->nij", GO, O) + np.diag([1e-5, .35, .35]).astype(np.float32); return np.linalg.solve(A, np.einsum("nki,nkc->nic", GO, V)), O
    for r in range(rounds):
        l = L @ GREY; out = np.empty_like(L)
        for a in range(0, len(L), step):
            q = slice(a, a + step); J = ix[q]; W = w[q]; n = l[J]; c, O = plane(W, X[q], n[..., None]); fit = np.einsum("nki,ni->nk", O, c[..., 0]); mean = (n * W).sum(1) / W.sum(1); g = W * np.exp(-.5 * ((n - fit) / (grain[r] * np.maximum(np.abs(c[:, 0, 0]), .3 * mean)[:, None] + 1e-4)) ** 2); g[:, 0] += 1e-6
            V = L[J]; c, _ = plane(g, X[q], V); on = (g > .04 * g.max(1, keepdims=True))[..., None]; out[q] = np.clip(c[:, 0], np.where(on, V, np.inf).min(1), np.where(on, V, -np.inf).max(1))
        L = out
    return L


def fill(net, L, hidden, rounds=6):
    """Points that sit inside another body measured black. They take the light of the free points around them, else the black shows as a blot up to the next free corner."""
    ix, w = net[:2]; L = L.astype(np.float32).copy(); hidden = np.asarray(hidden).copy()
    for _ in range(rounds):
        k = np.flatnonzero(hidden)
        if not len(k): break
        g = w[k] * ~hidden[ix[k]]; s = g.sum(1); ok = s > 1e-5; L[k[ok]] = np.einsum("nk,nkc->nc", g[ok], L[ix[k[ok]]]) / s[ok, None]; hidden[k[ok]] = False
    return L


def rough(net, L):
    """how uneven neighbours are: median of |difference to the mean of the neighbours| / mean"""
    ix, w = net[:2]; l = L @ GREY; m = (l[ix] * w).sum(1) / w.sum(1); on = m > .02; return float(np.median(np.abs(l - m)[on] / m[on])) if on.any() else 0.
