"""Baked light maps -> files for the browser.   Needs Blender's own Python (numpy, OpenEXR), but not Blender:
   /Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13 tools/lightmaps.py [--zones=a,b] [--nodenoise]

build/bake/lm_<zone>_<day|lamps>.npy  ->  web/data/lm/<zone>_<light>.exr, web/data/lm/s/… (half size for phones), build/bake/cells.json

Per map: texels hidden under furniture are filled from the same surface, borders are spread into the gaps, Open Image Denoise (light-map
filter) cleans the picture, then the borders of surfaces that lie side by side in one plane are brought to one value, so that no seam shows.
The daylight is taken times WINDOW here, because the bake leaves the window glass out."""
import json, os, subprocess, sys, time
import numpy as np, OpenEXR

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); path = lambda *a: os.path.join(R, *a)
WINDOW = .85            # light that passes the double glazing
PAD = 6                 # texels a border is spread into the gap
NARROW = 6              # a surface this many texels wide is a strip
BLEND = 14              # texels over which a seam is evened out
BIN = "/opt/homebrew/bin/oidnDenoise"


def grow(m, n=1):
    for _ in range(n):
        p = np.pad(m, 1); m = p[1:-1, 1:-1] | p[:-2, 1:-1] | p[2:, 1:-1] | p[1:-1, :-2] | p[1:-1, 2:] | p[:-2, :-2] | p[2:, 2:] | p[:-2, 2:] | p[2:, :-2]
    return m


def fill(v, ok):
    """Push-pull: texels that are not ok get the value of their neighbourhood."""
    if ok.all(): return v
    pyr = [(np.where(ok[..., None], v, 0), ok.astype(np.float32))]
    while max(pyr[-1][1].shape) > 1 and not (pyr[-1][1] > 0).all():
        a, m = pyr[-1]; h, w = m.shape; a = np.pad(a * m[..., None], ((0, h & 1), (0, w & 1), (0, 0))); m = np.pad(m, ((0, h & 1), (0, w & 1)))
        s = a[::2, ::2] + a[1::2, ::2] + a[::2, 1::2] + a[1::2, 1::2]; k = m[::2, ::2] + m[1::2, ::2] + m[::2, 1::2] + m[1::2, 1::2]; pyr.append((s / np.maximum(k, 1e-9)[..., None], np.minimum(k, 1)))
    up = pyr[-1][0]
    for a, m in pyr[-2::-1]:
        h, w = m.shape; up = np.repeat(np.repeat(up, 2, 0), 2, 1)[:h, :w]; up = np.where(m[..., None] > 0, a, up)
    return up


def spread(img, rc, own, pad=PAD, mirror=False):
    """Continue a rectangle outwards, only into free space: repeat the border texel, or mirror the surface (before denoising, else noisy border texels turn into streaks)."""
    x, y, w, h = rc; H, W = own.shape; x0, y0, x1, y1 = max(0, x - pad), max(0, y - pad), min(W, x + w + pad), min(H, y + h + pad)
    back = lambda i, n: n - 1 - abs(i % (2 * n - 2) - (n - 1)) if mirror and n > 1 else np.clip(i, 0, n - 1); iy = y + back(np.arange(y0, y1) - y, h); ix = x + back(np.arange(x0, x1) - x, w); free = ~own[y0:y1, x0:x1]; img[y0:y1, x0:x1][free] = img[iy][:, ix][free]


def denoise(img, name):
    t = path("build/bake/tmp"); os.makedirs(t, exist_ok=True); a, b = f"{t}/{name}_in.pfm", f"{t}/{name}_out.pfm"; h, w = img.shape[:2]
    with open(a, "wb") as f: f.write(f"PF\n{w} {h}\n-1.0\n".encode()); img.astype("<f4").tofile(f)
    r = subprocess.run([BIN, "-f", "RTLightmap", "--hdr", a, "-o", b, "-d", "cpu"], capture_output=True, text=True)
    if r.returncode or not os.path.exists(b): sys.exit("oidnDenoise failed: " + (r.stderr or r.stdout)[-400:])
    with open(b, "rb") as f:
        f.readline(); ww, hh = map(int, f.readline().split()); f.readline(); out = np.frombuffer(f.read(), "<f4").reshape(hh, ww, 3).copy()
    os.remove(a); os.remove(b); return np.maximum(out, 0)


