"""Lighter copies of meshes (meshoptimizer, MIT, comes with three.js): keeps one Node process open, see tools/simplify.mjs."""
import os, shutil, subprocess
import numpy as np
HERE = os.path.dirname(os.path.abspath(__file__))


class Lod:
    def __init__(s): s.p = subprocess.Popen([shutil.which("node", path="/opt/homebrew/bin:" + os.environ.get("PATH", "")), os.path.join(HERE, "simplify.mjs")], stdin=subprocess.PIPE, stdout=subprocess.PIPE)
    def _read(s, n):
        b = s.p.stdout.read(n); assert len(b) == n, "the simplifier stopped"; return b
    def __call__(s, P, A, weight, index, body, error, prune):
        """P (v,3) metres, A (v,k) attributes, weight (k): metres one unit of it is worth, index (t,3), body (t): triangles of different bodies never meet, error and prune per level -> list of (t,3)"""
        index = np.asarray(index).reshape(-1, 3); o = np.argsort(body, kind="stable"); index = index[o]; b = np.asarray(body)[o]; first = np.concatenate([[0], np.flatnonzero(np.diff(b)) + 1, [len(b)]]) * 3 if len(b) else np.array([0])
        head = np.array([len(P), index.size, len(weight), len(first) - 1, len(error)], "<u4"); w = s.p.stdin
        for a, t in ((head, "<u4"), (weight, "<f4"), (error, "<f4"), (prune, "<u4"), (first, "<u4"), (P, "<f4"), (A, "<f4"), (index, "<u4")): w.write(np.ascontiguousarray(a, t).tobytes())
        w.flush(); n = np.frombuffer(s._read(4 * len(error)), "<u4"); return [np.frombuffer(s._read(4 * int(k)), "<u4").astype(np.int64).reshape(-1, 3) for k in n]
    def close(s): s.p.stdin.close(); s.p.wait()


def sharpen(P, N, body, t):
    """Bevels narrower than t metres go, the faces beside them grow to the sharp edge. P (n,4,3), N (n,4,3) per corner, body (n) -> new P; faces that vanish get all corners in one place or on one line.
    Corners joined by short edges become one point: the one that lies best on all larger faces around it. Groups wider than 2 t (thin rods, small round things) stay as they are."""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    n = len(P); q = np.round(P.reshape(-1, 3) / 5e-5).astype(np.int64); key = np.concatenate([q, np.repeat(body, 4)[:, None]], 1); _, first, v = np.unique(key, axis=0, return_index=True, return_inverse=True); v = v.ravel(); m = len(first); X = P.reshape(-1, 3)[first]; c = v.reshape(-1, 4)
    a, b = c[:, [0, 1, 2, 3]].ravel(), c[:, [1, 2, 3, 0]].ravel(); short = (a != b) & (np.linalg.norm(X[a] - X[b], axis=1) < t); _, g = connected_components(coo_matrix((np.ones(short.sum()), (a[short], b[short])), (m, m)), directed=False); k = g.max() + 1
    lo = np.full((k, 3), np.inf); hi = -lo; np.minimum.at(lo, g, X); np.maximum.at(hi, g, X); ok = (np.linalg.norm(hi - lo, axis=1) < 2 * t) & (np.bincount(g, minlength=k) > 1); mid = (lo + hi) / 2
    # faces that stay: no two neighbouring corners in the same group (a triangle repeats its last corner)
    G = g[c]; same = ok[G] & (G == np.roll(G, -1, 1)) & (c != np.roll(c, -1, 1)); stay = ~same.any(1); u = P[:, 1] - P[:, 0]; w = P[:, 2] - P[:, 0]; x = P[:, 3] - P[:, 0]; fn = np.cross(u, w) + np.cross(w, x); ar = np.linalg.norm(fn, axis=1); stay &= ar > 1e-12; fn = fn / np.maximum(ar, 1e-15)[:, None]
    f = np.repeat(np.flatnonzero(stay), 4); h = G[stay].ravel(); s = ok[h]; f, h = f[s], h[s]; co = c[stay].ravel()[s]; d = ((X[co] - mid[h]) * fn[f]).sum(1); wt = np.minimum(ar[f], 1e-4)
    A = np.zeros((k, 3, 3)); B = np.zeros((k, 3)); np.add.at(A, h, wt[:, None, None] * fn[f][:, :, None] * fn[f][:, None]); np.add.at(B, h, (wt * d)[:, None] * fn[f]); tr = np.trace(A, axis1=1, axis2=2); A += (np.maximum(tr, 1e-12) * 1e-3)[:, None, None] * np.eye(3); move = np.linalg.solve(A, B[..., None])[..., 0]; ln = np.linalg.norm(move, axis=1); move[ln > 2 * t] = 0
    Y = X.copy(); z = ok[g]; Y[z] = (mid + move)[g[z]]; return Y[v].reshape(-1, 4, 3)


