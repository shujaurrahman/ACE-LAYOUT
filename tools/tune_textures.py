"""Last touch on the floor slabs and the veneers, after the critic of round 1: joints one can see, slabs and veneer leaves that differ a little from each other.
  .venv/bin/python tools/tune_textures.py
Reads <name>_base.jpg (made from <name>.jpg on the first run) and writes <name>.jpg, so it can run again at any time. The mean colour stays the same: the bake and the colour in model/materials.json count on it."""
import os, sys
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter1d as soft
Image.MAX_IMAGE_PIXELS = None; R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets/textures/")


def load(f):
    b = f.replace(".jpg", "_base.jpg")
    if not os.path.exists(R + b): os.rename(R + f, R + b)
    return np.asarray(Image.open(R + b).convert("RGB")).astype(np.float32)


def save(f, a, b): a *= (b.mean((0, 1), np.float64) / a.mean((0, 1), np.float64)).astype(np.float32); Image.fromarray(np.clip(a + .5, 0, 255).astype(np.uint8)).save(R + f, quality=96, subsampling=0); print(f, a.mean((0, 1), np.float64).round(1), b.mean((0, 1), np.float64).round(1))


def slabs(f, seed):
    b = load(f); n = len(b); g = b.mean(2); rng = np.random.default_rng(seed); cut = []
    for ax in (0, 1): r = g.mean(ax); k = np.where(r < np.median(r) - 10)[0]; cut.append([int(v.mean()) for v in np.split(k, np.where(np.diff(k) > 9)[0] + 1)])
    assert len(cut[0]) == len(cut[1]) == 3; ix, iy = (np.searchsorted(c, np.arange(n)) % 3 for c in cut); t = np.array([-.055, -.03, -.015, -.005, .005, .015, .03, .045, .02]); rng.shuffle(t); w = rng.normal(0, .008, 9)
    s = 1 + t[iy[:, None] * 3 + ix[None]]; h = w[iy[:, None] * 3 + ix[None]]; a = b * np.stack([s * (1 + h), s, s * (1 - h)], 2)
    d = [np.min([np.abs(np.arange(n) - c) for c in cs], 0) for cs in cut]; j = np.minimum(d[1][:, None], d[0][None]); k = np.clip((3.0 - j) / 1., 0, 1)[..., None]; save(f, a * (1 - k) + np.array([74, 65, 55], np.float32) * k, b)


