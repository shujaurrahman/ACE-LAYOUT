"""Baked light maps -> files for the browser.   Needs Blender's own Python (numpy, OpenEXR), but not Blender:
   /Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13 tools/lightmaps.py [--zones=a,b] [--nodenoise]

build/bake/lm_<zone>_<day|lamps>.npy  ->  web/data/lm/<zone>_<light>.exr, web/data/lm/s/… (half size for phones), build/bake/cells.json

Per map: texels hidden under furniture are filled from the same surface, borders are spread into the gaps, Open Image Denoise (light-map
filter) cleans the picture, then the borders of surfaces that lie side by side in one plane are brought to one value, so that no seam shows.
The daylight is taken times WINDOW here, because the bake leaves the window glass out."""
import json, os, subprocess, sys, time
from concurrent.futures import ThreadPoolExecutor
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


def quick(n):
    """The next size a Fourier transform is fast for."""
    while True:
        k = n
        for p in (2, 3, 5):
            while k % p == 0: k //= p
        if k == 1: return n
        n += 1


def settle(a, raw, ok, rc, scales=(1, 2, 4, 8, 16), lo=.35, hi=1.4):
    """Where few rays reach a surface, the smoothing makes soft smears and crumbs out of the noise. The smoothed picture is split into bands from fine to coarse. A band stays only where the baked picture itself
    moves more at that scale than its noise alone would: shadows and lamp cones stay, smears go."""
    x, y, w, h = rc; s = (slice(y, y + h), slice(x, x + w)); m = ok[s].astype(np.float64)
    if min(w, h) <= NARROW or m.sum() < 64: return
    mix = np.array([[.25, .5, .25], [1, -.5, -.5], [-.5, -.5, 1]]); d, r = a[s].astype(np.float64) @ mix.T, raw[s].astype(np.float64) @ mix.T
    pad = lambda n: min(n, 3 * scales[-1]); H, W = quick(h + 2 * pad(h)), quick(w + 2 * pad(w)); fy, fx = np.fft.fftfreq(H)[:, None], np.fft.rfftfreq(W)[None]; q2 = -2 * np.pi ** 2 * (fy ** 2 + fx ** 2)
    hat = lambda v: np.fft.rfft2(np.pad(v, ((pad(h),) * 2, (pad(w),) * 2), "symmetric"), (H, W)); soft = lambda f, k: np.fft.irfft2(f * np.exp(q2 * k * k), (H, W))[pad(h):pad(h) + h, pad(w):pad(w) + w]
    M = hat(m); gm = {k: np.maximum(soft(M, k), 1e-6) for k in {*scales, *(3 * k for k in scales), 12}}; out = np.zeros_like(d)
    twice = lambda n, k: (1 + np.exp(-((np.arange(n) + .5) / k) ** 2)) * (1 + np.exp(-((n - .5 - np.arange(n)) / k) ** 2))          # at a border the mirrored picture counts the same noise twice
    for i in range(3):
        gap = r[..., i] - d[..., i]; noise = np.maximum(soft(hat(gap ** 2 * m), 12) / gm[12], 1e-14); r[..., i] = d[..., i] + np.clip(gap, -4 * noise ** .5, 4 * noise ** .5); D, Q = hat(d[..., i] * m), hat(r[..., i] * m); last, lastr = d[..., i], r[..., i]
        for n, k in enumerate(scales):
            now, nowr = soft(D, k) / gm[k], soft(Q, k) / gm[k]; c2 = .76 if n == 0 else .45 / (4 * np.pi * scales[n - 1] ** 2)
            e = soft(hat((lastr - nowr) ** 2 / (twice(h, k)[:, None] * twice(w, k)) * m), 3 * k) / gm[3 * k] / (c2 * noise) - 1; t = np.clip((e - lo) / (hi - lo), 0, 1); out[..., i] += (last - now) * t * t * (3 - 2 * t); last, lastr = now, nowr
        out[..., i] += last
    v = np.maximum(out @ np.linalg.inv(mix).T, 0); a[s] = np.where(m[..., None] > 0, v, a[s])


def calm(a, ok, rc, texel):
    """A long narrow piece of wall, such as the strip beside a window, has texels of a few millimetres, and the smoothing leaves soft crumbs of two or three of them. They are evened out along the piece, over about 4 cm; across it nothing changes."""
    x, y, w, h = rc; n = min(w, h)
    if n > 48 or max(w, h) < 4 * n: return
    s = (slice(y, y + h), slice(x, x + w)); m = ok[s].astype(np.float64); v = a[s].astype(np.float64)
    if not m.any(): return
    if h > w: m, v = m.T, v.transpose(1, 0, 2)
    soft = float(np.clip(.04 / max(texel, 1e-4), 1, 8)); r = int(3 * soft); g = np.exp(-.5 * (np.arange(-r, r + 1) / soft) ** 2); run = lambda q: np.stack([np.convolve(np.pad(e, r), g, "valid") for e in q])
    k = run(m); p = np.stack([run(v[..., i] * m) for i in range(3)], -1) / np.maximum(k, 1e-9)[..., None]; p = np.where(m[..., None] > 0, p, v); a[s] = p.transpose(1, 0, 2) if h > w else p