# ---- shapes that keep their light: the simplifier only knows an average error, so each body is looked at again and gets more corners where its light would change ----
TURN, FAR, LADDER = .3, 50., (.2, .5, 1., 2., 4.)                         # a turned face counts as further away; bodies never mix; metres one unit of sqrt(light) is worth, tried one after the other


def probes(P, H, body, most=20000):
    """Points on the original faces, five each. P (n,4,3), H (n,4,k) light, body (n) -> points, face directions, bodies, area of the face"""
    fn = np.cross(P[:, 2] - P[:, 0], P[:, 3] - P[:, 1]); ar = np.linalg.norm(fn, axis=1); ok = np.flatnonzero(ar > 1e-8); ok = np.random.default_rng(1).choice(ok, min(most, len(ok)), replace=False, p=ar[ok] / ar[ok].sum()) if len(ok) else ok
    w = np.array([[1, 1, 1, 1], [3, 1, .3, 1], [1, 3, 1, .3], [.3, 1, 3, 1], [1, .3, 1, 3]], float); w /= w.sum(1)[:, None]; five = lambda a: np.repeat(a[ok], 5, 0)
    return np.einsum("kc,qcd->qkd", w, P[ok]).reshape(-1, 3), five(fn / np.maximum(ar, 1e-15)[:, None]), five(body), ar[ok] / 2


def seen(at, X, H, body, per=.15):
    """Light of a shape at the points: X (t,3,3) corners, H (t,3,k) light, body (t) -> (p,k), nan where the shape has nothing there"""
    from scipy.spatial import cKDTree
    P, N, B, _ = at; best = np.full(len(P), 9.); val = np.full((len(P), H.shape[2]), np.nan); fn = np.cross(X[:, 1] - X[:, 0], X[:, 2] - X[:, 0]); ar = np.linalg.norm(fn, axis=1); ok = ar > 1e-9
    if not ok.any() or not len(P): return val
    X, H, body, fn = X[ok], H[ok], body[ok], fn[ok] / ar[ok][:, None]; n = np.clip(np.ceil(np.linalg.norm(X - np.roll(X, -1, 1), axis=2).max(1) / per).astype(int), 1, 40); pts, own = [], []
    for k in np.unique(n):
        q = np.flatnonzero(n == k); i, j = np.meshgrid(np.arange(k + 1), np.arange(k + 1)); s = i + j <= k; a, c = i[s] / k, j[s] / k; w = np.stack([1 - a - c, a, c], 1) * .98 + .02 / 3; pts.append(np.einsum("kc,tcd->tkd", w, X[q]).reshape(-1, 3)); own.append(np.repeat(q, len(w)))
    pts = np.concatenate(pts); own = np.concatenate(own); K = min(6, len(pts)); near = cKDTree(np.concatenate([pts, fn[own] * TURN, body[own][:, None] * FAR], 1)).query(np.concatenate([P, N * TURN, B[:, None] * FAR], 1), k=K, workers=-1)[1].reshape(len(P), K)
    for m in range(K):
        t = own[near[:, m]]; A = X[t, 0]; u, v, w = X[t, 1] - A, X[t, 2] - A, P - A; dot = lambda a, b: (a * b).sum(1); uu, uv, vv, wu, wv = dot(u, u), dot(u, v), dot(v, v), dot(w, u), dot(w, v); D = np.maximum(uu * vv - uv * uv, 1e-18); y = (vv * wu - uv * wv) / D; z = (uu * wv - uv * wu) / D
        c = np.clip(np.stack([1 - y - z, y, z], 1), 0, 1); c /= c.sum(1)[:, None]; e = np.linalg.norm(np.einsum("vc,vcd->vd", c, X[t]) - P, axis=1) + (1 - dot(fn[t], N)) * .1 + (body[t] != B) * 9.; g = (e < best) & (e < .03); best[g] = e[g]; val[g] = np.einsum("vc,vcd->vd", c, H[t])[g]
    return val


