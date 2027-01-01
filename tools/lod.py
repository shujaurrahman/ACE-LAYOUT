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
