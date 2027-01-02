"""The view outside the windows, for day, sunset and night.

Two layers: FAR is a photograph of an office park (Poly Haven "portland_landing_pad", CC0) with its own sky by day and
another sky in the evening and at night; NEAR is our own garden (tools/outside.py) with an alpha channel. Nothing about
the real surroundings is known: this is a stand-in, like the plan file says (NOT_ON_DRAWING_assumed.outside).

  .venv/bin/python tools/outside_mix.py [--quick] [--only=day,night]
      -> web/data/sky/<state>.avif, <state>_small.avif, sky.json   both layers in one picture, see LAYOUT
      -> build/outside/<state>_far.npy, <state>_near.npy           linear light, for tools/outside_blend.py and for looking
  --quick: a quarter of the points and only the pictures for looking (build/outside/<state>.jpg)

Directions: left edge west, then north, east, south (compass + 90 degrees); rows from the top. Light is linear, the mean
brightness of the photograph's sky is 1.

LAYOUT of the browser picture, W points wide (D = W / 360 points per degree), rows at W = 8192:
  0    - 212    far, zenith to 34.1 degrees, only every sixth row (plain sky)
  212  - 1100   far, 34.1 to -4.9 degrees
  1100 - 1112   spare rows, so that the small copies for the distance do not mix the layers
  1112 - 2480   near, 14 to -46 degrees, with alpha
Stored value e: light = scale * e^2 / (1 - e^2).
"""
import json, math, os, subprocess, sys, time
import numpy as np
from PIL import Image
from scipy import ndimage as N

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
SRC, TMP, WEB = ROOT + "/assets/outside.nosync", ROOT + "/build/outside", ROOT + "/web/data/sky"
PY = "/Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13"      # has OpenEXR
QUICK = "--quick" in sys.argv; ONLY = next((a[7:].split(",") for a in sys.argv if a.startswith("--only=")), ["day", "sunset", "night"])
S = 2 if QUICK else 1; W = 8192 // S; D = W / 360
LUM = np.array([.2126, .7152, .0722], np.float32)
TURN = -105                              # the photograph, turned so that its sun side fits ours (points at 8192)
GLOW = 335                               # direction of the evening glow (compass 245)
GAIN = {"day": 1.45, "sunset": 1.15, "night": 1.1}   # near layer against the far one
VEIL = {"day": .0105, "sunset": .005, "night": .0010}  # light scattered by air and lens: the darkest leaves of the photograph are at .015, those of the garden were at .004
SCALE = {"day": 1., "sunset": .8, "night": .25}
T0 = time.time()


def say(*a): print(f"{time.time() - T0:5.1f} s", *a, flush=True)


def raw(file, rows=None):
    """An .hdr or .exr file as numbers; kept in build/outside. Downloaded files are only read, with a clean Python."""
    out = f"{TMP}/{os.path.basename(file)}.npy"
    if not os.path.exists(out) or os.path.getmtime(out) < os.path.getmtime(file):
        code = ("import sys, numpy as np; sys.path.insert(0, sys.argv[1]); import sky_web, OpenEXR; f = sys.argv[2]\n"
                "if f.endswith('.hdr'): a = sky_web.read_hdr(f)\n"
                "else: c = OpenEXR.File(f).channels(); a = c['RGBA'].pixels if 'RGBA' in c else c['RGB'].pixels\n"
                "np.save(sys.argv[3], np.minimum(a, 6e4).astype(np.float16))")
        subprocess.run([PY, "-I", "-c", code, ROOT + "/tools", file, out], check=True)
    a = np.load(out, mmap_mode="r"); a = np.asarray(a[:rows] if rows else a, np.float32); return np.nan_to_num(a, posinf=6e4)