def differ(at, a, b, limit, V=None, patch=0):
    """Share of the area of every body whose light differs by more than the limit -> bodies, share, area. Compared is the mean of the five points of a face, or of all points in a cube of the size patch that look the same way.
    V turns the columns into the light at each of many places: the worst place counts."""
    P, N, B, ar = at; e = np.nan_to_num(a - b); own = B[::5]
    if patch and len(P):
        side = abs(N).argmax(1); _, first, g = np.unique(np.concatenate([B[:, None], np.floor(P / patch).astype(np.int64), (side * 2 + (N[np.arange(len(N)), side] > 0))[:, None]], 1), axis=0, return_index=True, return_inverse=True); g = g.ravel(); w = np.repeat(ar / 5, 5)
        sum_ = np.zeros((len(first), e.shape[1])); np.add.at(sum_, g, e * w[:, None]); ar = np.bincount(g, w); e = sum_ / np.maximum(ar, 1e-15)[:, None]; own = B[first]
    else: e = e.reshape(-1, 5, a.shape[1]).mean(1)
    e = abs(e).max(1)[:, None] > limit if V is None else abs(e @ V) > limit; u, i = np.unique(own, return_inverse=True); bad = np.zeros((len(u), e.shape[1])); np.add.at(bad, i, e * ar[:, None]); ar = np.bincount(i, ar); return u, (bad / np.maximum(ar, 1e-12)[:, None]).max(1), ar


def hang(P, mat):
    """Faces of one material that hang together -> number of the piece per face. P (n,4,3)"""
    from scipy.sparse import coo_matrix
    from scipy.sparse.csgraph import connected_components
    _, v = np.unique(np.concatenate([np.round(P.reshape(-1, 3) / 2e-4), np.repeat(mat, 4)[:, None]], 1), axis=0, return_inverse=True); v = v.reshape(-1, 4); a, b = np.repeat(v[:, 0], 3), v[:, 1:].ravel(); m = v.max() + 1
    return np.unique(connected_components(coo_matrix((np.ones(len(a)), (a, b)), (m, m)), directed=False)[1][v[:, 0]], return_inverse=True)[1]


def places(H, most=12, left=.002):
    """Light of many places (n points, m places) as few columns -> columns (n, r), V (r, m): columns @ V is the light again"""
    U, S, V = np.linalg.svd(H, full_matrices=False); m = H.shape[1]; r = 1
    while r < min(most, len(S)) and np.sqrt((S[r:] ** 2).sum() / H.size) > left: r += 1
    return U[:, :r] * S[:r] / np.sqrt(m), V[:r] * np.sqrt(m)


def same_light(lighter, P, A, k, weight, t, body, at, errors, limit, share, V=None, per=.15, patch=()):
    """Coarser shapes of the triangles t that keep the light: k = slice of the light in A, weight(light) -> weights, body (t). A body whose light differs on more than the given share of its area is made again with a stronger weight."""
    out, old, left = [], seen(at, P[t], A[t][:, :, k], body, per), []; name = np.zeros(len(P), np.int64); name[t.ravel()] = np.repeat(body, 3)
    for level, error in enumerate(errors):
        todo, done = t, []; size = patch[level] if patch else 0
        for step, w in enumerate(LADDER):
            T = lighter(P, A, weight(w), todo, name[todo[:, 0]], [error], [1])[0]; m = np.isin(at[2], np.unique(name[todo[:, 0]])); some = tuple(q[m] for q in at[:3]) + (at[3][m[::5]],)
            if not len(T) or not m.any() or step == len(LADDER) - 1: done.append(T); break
            u, bad, _ = differ(some, old[m], seen(some, P[T], A[T][:, :, k], name[T[:, 0]], per), limit, V, size); wrong = u[bad > share]; done.append(T[~np.isin(name[T[:, 0]], wrong)]); todo = todo[np.isin(name[todo[:, 0]], wrong)]
            if not len(todo): break
        t = np.concatenate(done); new = seen(at, P[t], A[t][:, :, k], name[t[:, 0]], per); u, bad, ar = differ(at, old, new, limit, V, size); left.append((float((bad * ar).sum()), float(ar.sum()))); out.append(t); old = np.where(np.isnan(new), old, new)
    return out, left