def endless(a, width=420):
    """Joins the two ends along the grain: the middle of the picture, which has no joint, is laid over the joint with a soft edge. Contrast stays the same inside the soft edge."""
    n = a.shape[1]; c = np.minimum(np.arange(n), np.arange(n)[::-1]) / width; t = np.clip(1.25 - c, 0, 1); k = (t * t * (3 - 2 * t))[None, :, None].astype(np.float32); m = soft(a.mean(1, keepdims=True), 30, axis=0, mode="wrap")
    return m + ((a - m) * (1 - k) + (np.roll(a, n // 2, 1) - m) * k) / np.sqrt((1 - k) ** 2 + k ** 2)


def pores(shape, seed):
    """Open pores of oak: fine dark strokes along the grain, 10 to 40 mm long, in loose bands."""
    rng = np.random.default_rng(seed); n = rng.normal(size=shape).astype(np.float32); n = soft(soft(n, 9, axis=1, mode="wrap"), .45, axis=0, mode="wrap"); n /= n.std(); band = soft(rng.normal(size=(shape[0], 1)).astype(np.float32), 14, axis=0, mode="wrap"); band = .7 + .5 * np.clip(band / band.std(), -1, 1.5)
    return np.clip(n - .9, 0, 2) * band


def crowns(a, seed, leaves=9):
    """Crown-cut leaves between the straight-grained ones: in every third leaf the grain runs in long nested arches, as on a sliced log. The joints between the leaves stay straight and the picture stays endless along the grain."""
    n, m = a.shape[:2]; rng = np.random.default_rng(seed + 40); out = a.copy(); cut = np.linspace(0, n, leaves + 1).astype(int); x = np.arange(m) / m * 2 * np.pi
    for i in range(leaves):
        y0, y1 = cut[i], cut[i + 1]; h = (y1 - y0) / 2; mid = y0 + h * (1 + rng.uniform(-.25, .25)); p = rng.uniform(0, 2 * np.pi, 3)
        wave = np.sin(x + p[0]) + .3 * np.sin(2 * x + p[1]) + .1 * np.sin(3 * x + p[2]); wave = (wave - wave.min()) / np.ptp(wave)
        y = np.arange(y0, y1)[:, None] + .5 - mid
        if i % 3 == seed % 3: r = np.sqrt(y * y + (wave[None] * h * .9) ** 2) + .22 * y   # arches
        else: r = y + (wave[None] - .5) * h * .22 * np.clip(1.2 - np.abs(y) / h, 0, 1)                                              # slow wander
        q = (mid + r + rng.integers(0, n)) % n; f = np.floor(q).astype(int); t = (q - f)[..., None].astype(np.float32); c = np.arange(m)[None]
        out[y0:y1] = a[f % n, c] * (1 - t) + a[(f + 1) % n, c] * t
    return out


def travertine(f, seed=5, depth=.42):
    """Small open pores along the veins, 3 to 20 mm long, in loose bands, with a light lower lip."""
    b = load(f); rng = np.random.default_rng(seed); s = b.shape[:2]; lay = soft(rng.normal(size=s).astype(np.float32), 90, axis=1, mode="wrap"); lay = soft(lay, 7, axis=0, mode="wrap"); lay /= lay.std()
    k = 0
    for sx, sy, lim, w in ((3.2, .8, 2.35, 1.), (1.3, .7, 2.9, .7)): n = soft(soft(rng.normal(size=s).astype(np.float32), sx, axis=1, mode="wrap"), sy, axis=0, mode="wrap"); k = k + w * np.clip((n / n.std() + .55 * np.clip(lay, -1.5, 1.8) - lim) / .5, 0, 1)
    k = np.clip(k, 0, 1); lip = np.clip(np.roll(k, 2, 0) - k, 0, 1); save(f, b * (1 - depth * k + .07 * lip)[..., None], b)


def veneer(f, leaf, grain, seed=1, pore=.085):
    for g in ("normal", "rough"): h = f.replace("color", g); a = crowns(endless(load(h)), seed); save(h, a, a.copy())
    b = crowns(endless(load(f)), seed); b = b * (1 - pore * pores(b.shape[:2], seed))[..., None]; row = b.mean(1, keepdims=True); slow = soft(row, 12, axis=0, mode="wrap"); m = b.mean((0, 1), np.float64).astype(np.float32); save(f, m + (slow - m) * leaf + (b - slow) * grain, b)


def grain(shape, seed, sizes):
    """Seamless noise, mean 0, spread 1: sizes = {radius in pixels: weight}."""
    r = np.random.default_rng(seed); y, x = np.meshgrid(np.fft.fftfreq(shape[0]), np.fft.rfftfreq(shape[1]), indexing="ij"); f = x * x + y * y; n = np.zeros(shape)
    for s, w in sizes.items(): a = np.fft.irfft2(np.fft.rfft2(r.standard_normal(shape)) * np.exp(-2 * np.pi ** 2 * s * s * f) * (1 - np.exp(-2 * np.pi ** 2 * (4 * s) ** 2 * f)), shape); n += w * a / a.std()
    return (n / n.std()).astype(np.float32)


def melange(f, seed, much, sizes, calm=0):
    """Spun cloth is never one colour: light and dark fibres lie side by side. calm takes out streaks that run down the picture like wood grain."""
    b = load(f); a = b.copy()
    if calm: a -= calm * (soft(a, 90, axis=0, mode="wrap") - soft(soft(a, 90, axis=0, mode="wrap"), 90, axis=1, mode="wrap"))
    n = grain(a.shape[:2], seed, sizes); save(f, a * np.exp(much * np.clip(n, -2.6, 2.6))[..., None], b)


def smooth(f, to, much, wide):
    """Painted walls and ceilings of a finished office: the trowel's wide clouds go, the fine grain stays."""
    b = load(f); mean = b.mean((0, 1)); a = b - much * (soft(soft(b, wide, axis=0, mode="wrap"), wide, axis=1, mode="wrap") - mean); save(to, a, b)


if __name__ == "__main__":
    melange("felt/color_teal.jpg", 11, .085, {2: 1, 5: .9, 11: .5}); melange("felt/color.jpg", 12, .05, {2: 1, 5: .9, 11: .5}); melange("boucle_b/color.jpg", 13, .035, {4: 1, 9: .8}, .8)
    melange("fabric_teal/color.jpg", 14, .06, {3: 1, 8: .8}); smooth("plaster/color.jpg", "plaster/color.jpg", .6, 12); smooth("plaster_b/color.jpg", "plaster_b/color.jpg", .6, 12); smooth("plaster/color.jpg", "plaster/color_ceiling.jpg", .9, 6)
    slabs("limestone/color_slabs.jpg", 4); slabs("limestone/color_slabs_entry.jpg", 9)
    travertine("stone_slab/color_vein.jpg")
    veneer("oak_smoked/color_veneer.jpg", 1.3, 1.1, 1); veneer("oak_light/color_veneer.jpg", 1.3, 1.15, 2, .06); veneer("oak_light_b/color_veneer.jpg", 1.3, 1.2, 3, .06)