def along(v, wide, soft):
    """Values along a border (n, 3): a median takes out specks and dashes, a soft mean evens out the rest. The ends are mirrored."""
    n = len(v); wide = min(wide, n // 2 * 2 - 1) | 1; r = min(int(3 * soft), n - 1); pad = lambda q, p: np.pad(q, ((p, p), (0, 0)), "symmetric" if p <= n else "edge")
    q = np.median(np.lib.stride_tricks.sliding_window_view(pad(v, wide // 2), wide, 0), -1)
    if r < 1: return q
    g = np.exp(-.5 * (np.arange(-r, r + 1) / soft) ** 2); return np.einsum("nci,i->nc", np.lib.stride_tricks.sliding_window_view(pad(q, r), 2 * r + 1, 0), g / g.sum())


def rim(a, rc):
    """The outermost texels of a surface have neighbours on one side only, and some of their rays start in a joint: specks and dashes stay there, which show as a ragged line in every corner.
    How much darker or brighter the border is than the surface a few texels further in is evened out along the border. The shade across the border stays, and so do shadows that run over it."""
    x, y, w, h = rc; s = a[y:y + h, x:x + w]
    for v in (s, s.transpose(1, 0, 2)):
        if len(v) < 8 or v.shape[1] < 8: continue
        for d in (1, -1):
            at = (lambda k: k) if d > 0 else (lambda k: -1 - k); inner = along((v[at(3)] + v[at(4)]) / 2, 5, 1.5); eps = .02 * max(float(inner.mean()), 1e-6)
            for k in (0, 1, 2):
                q = np.clip((v[at(k)] + eps) / (inner + eps), .02, 8); m = along(np.log(q), 41, 9.); new = np.maximum(np.exp(m) * (inner + eps) - eps, 0); v[at(k)] = new if k < 2 else .5 * (new + v[at(k)])


def brim(a, hid, rc, reach=2, r=9):
    """The same where something stands against a surface: the texels right beside a hidden part are half covered, so they are evened out along that edge (three running means, in the logarithm)."""
    x, y, w, h = rc; s = a[y:y + h, x:x + w]; m = hid[y:y + h, x:x + w]
    if not m.any() or m.all(): return
    def near(q):
        p = np.pad(q, ((reach, reach), (0, 0))); return np.logical_or.reduce([p[reach + k:len(p) - reach + k] for k in range(-reach, reach + 1)])
    up, side = near(m) & ~m, near(m.T).T & ~m
    for v, k in ((s, up & ~side), (s.transpose(1, 0, 2), (side & ~up).T)):
        if not k.any() or v.shape[1] < 3: continue
        rows = np.flatnonzero(k.any(1)); k = k[rows].astype(np.float64); q = np.log(np.maximum(v[rows], 1e-5)) * k[..., None]; t = k
        box = lambda z: (lambda c: c[:, 2 * r + 1:] - c[:, :-2 * r - 1])(np.cumsum(np.pad(z, ((0, 0), (r + 1, r)) + ((0, 0),) * (z.ndim - 2)), 1))
        for _ in range(3): q, t = box(q), box(t)
        v[rows] = np.where(k[..., None] > 0, np.exp(q / np.maximum(t, 1e-9)[..., None]), v[rows])


def tame(a, ok, much=3., wide=2):
    """Single texels that one lucky ray made many times brighter than everything around them. The denoiser would spread such a texel into a bright patch. It gets the middle value of its neighbours;
    a real bright spot covers many texels and stays. Returns what was taken away: it belongs to the light of the room and is handed out again over a wide area (share)."""
    Y = np.where(ok, a @ np.array([.2126, .7152, .0722], np.float32), np.nan); H, W = Y.shape; r = wide; p = np.pad(Y, r, constant_values=np.nan); gone = np.zeros_like(a)
    for y0 in range(0, H, 128):
        y1 = min(H, y0 + 128); near = np.stack([p[y0 + r + j:y1 + r + j, r + i:W + r + i] for j in range(-r, r + 1) for i in range(-r, r + 1) if i or j], -1); near = np.sort(near, -1); n = (~np.isnan(near)).sum(-1)
        pick = lambda k: np.take_along_axis(near, np.clip(k, 0, None)[..., None], -1)[..., 0]
        high, mid = pick(n - 1 - n // 6), pick(n // 2); bad = (n >= 6) & (Y[y0:y1] > much * high + 1e-3)
        if bad.any(): old = a[y0:y1][bad]; new = old * (mid[bad] / Y[y0:y1][bad])[:, None]; gone[y0:y1][bad] = old - new; a[y0:y1][bad] = new
    return gone


def share(a, gone, ok, r=20):
    """Hands the light of the single bright texels out to their own surface: three running means, about 30 cm wide."""
    if not gone.any(): return
    def soft(v):
        for ax in (0, 1):
            for _ in range(3): k = [(0, 0)] * v.ndim; k[ax] = (r + 1, r); c = np.cumsum(np.pad(v, k), ax); n = v.shape[ax]; v = np.take(c, np.arange(n) + 2 * r + 1, ax) - np.take(c, np.arange(n), ax)
        return v
    m = ok.astype(np.float64)[..., None]; a += (soft(gone / np.maximum(soft(m), 1e-9) * m) * m).astype(np.float32)


def relax(v, ok, turns=60):
    """Filled texels: the blocks of the filling are smoothed into each other and into their surroundings."""
    if ok.all() or not ok.any(): return v
    j, i = np.nonzero(~ok); y0, y1, x0, x1 = max(0, j.min() - 1), j.max() + 2, max(0, i.min() - 1), i.max() + 2; q = v[y0:y1, x0:x1]; free = ~ok[y0:y1, x0:x1]
    for _ in range(turns):
        p = np.pad(q, ((1, 1), (1, 1), (0, 0)), "edge"); q[free] = ((p[:-2, 1:-1] + p[2:, 1:-1] + p[1:-1, :-2] + p[1:-1, 2:]) / 4)[free]
    return v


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
    lights = ("day", "lamps"); img, own, good = {}, {}, {}; hidden = 0; bake = opt.get("bake", "build/bake")
    if "just" in opt: zones = every; keep = [info[c][0] in every for c in ids]; ids, first, last = ids[keep], first[keep], last[keep]      # a quick look at one zone alone: seams to other zones stay open
    for z in zones:
        raw = {l: np.load(path(f"{bake}/lm_{z}_{l}.npy")).astype(np.float32) for l in lights}; on = raw["day"][..., 3] > .5; own[z] = np.zeros_like(on)
        dark = on & (raw["day"][..., :3].max(-1) < 1e-4) & (raw["lamps"][..., :3].max(-1) < 1e-4); k = sum(np.roll(np.roll(dark.astype(np.int8), i, 0), j, 1) for i in (-1, 0, 1) for j in (-1, 0, 1)); dark = grow(dark & (k >= 5)); ok = on & ~dark; good[z] = ok; hidden += int((dark & on).sum())
        for l in lights:
            a = np.nan_to_num(raw[l][..., :3], nan=0, posinf=0, neginf=0) * (WINDOW if l == "day" else 1); gone = tame(a, ok); out = np.zeros_like(a)
            for c in ids:
                if info[c][0] != z: continue
                x, y, w, h = info[c][1]; s = (slice(y, y + h), slice(x, x + w)); g = ok[s]
                share(a[s], gone[s], ok[s]); out[s] = relax(fill(a[s], g).copy(), g) if g.any() else 0; own[z][s] = True
            for c in ids:
                if info[c][0] == z: spread(out, info[c][1], own[z], mirror=True)
            rest = ~own[z] & (out.max(-1) == 0); out = fill(out, ~rest)
            img[z, l] = out if "nodenoise" in opt else denoise(out, f"{z}_{l}")
            if "raw" not in opt:
                with ThreadPoolExecutor(6) as team: list(team.map(lambda c: settle(img[z, l], out, ok, info[c][1]), [c for c in ids if info[c][0] == z]))
            for c in ids:
                if info[c][0] == z and min(info[c][1][2:]) <= NARROW: strip(a, on, info[c][1], img[z, l])
                elif info[c][0] == z: calm(img[z, l], ok, info[c][1], np.linalg.norm(A[c][:, 0])); brim(img[z, l], dark & on, info[c][1]); rim(img[z, l], info[c][1])
            print(f"{time.time() - t0:6.1f} s  {z} {l}: mean {a[on].mean():.4f} -> {img[z, l][own[z]].mean():.4f}   {int((gone.max(-1) > 0).sum())} wild texels", flush=True)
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
    if "just" not in opt: json.dump({"fingerprint": J["fingerprint"], "cells": {n: {"day": [float(v) for v in acc[i, 0, :3] / max(acc[i, 0, 3], 1e-9)], "lamps": [float(v) for v in acc[i, 1, :3] / max(acc[i, 1, 3], 1e-9)], "area": float(acc[i, 0, 3])} for i, n in enumerate(J["cells"])}, "size": size}, open(path("build/bake/cells.json"), "w"), indent=0)
    print(f"LIGHT MAPS OK {len(every) * 2} files {total / 1e6:.1f} MB, hidden texels filled {hidden}, {time.time() - t0:.0f} s")


if __name__ == "__main__": main()