def strip(a, on, rc, out):
    """A joint, a reveal or the edge of a panel is only a few texels wide: hardly any neighbours across, so its grain would show as dashes. It is evened out along its length: up to three texels as one value over the whole width, up to six row by row.
    Black texels count, they belong to the mean of a deep groove; where there are many of them the run is longer."""
    x, y, w, h = rc; n = min(w, h); s = (slice(y, y + h), slice(x, x + w)); m = on[s].astype(np.float64); v = a[s] * m[..., None]
    if not m.any(): return
    if h > w: m, v = m.T, v.transpose(1, 0, 2)                           # the strip now runs along the second axis
    deep = ((v.max(-1) < .1 * max(v.max(-1).mean(), 1e-9)) & (m > 0)).sum() > .15 * m.sum(); soft = 5. if deep else 4. if n <= 3 else 2.; r = int(3 * soft); g = np.exp(-.5 * (np.arange(-r, r + 1) / soft) ** 2); run = lambda q: np.stack([np.convolve(np.pad(e, r), g, "valid") for e in q])
    if n <= 3: m, v = m.sum(0, keepdims=True), v.sum(0, keepdims=True)
    k = run(m); p = np.stack([run(v[..., i]) for i in range(3)], -1) / np.maximum(k, 1e-9)[..., None]; p = fill(p.astype(np.float32), k > 1e-6); p = np.broadcast_to(p, (min(w, h), max(w, h), 3)); out[s] = p.transpose(1, 0, 2) if h > w else p


def sample(img, q):
    """Bilinear, q in texel positions."""
    h, w = img.shape[:2]; x = np.clip(q[:, 0], 0, w - 1.001); y = np.clip(q[:, 1], 0, h - 1.001); i, j = x.astype(int), y.astype(int); f, g = (x - i)[:, None], (y - j)[:, None]
    return (img[j, i] * (1 - f) + img[j, i + 1] * f) * (1 - g) + (img[j + 1, i] * (1 - f) + img[j + 1, i + 1] * f) * g


def write(file, a):
    os.makedirs(os.path.dirname(file), exist_ok=True); OpenEXR.File({"compression": OpenEXR.DWAB_COMPRESSION, "type": OpenEXR.scanlineimage, "dwaCompressionLevel": 90.}, {"RGB": np.ascontiguousarray(a[::-1].astype(np.float16))}).write(file)


