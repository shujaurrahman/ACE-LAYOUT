"""The makers' chairs hold fabric sheets without thickness (front and back in the same place), a few doubled faces, and feet whose underside lies in the floor.
  .venv/bin/python tools/chairs_apart.py IN.npz OUT.npz      # P N (n,3,3) in metres; called by tools/soup.py for the light copies. The makers' files stay as they are.
Undersides on the floor go. Every surface moves 0.2 mm outwards (corners at one place move together, so nothing opens), so a sheet is 0.4 mm thick. Doubled faces that look the same way: the smaller one moves back."""
import os, sys
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
from check_coplanar import pairs


def flat(P): n = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); a = np.linalg.norm(n, axis=1); return n / np.maximum(a, 1e-12)[:, None], a / 2


def apart(P, N):
    P = P.astype(np.float64); n, a = flat(P); keep = ~((P[:, :, 2].max(1) < .001) & (n[:, 2] < -.9)) & (a > 1e-10); P, n = P[keep], n[keep]
    q = P.reshape(-1, 3); m = np.repeat(n, 3, axis=0); _, g = np.unique(np.round(q * 2e4).astype(np.int64), axis=0, return_inverse=True); g = g.ravel(); order = np.argsort(g, kind="stable"); cut = np.r_[0, np.flatnonzero(np.diff(g[order])) + 1, len(g)]; move = np.zeros_like(q)
    for i, j in zip(cut[:-1], cut[1:]):
        k = order[i:j]; f = m[k]; w = (f @ f.T > -.2).astype(float); s = w @ f; move[k] = s / np.maximum(np.linalg.norm(s, axis=1, keepdims=True), .3)
    P = (q + move * .0002).reshape(-1, 3, 3)
    for _ in range(6):
        n, a = flat(P); f = [(i, j) for _, i, j, _ in pairs(P[:, [0, 1, 2, 2]] * 1000, np.arange(len(P)))]
        if not f: break
        back = {(i if a[i] < a[j] else j) for i, j in f}; k = np.array(sorted(back)); P[k] -= n[k][:, None] * .0004
    return P, keep, len(f)


if __name__ == "__main__":
    z = np.load(sys.argv[1]); P, keep, left = apart(z["P"], z["N"]); np.savez(sys.argv[2], P=P, keep=keep); print(f"{(~keep).sum()} faces on the floor dropped, {left} pairs left in the same place")