def half(a): return a if S == 1 else (a[::2, ::2] + a[1::2, ::2] + a[::2, 1::2] + a[1::2, 1::2]) / 4
def X(az): return int(round(az * D))
def Y(el): return int(round((90 - el) * D))
def step(a, b, v): t = np.clip((v - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def soft(v, s): return N.gaussian_filter(v, (s / S, s / S) + (0,) * (v.ndim - 2), mode=("nearest", "wrap") + ("nearest",) * (v.ndim - 2))
def light_on_ground(a):                  # horizontal light of a whole sky picture, divided by pi: 1 = a sky of brightness 1
    h = len(a); up = a[:h // 2]; th = math.pi / 2 - (np.arange(h // 2) + .5) / h * math.pi
    return (up.mean(1) * (np.sin(th) * np.cos(th))[:, None]).sum(0) * 2 * math.pi / h


# ---- the photograph ---------------------------------------------------------------------------------------------------
ROWS = (2160 + 24) // S                  # down to -5.9 degrees
AZ = (np.arange(W) + .5) / D; EL = 90 - (np.arange(ROWS) + .5) / D


def photograph():
    a = raw(SRC + "/portland_8k.hdr"); E = light_on_ground(a[::4, ::4]); a = np.roll(half(a[:ROWS * S]), TURN // S, 1); s = 1.2478; a = np.minimum(a / s, 60); E = E / s
    # a flag on a roof: sky from both sides
    roof = lambda az: 27.42 + .49 * (az - 231.45); x0, x1 = X(230.95), X(232.85); sx = np.arange(x0, x1)
    for y in range(Y(33.0), Y(27.1)):
        def side(az): r = Y(max(EL[y], roof(az + .35) + .3)); return a[r - 1:r + 2, X(az):X(az + .35)].mean((0, 1))
        k = ((sx - x0) / (x1 - x0))[:, None]; fill = side(230.55) * (1 - k) + side(232.9) * k; m = step(roof(AZ[sx]) - .02, roof(AZ[sx]) + .08, EL[y]) * np.minimum(1, np.minimum(sx - x0, x1 - sx) / (6 / S)); a[y, x0:x1] = a[y, x0:x1] * (1 - m[:, None]) + fill * m[:, None]
    # a letter on a wall: the wall below it
    y0, y1, x0, x1, d = Y(14.25), Y(11.55), X(332.6), X(334.3), int(round(3.12 * D)); m = np.minimum(1, np.minimum(np.minimum.outer(np.arange(y1 - y0), np.arange(x1 - x0)), np.minimum.outer(np.arange(y1 - y0)[::-1], np.arange(x1 - x0)[::-1])) / (7 / S))[..., None]
    a[y0:y1, x0:x1] = a[y0:y1, x0:x1] * (1 - m) + a[y0 + d:y1 + d, x0:x1] * m
    y = Y(.3); b = soft(a[y - 40 // S:], 5)[40 // S:]; k = step(0, 12 / S, np.arange(len(b)))[:, None, None]; a[y:] = a[y:] * (1 - k) + b * k      # parked cars: no number plates
    for lo, s in ((42, 20), (52, 60), (64, 200), (78, 900)):       # towards the zenith the rows stretch: even them out
        y = Y(lo); b = N.gaussian_filter1d(a[:y], s / S, axis=1, mode="wrap"); k = step(lo, lo + 8, EL[:y])[:, None, None]; a[:y] = a[:y] * (1 - k) + b * k
    return a, E


def sky_of(a):
    """Where is sky? It is a smooth field of brightness, everything built or grown is darker than that field."""
    k = 8 // S; lum = a @ LUM; n = len(lum) // k; l = lum[:n * k].reshape(n, k, W // k, k).mean((1, 3)); el = EL[k // 2::k][:n, None]; near = ("nearest", "wrap")
    sd = np.sqrt(np.maximum(N.uniform_filter(l * l, 5, mode=near) - N.uniform_filter(l, 5, mode=near) ** 2, 0)) / l; ok = (sd < .05) & (l > .55) & (el > 1)
    for it in range(6):
        w = ok.astype(np.float32); ll = np.log(l); num = den = 0
        for s, c in ((6, 1), (18, .05), (60, .002), (150, 1e-5)): num = num + c * N.gaussian_filter(ll * w, (s * .7, s), mode=near); den = den + c * N.gaussian_filter(w, (s * .7, s), mode=near)
        F = np.exp(num / (den + 1e-12)); r = l / F; ok = (sd < .05) & (r > .9) & (r < 1.15) & (el > 1); lab, m = N.label(ok); big = N.sum(ok, lab, range(1, m + 1)); top = set(np.unique(lab[:6])) - {0}; ok = np.isin(lab, [i + 1 for i in range(m) if big[i] > 60 or i + 1 in top])
    F = N.zoom(F, k, order=1); F = np.pad(F, ((0, len(a) - len(F)), (0, 0)), "edge"); A = step(.71, .92, lum / F)
    col = np.where(ok[..., None], a[:n * k].reshape(n, k, W // k, k, 3).mean((1, 3)) / l[..., None], 0); w = ok.astype(np.float32); tone = sum(c * N.gaussian_filter(col, (s, s, 0), mode=near + ("nearest",)) for s, c in ((12, 1), (80, 1e-3))) / (sum(c * N.gaussian_filter(w, (s, s), mode=near) for s, c in ((12, 1), (80, 1e-3))) + 1e-12)[..., None]
    tone = np.stack([np.pad(N.zoom(tone[..., i], k, order=1), ((0, len(a) - n * k), (0, 0)), "edge") for i in range(3)], -1)
    land = np.zeros(A.shape, bool); az, el = AZ[None], EL[:, None]          # bright facades that the rule above takes for sky
    roof = np.interp(AZ, (43.6, 48.25, 59, 69.87, 74.5, 74.51, 81), (24.1, 27.35, 27.72, 27.5, 24.3, 21.7, 19.6)); land |= (az > 43.6) & (az < 81) & (el < roof - .04)
    land |= (az > 36.2) & (az < 38.8) & (el < 9.) | (az > 349.9) & (az < 351.7) & (el < 30.2) | (el < 0); A[land] = 0
    return A, F[..., None] * tone


def open_east(P, A, F):
    """A building site with a crane stands in the east of the photograph, just where our morning sun stands. It is taken out: open sky, and the low skyline beside it runs on."""
    az = AZ[None].astype(np.float32); el = EL[:, None].astype(np.float32); box = lambda a0, a1, e0, e1, s: step(a0 - s, a0, az) * (1 - step(a1, a1 + s, az)) * step(e0 - s, e0, el) * (1 - step(e1, e1 + s, el))
    boom = 1 - step(2.5, 4, np.abs(el - np.interp(az, (125, 150, 168, 178, 190), (61.5, 60.5, 57, 53.5, 48.5)))); M = np.maximum(box(161.6, 216.2, -90, 36, 1.), np.maximum(box(187, 203, 30, 51, 1.), np.maximum(box(166.6, 169.4, 36, 56, .8), boom * step(122, 126, az) * (1 - step(190, 192, az)))))
    P2 = P * (1 - M[..., None]) + F * M[..., None]; A2 = np.maximum(A, M)
    # the strip at the horizon: the photograph between 133.5 and 160.5 degrees, to and fro
    x0, x1 = X(160.5), X(217.); t = AZ[x0:x1] - 160.5; s = 160.5 - 27 + np.abs((t % 54) - 27); ix = np.clip((s * D).astype(int), 0, W - 1); y = Y(7.5); e = el[y:]
    k = (step(0, .6, t) * (1 - step(214.3, 217., AZ[x0:x1])))[None] * (1 - step(5., 7., e)); haze = np.clip((F[y:, x0:x1] @ LUM) / (F[y:, ix] @ LUM), .3, 3) ** .6
    P2[y:, x0:x1] = P2[y:, x0:x1] * (1 - k[..., None]) + P[y:, ix] * haze[..., None] * k[..., None]; A2[y:, x0:x1] = A2[y:, x0:x1] * (1 - k) + A[y:, ix] * k
    return P2, A2


# ---- lit windows --------------------------------------------------------------------------------------------------------
# Facades as flat walls: az0 = direction square to the wall, x = tan(az - az0), y = tan(el) / cos(az - az0); read from the photograph.
def every(a, b, d, w): n = int(round((b - a) / d)); return [(a + i * d, a + i * d + w) for i in range(n)]
def mid(w, *c): return [(v - w / 2, v + w / 2) for v in c]


FACADES = [  # name, az0, from, to, columns, rows (bottom, top), roof, kind
    ("A", 14, 351.5, 396, every(-.40, .40, .0265, .0250), every(.05, .68, .0322, .0225), .68, "office"),
    ("B", 60, 48.3, 69.9, mid(.040, -.1747, -.1204, -.0672, -.0140, .0391, .0923, .1455), mid(.026, .4329, .3843, .3357, .2883, .2398, .1915, .1430, .0755), .5, "office"),
    ("B left", 106.6, 43.6, 48.2, every(-1.9, -1.6, .055, .04), mid(.026, .4329, .3843, .3357, .2883, .2398, .1915), .5, "office"),
    ("C", 35.3, 81.2, 89.1, every(1.03, 1.40, .034, .032), every(.07, .505, .0400, .0270), .505, "office"),
    ("D2", 113.6, 100.9, 126.2, every(-.24, .225, .0330, .0315), [(.6785 - i * .0369 - .030, .6785 - i * .0369 - .006) for i in range(17)], .67, "office"),
    ("D1", 105.6, 96.8, 114.8, every(-.155, .165, .0330, .0315), [(.472 - i * .0374 - .031, .472 - i * .0374 - .006) for i in range(12)], .465, "office"),
    ("D3", 107.3, 126.4, 131.9, every(.34, .47, .0330, .0315), [(.4878 - i * .0369 - .030, .4878 - i * .0369 - .006) for i in range(12)], .48, "office"),
    ("F left", 283.3, 221.6, 238.8, [(-1.748 + i * .1085 - .049, -1.748 + i * .1085 + .049) for i in range(10)], mid(.028, .695, .611, .544, .478, .404, .334, .267, .197), .75, "office"),
    ("F right", 195.1, 239.1, 251.7, [(.992 + i * .106 - .0455, .992 + i * .106 + .0455) for i in range(5)], mid(.028, .688, .608, .5375, .4697, .402, .334, .266, .1985), .75, "office"),
    ("H", 286, 268.9, 305.3, [(-.292 + i * .0817 - .0355, -.292 + i * .0817 + .0355) for i in range(8)], mid(.019, .3868, .3364, .2846, .2342, .1839, .1321, .0817), .45, "office"),
    ("I", 356.4, 308.7, 327.1, every(-1.12, -.56, .036, .034), every(.06, .365, .0360, .0240), .365, "office"),
    ("homes", 309.5, 303.5, 315.5, every(-.10, .10, .0170, .0100), every(.40, .78, .0300, .0130), .78, "home"),
    ("low 1", 260, 252.2, 268.4, every(-.14, .15, .0230, .0190), every(.045, .105, .0300, .0160), .105, "home"),
    ("low 2", 343, 336.5, 349.4, every(-.11, .11, .0230, .0190), every(.045, .105, .0300, .0160), .105, "home")]


def windows(P, A, state):
    """Light of the windows of the town: whole floors or groups of rooms, warm and cool, ceiling brighter than desk height; only through what is glass in the photograph."""
    y0, y1 = Y(34), Y(-1.5); out = np.zeros((y1 - y0, W, 3), np.float32); t = np.tan(np.radians(EL[y0:y1]))[:, None]; lum = P[y0:y1] @ LUM; el = EL[y0:y1, None]
    r = np.random.default_rng(11); fine = soft(r.standard_normal((y1 - y0, W)).astype(np.float32), 2.2); fine /= fine.std(); many = {"sunset": .62, "night": .44}[state]
    for name, az0, a0, a1, cols, rows, roof, kind in FACADES:
        x0, x1 = X(a0), X(a1); ix = np.arange(x0, x1); u = np.radians((ix + .5) / D - az0); ix %= W; xx = np.tan(u); yy = t / np.cos(u)[None]; px = math.radians(1 / D); sx = px / np.cos(u) ** 2; sy = px * 1.1 / np.cos(u)[None]
        l = lum[:, ix]; top = N.maximum_filter(l, (28 // S, 28 // S)); glass = np.clip((1 - l / (top + 1e-6)) / .38, 0, 1) * .7 + .3; wall = np.where(A[y0:y1][:, ix] > .3, 0, 1)
        E = np.zeros((y1 - y0, len(ix), 3), np.float32)
        for j, (b, h) in enumerate(rows):
            if b > roof: continue
            v = np.clip((yy - b) / sy + .5, 0, 1) * np.clip((h - yy) / sy + .5, 0, 1); rr = np.flatnonzero(v.max(1) > 0)
            if not len(rr): continue
            g = np.clip((yy[rr] - b) / (h - b), 0, 1); floor = r.random(); busy = np.clip(many * (r.choice((.15, .6, 1., 1.5)) if kind == "office" else .6), 0, .95); tone = r.choice(3, p=(.45, .4, .15) if kind == "office" else (.85, .13, .02)); i = 0
            while i < len(cols):
                n = min(1 + r.geometric(.3 if kind == "office" else .8), len(cols) - i); on = r.random() < busy; power = math.exp(r.normal(0, .38)); c = np.array(((1., .78, .50), (1., .90, .74), (.88, .96, 1.))[tone if r.random() < .8 else r.integers(3)], np.float32)
                for q in range(i, i + n):
                    if not on or r.random() < .1: continue
                    a, e = cols[q]; h1 = np.clip((xx - a) / sx + .5, 0, 1) * np.clip((e - xx) / sx + .5, 0, 1); cc = np.flatnonzero(h1 > 0)
                    if not len(cc): continue
                    sel = np.ix_(rr, cc); z = g[:, cc]; blind = r.random() < .22; shape = (.55 + 0 * z) if blind else (.46 + .34 * step(.50, .62, z) + .75 * step(.80, .84, z) * (1 - step(.90, .94, z))) * (.55 + .45 * step(.10 + .22 * r.random(), .16 + .24 * r.random(), z)); E[sel] += (v[sel] * h1[cc] * shape * power * r.uniform(.8, 1.2) * np.clip(1 + .05 * fine[rr][:, ix[cc]], .8, 1.25))[..., None] * c
                i += n
        out[:, ix] += E * (glass * wall)[..., None]
    k = {"sunset": 1.5, "night": 1.25}[state]; out *= k; full = np.zeros((ROWS, W, 3), np.float32); full[y0:y1] = out
    return full, soft(full, 3) * .10 + soft(full, 12) * .06 + soft(full, 60) * .05


# ---- the layers ---------------------------------------------------------------------------------------------------------
def evening_sky():
    a = raw(SRC + "/sky_dusk_4k.hdr"); a = a / (light_on_ground(a) @ LUM); E = light_on_ground(a); a = np.roll(a, int(round(125 / 360 * a.shape[1])), 1); n = a.shape[1]; k = W // n
    b = a[:ROWS // k + 2]; b = np.concatenate([b, b[:, :1]], 1); h = (np.arange(ROWS) + .5) / k - .5; w = (np.arange(W) + .5) / k - .5; w = np.where(w < 0, w + n, w); gy, gx = np.meshgrid(np.clip(h, 0, None), w, indexing="ij")
    return np.stack([N.map_coordinates(b[..., i], (gy, gx), order=1) for i in range(3)], -1), E


def far(state, P, E, A, F):
    az, el = AZ[None, :, None], EL[:, None, None]; a = A[..., None]
    if state == "day":                   # a little more depth in what is built, the sky stays as it was photographed
        land = .45 * np.power(np.maximum(P, 1e-5) / .45, 1.13) * np.array((1.03, 1., .965), np.float32); return land * (1 - a) + P * a
    land = np.clip((P - a * F) / np.maximum(1 - a, .18), 0, None); S1, E1 = evening_sky()
    glow = np.cos(np.radians(az - GLOW)); face = np.clip(-glow, 0, 1)       # walls seen opposite the glow are lit by it
    if state == "sunset":
        land = land * (E1 / E) * (.72 + .22 * glow * (glow < 0) - .12 * np.clip(glow, 0, 1)) + land * face * np.array((.62, .36, .22), np.float32); sky = S1
    else:
        l = S1 @ LUM; cloud = np.clip(l / soft(l, 260), .6, 1.6)[..., None]; low = np.exp(-np.clip(el, 0, 90) / 9.); sky = (np.array((.0135, .0200, .0420), np.float32) + np.array((.075, .050, .032), np.float32) * low) * (1 + .55 * (cloud - 1) + .10 * np.cos(np.radians(az - 140)))
        land = land * (np.array((.020, .024, .036), np.float32) + np.array((.15, .105, .062), np.float32) * np.exp(-np.clip(el + 2, 0, 90) / 4.5))
    lit, halo = windows(P, A, state); return sky * a + (land + lit) * (1 - a) + halo


def near(state):
    """The garden with alpha. The colour runs on past the edges of the leaves, so that no dark or bright seam shows when the picture is scaled."""
    f = f"{SRC}/garden/{state}.exr"; G = raw(f, 1365); G = half(np.concatenate([G, np.repeat(G[-1:], 1368 - len(G), 0)])); a = np.clip(G[..., 3:], 0, 1); c = np.maximum(G[..., :3], 0); num, den = c * 1., a * 1.
    for s, k in ((2, 1e-2), (8, 1e-4), (40, 1e-7)): num = num + soft(c, s) * k; den = den + soft(a, s) * k
    c = num / (den + 1e-12) * GAIN[state]; l = (c @ LUM)[..., None]; s = (1 - c.min(-1) / np.maximum(c.max(-1), 1e-6))[..., None]
    c = l + (c - l) * (1 - .58 * s * s / (.25 + s * s) * 1.0) + VEIL[state] * np.array((.92, 1., 1.10), np.float32)      # greens as calm as those of the photograph (share of colour .77 -> .5; the photograph has .36)
    a = np.where(a > .985, 1, np.where(a < .015, 0, a)); hot = np.maximum(c - 2.5, 0) * a
    return np.concatenate([np.minimum(c + soft(hot, 3) * .10 + soft(hot, 14) * .08, 40), a], -1)


def code(x, k): return np.sqrt(np.clip(x, 0, None) / (np.clip(x, 0, None) + k))


def atlas(F, G, k):
    top = F[:1272 // S]; top = top.reshape(212 // S, 6, W, 3).mean(1); mid_ = F[1272 // S:2160 // S]; n = 6 // S; e = code(np.concatenate([top, mid_, np.repeat(mid_[-1:], n, 0), np.repeat(G[:1, :, :3], n, 0), G[..., :3]]), k)
    a = np.ones(e.shape[:2] + (1,), np.float32); q = len(top) + len(mid_) + n; a[q:q + n] = 0; a[q + n:] = G[..., 3:]; e = np.concatenate([e, a], -1)
    d = np.random.default_rng(3).random(e.shape[:2] + (1,), np.float32) - .5; out = e * 255; out[..., :3] += d; return np.clip(np.rint(out), 0, 255).astype(np.uint8)


def look(F, G, file, ev):
    """A picture for looking: both layers, 36 to -24 degrees, in two halves."""
    y0, y1 = Y(36), Y(-4.9); c = np.concatenate([F[y0:y1], np.repeat(F[y1:y1 + 1], Y(-24) - y1, 0)]); g0 = Y(14) - y0; g = G[:len(c) - g0]; c[g0:g0 + len(g)] = c[g0:g0 + len(g)] * (1 - g[..., 3:]) + g[..., :3] * g[..., 3:]
    x = c * ev; v = np.clip(x * (1 + x / 9) / (1 + x), 0, 1) ** (1 / 2.2); i = Image.fromarray((v * 255).astype(np.uint8)); h = round(i.height * 4096 / W); t = Image.new("RGB", (2048, 2 * h)); i = i.resize((4096, h), Image.LANCZOS)
    for k in (0, 1): t.paste(i.crop((k * 2048, 0, k * 2048 + 2048, h)), (0, k * h))
    t.save(file, quality=88)


def main():
    os.makedirs(TMP, exist_ok=True); os.makedirs(WEB, exist_ok=True); P, E = photograph(); say("photograph", P.shape, "light", E.round(3)); A, F = sky_of(P); P, A = open_east(P, A, F); say("sky found", round(float(A.mean()), 3)); js = WEB + "/sky.json"; info = {}
    if os.path.exists(js): info = {k: v for k, v in json.load(open(js)).items() if v.get("file", "").endswith(".avif")}
    for s in ONLY:
        f, g = far(s, P, E, A, F).astype(np.float32), near(s); say(s, "far", np.percentile(f[Y(34):Y(0)] @ LUM, (5, 50, 95, 99.5)).round(3), "near", np.percentile(g[..., :3][g[..., 3] > .9] @ LUM, (5, 50, 95, 99.9)).round(3))
        look(f, g, f"{TMP}/{s}.jpg", {"day": 1.6, "sunset": 1.3, "night": 2.2}[s])
        if QUICK: continue
        np.save(f"{TMP}/{s}_far.npy", np.minimum(f, 6e4).astype(np.float16)); np.save(f"{TMP}/{s}_near.npy", g.astype(np.float16))
        i = Image.fromarray(atlas(f, g, SCALE[s]), "RGBA"); info[s] = {"scale": SCALE[s], "file": f"sky/{s}.avif", "small": f"sky/{s}_small.avif", "bytes": []}
        for name, w, q in ((info[s]["file"], 8192 if s == "day" else 6144, 84), (info[s]["small"], 4096, 74)):
            j = i if w == W else i.resize((w, round(i.height * w / W)), Image.LANCZOS); j.save(f"{WEB}/../{name}", quality=q, speed=5); b = os.path.getsize(f"{WEB}/../{name}"); say(name, j.size, round(b / 1e6, 2), "MB")
            info[s]["bytes"].append(b)
    if not QUICK: json.dump(info, open(js, "w"), indent=1)


if __name__ == "__main__": main()