def main():
    t0 = time.time(); opt = dict(a[2:].split("=") if "=" in a else (a[2:], "1") for a in sys.argv[1:]); J = json.load(open(path("build/soup.json"))); S = np.load(path("build/soup.npz")); D = np.load(path("build/ready/_charts.npz")); C = D["charts"].astype(int)
    lm = S["light"] == 1; P, LM, NN, ch, cell, mat, thing = S["P"][lm].astype(np.float64), S["LM"][lm].astype(np.float64), S["N"][lm].astype(np.float64), S["chart"][lm], S["cell"][lm], S["mat"][lm], S["thing"][lm]; zones = J["zones"]; every = zones if "zones" not in opt else opt["zones"].split(",")
    size = {z: np.load(path(f"build/bake/lm_{z}_day.npy"), mmap_mode="r").shape[1] for z in zones}
    # ---- plane of every chart: position = A (x, y, 1), x and y in texels
    order = np.argsort(ch, kind="stable"); ids, first = np.unique(ch[order], return_index=True); last = np.r_[first[1:], len(order)]; A = {}; info = {}; bent = 0
    for c, a, b in zip(ids, first, last):
        f = order[a:b]; z = zones[C[c, 0]]; q = LM[f].reshape(-1, 2) * size[z] - .5; p = P[f].reshape(-1, 3); X = np.c_[q, np.ones(len(q))]; M, *_ = np.linalg.lstsq(X, p, rcond=None); M = M.T; err = np.abs(X @ M.T - p).max(); n = NN[f].reshape(-1, 3).mean(0); n /= max(np.linalg.norm(n), 1e-12)
        flat = err < .002; bent += not flat                              # surfaces unrolled round a corner have no single plane: no seam work there
        A[c] = M; info[c] = (z, tuple(C[c, 1:5]), n, n @ M[:, 2] if flat else 1e6 + c, int(np.bincount(cell[f]).argmax()), p.min(0), p.max(0))
    lights = ("day", "lamps"); img, own, good = {}, {}, {}; hidden = 0
    for z in zones:
        raw = {l: np.load(path(f"build/bake/lm_{z}_{l}.npy")).astype(np.float32) for l in lights}; on = raw["day"][..., 3] > .5; own[z] = np.zeros_like(on)
        dark = on & (raw["day"][..., :3].max(-1) < 1e-4) & (raw["lamps"][..., :3].max(-1) < 1e-4); k = sum(np.roll(np.roll(dark.astype(np.int8), i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)); dark = grow(dark & (k >= 5)); ok = on & ~dark; good[z] = ok; hidden += int((dark & on).sum())
        for l in lights:
            a = np.nan_to_num(raw[l][..., :3], nan=0, posinf=0, neginf=0) * (WINDOW if l == "day" else 1); out = np.zeros_like(a)
            for c in ids:
                if info[c][0] != z: continue
                x, y, w, h = info[c][1]; s = (slice(y, y + h), slice(x, x + w)); g = ok[s]
                out[s] = fill(a[s], g) if g.any() else 0; own[z][s] = True
            for c in ids:
                if info[c][0] == z: spread(out, info[c][1], own[z], mirror=True)
            rest = ~own[z] & (out.max(-1) == 0); out = fill(out, ~rest)
            img[z, l] = out if "nodenoise" in opt else denoise(out, f"{z}_{l}")
            for c in ids:
                if info[c][0] == z and min(info[c][1][2:]) <= NARROW: strip(a, on, info[c][1], img[z, l])
            print(f"{time.time() - t0:6.1f} s  {z} {l}: mean {a[on].mean():.4f} -> {img[z, l][own[z]].mean():.4f}", flush=True)
    # ---- one value on both sides of a border between two surfaces in one plane
    near = {}; L = list(ids); N = np.array([info[c][2] for c in L]); E = np.array([info[c][3] for c in L]); lo = np.array([info[c][5] for c in L]); hi = np.array([info[c][6] for c in L])
    for i, c in enumerate(L): near[c] = [L[j] for j in np.nonzero((N @ N[i] > .9999) & (abs(E - E[i]) < 6e-4) & (lo < hi[i] + .003).all(1) & (hi > lo[i] - .003).all(1))[0] if j != i]
    worst = []
    for axis in (0, 1):
        old = {k: v.copy() for k, v in img.items()}
        for c in L:
            z, (x, y, w, h), *_ = info[c]; M = A[c]
            if not near[c]: continue                                     # bent surfaces have no neighbours in their plane
            for side in (0, 1):
                n = h if axis == 0 else w; t = np.arange(n); qx, qy = (np.full(n, x + side * (w - 1)), y + t) if axis == 0 else (x + t, np.full(n, y + side * (h - 1))); p = np.c_[qx, qy, np.ones(n)] @ M.T; tot = {l: np.zeros((n, 3)) for l in lights}; cnt = np.zeros(n)
                for d in near[c]:
                    zz, (X, Y, W, H), *_ = info[d]; B = A[d]; q = (p - B[:, 2]) @ np.linalg.pinv(B[:, :2]).T; inside = (q[:, 0] > X - .7) & (q[:, 0] < X + W - .3) & (q[:, 1] > Y - .7) & (q[:, 1] < Y + H - .3)
                    if not inside.any(): continue
                    k = np.round(q).astype(int).clip(0, size[zz] - 1); inside &= good[zz][k[:, 1], k[:, 0]]          # only where that surface really is and can be seen
                    q = np.c_[np.clip(q[:, 0], X, X + W - 1), np.clip(q[:, 1], Y, Y + H - 1)]; cnt += inside
                    for l in lights: tot[l] += sample(old[zz, l], q) * inside[:, None]
                cnt *= good[z][qy, qx]
                if not cnt.any(): continue
                deep = min(BLEND, (w if axis == 0 else h) // 2 or 1); fade = 1 - np.arange(deep) / deep
                for l in lights:                                         # a big step between the two is a wall or a cabinet on the border, not a seam
                    mine = old[z, l][qy, qx]; want = np.where(cnt[:, None] > 0, (mine + tot[l]) / (1 + cnt)[:, None], mine); other = np.where(cnt[:, None] > 0, tot[l] / np.maximum(cnt, 1)[:, None], mine)
                    gap = np.abs(other - mine).max(1) / np.maximum(np.maximum(other, mine).max(1), .02); k = np.clip((.45 - gap) / .2, 0, 1); k = np.convolve(np.pad(k, 4, mode="edge"), np.ones(9) / 9, "valid") * (gap < .45); delta = (want - mine) * k[:, None]; want = mine + delta; rel = np.abs(delta).max(1) / np.maximum(mine.max(1), .02); worst.append((float(rel[cnt > 0].mean()), float(mine[cnt > 0].mean()), float(want[cnt > 0].mean()), l, J["things"][thing[order[first[L.index(c)]]]]["name"], [J["things"][thing[order[first[L.index(d)]]]]["name"] for d in near[c]][:4]))
                    for k in range(deep):
                        xx, yy = (qx + (k if side == 0 else -k), qy) if axis == 0 else (qx, qy + (k if side == 0 else -k)); img[z, l][yy, xx] = np.maximum(img[z, l][yy, xx] + delta * fade[k], 0)
    print(f"{bent} bent surfaces; seams: {len(worst)} borders, mean correction {100 * np.mean([w[0] for w in worst] or [0]):.1f} %")
    for w in sorted(worst, key=lambda w: -w[0])[:int(opt.get("list", 0))]: print(f"   {100 * w[0]:.0f} % {w[1]:.3f} -> {w[2]:.3f} {w[3]} {w[4]} | {w[5]}")
    # ---- files, and the mean light of every room
    total = 0; acc = np.zeros((len(J["cells"]), 2, 4)); made = J["made"]; names = J["materials"]; lum = np.array([.2126, .7152, .0722])
    lin = lambda s: np.array([(lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4)(int(s[i:i + 2], 16) / 255) for i in (1, 3, 5)]); col = {m: lin(made[n]["color"]) @ lum if str(made[n].get("color", "")).startswith("#") else .5 for m, n in enumerate(names)}
    for c, a, b in zip(ids, first, last):
        z, (x, y, w, h), n, e, room, *_ = info[c]; m = int(np.bincount(mat[order[a:b]]).argmax()); area = np.linalg.norm(np.cross(A[c][:, 0], A[c][:, 1])) * w * h
        for i, l in enumerate(lights): v = img[z, l][y:y + h, x:x + w].mean((0, 1)); acc[room, i, :3] += v * area * col[m]; acc[room, i, 3] += area
    for z in every:
        for l in lights:
            out = img[z, l]
            for c in ids:
                if info[c][0] == z: spread(out, info[c][1], own[z])
            f = path(f"web/data/lm/{z}_{l}.exr"); write(f, out); s = (out[::2, ::2] + out[1::2, ::2] + out[::2, 1::2] + out[1::2, 1::2]) / 4; write(path(f"web/data/lm/s/{z}_{l}.exr"), s); total += os.path.getsize(f)
    json.dump({"fingerprint": J["fingerprint"], "cells": {n: {"day": [float(v) for v in acc[i, 0, :3] / max(acc[i, 0, 3], 1e-9)], "lamps": [float(v) for v in acc[i, 1, :3] / max(acc[i, 1, 3], 1e-9)], "area": float(acc[i, 0, 3])} for i, n in enumerate(J["cells"])}, "size": size}, open(path("build/bake/cells.json"), "w"), indent=0)
    print(f"LIGHT MAPS OK {len(every) * 2} files {total / 1e6:.1f} MB, hidden texels filled {hidden}, {time.time() - t0:.0f} s")


if __name__ == "__main__": main()
