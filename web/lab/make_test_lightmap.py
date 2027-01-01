#!/usr/bin/env python3
"""Synthetic 2048 x 2048 HDR light map atlas for the format comparison (numpy + OpenEXR wheel).
Usage: python make_test_lightmap.py OUTDIR
Writes ref.f16 (raw half RGB, reference), lm_dwaa.exr, lm_dwab.exr, lm_zip.exr, lm_piz.exr (half RGB), lm_float.exr (input for basisu), lm_dwaa_<level>.exr
Atlas: top left quarter = perfectly smooth warm wall gradient (banding test), rest = wall and floor islands with window light,
downlight scallops, soft corner darkening, sun patches up to 14, 0.3 % leftover denoiser noise, black gutters with 4 px bleed."""
import sys, os, numpy as np, OpenEXR
out = sys.argv[1]; os.makedirs(out, exist_ok=True); N = 2048
rng = np.random.default_rng(7)

def smooth_noise(h, w, cell):
    g = rng.standard_normal((h // cell + 3, w // cell + 3)).astype(np.float32)
    y = np.arange(h, dtype=np.float32) / cell; x = np.arange(w, dtype=np.float32) / cell
    yi = y.astype(int); xi = x.astype(int); fy = (y - yi)[:, None]; fx = (x - xi)[None]
    fy = fy * fy * (3 - 2 * fy); fx = fx * fx * (3 - 2 * fx)
    return (g[yi][:, xi] * (1 - fy) + g[yi + 1][:, xi] * fy) * (1 - fx) + (g[yi][:, xi + 1] * (1 - fy) + g[yi + 1][:, xi + 1] * fy) * fx

img = np.zeros((N, N, 3), np.float32); mask = np.zeros((N, N), np.uint8)
# 1. clean wall: 1000 x 1000 px, 0.9 -> 0.25 to the right, slightly darker towards the bottom, warm to cool tint
y, x = np.mgrid[0:1000, 0:1000].astype(np.float32) / 999
v = 0.9 * np.exp(-1.28 * x) * (1 - 0.18 * y * y)
img[8:1008, 8:1008] = v[..., None] * (np.array([1.0, .93, .84], np.float32) * (1 - x[..., None]) + np.array([.94, .98, 1.0], np.float32) * x[..., None]); mask[8:1008, 8:1008] = 1

# 2. islands
def island(x0, y0, w, h, kind):
    yy, xx = np.mgrid[0:h, 0:w].astype(np.float32); u = xx / w; s = yy / h
    win = 0.55 / (1 + 7 * ((u - rng.uniform(-.1, .2)) ** 2 + 0.6 * (s - .45) ** 2)) ** 1.5
    c = win[..., None] * np.array([.96, 1.0, 1.05], np.float32) + 0.07
    if kind == 'wall':
        for k in range(max(1, w // 130)):                      # downlight scallops
            cx = (k + .5) / max(1, w // 130); d2 = ((u - cx) * w / h) ** 2 * 5 + (s + .12) ** 2 * 2
            c += (0.09 / (0.12 + d2) ** 1.6)[..., None] * np.array([1.0, .80, .58], np.float32) * .35
    edge = np.minimum(np.minimum(xx, w - 1 - xx), np.minimum(yy, h - 1 - yy))
    c *= (1 - 0.42 * np.exp(-edge / 18))[..., None]            # corner darkening
    if kind == 'floor':                                        # sun patch with a 3-14 px soft edge
        ang = .45; px = xx * np.cos(ang) + yy * np.sin(ang); py = -xx * np.sin(ang) + yy * np.cos(ang)
        for k in range(3):
            a = w * (.18 + .24 * k); soft = 3 + 4 * k
            f = 1 / (1 + np.exp(-(px - a) / soft)) * (1 - 1 / (1 + np.exp(-(px - a - w * .16) / soft))) / (1 + np.exp(-(py - h * .05) / soft)) * (1 - 1 / (1 + np.exp(-(py - h * .55) / soft)))
            c += f[..., None] * np.array([13.0, 11.8, 9.9], np.float32)
    c *= 1 + 0.003 * (smooth_noise(h, w, 3) + smooth_noise(h, w, 9))[..., None]
    b = 4; pad = np.pad(c, ((b, b), (b, b), (0, 0)), mode='edge')
    img[y0 - b:y0 + h + b, x0 - b:x0 + w + b] = pad; mask[y0:y0 + h, x0:x0 + w] = 1

for i in range(3): island(1024, 8 + i * 332, 1010, 316, ['floor', 'wall', 'wall'][i])
yy0 = 1024
for hh, n, kind in [(300, 4, 'wall'), (240, 5, 'floor'), (180, 9, 'wall'), (120, 14, 'wall'), (100, 20, 'wall')]:
    w = (N - 16) // n - 12
    for i in range(n): island(8 + i * (w + 12), yy0, w, hh, kind)
    yy0 += hh + 12
print('used', round(float(mask.mean()), 3), 'max', float(img.max()), 'min inside', float(img[mask > 0].min()), 'rows to', yy0)

half = img.astype(np.float16); half.tofile(os.path.join(out, 'ref.f16')); mask.tofile(os.path.join(out, 'mask.u8'))
def exr(name, comp, data, **h):
    OpenEXR.File({'compression': comp, 'type': OpenEXR.scanlineimage, **h}, {'RGB': data}).write(os.path.join(out, name))
    print(name, round(os.path.getsize(os.path.join(out, name)) / 1e6, 3), 'MB')
exr('lm_dwaa.exr', OpenEXR.DWAA_COMPRESSION, half); exr('lm_dwab.exr', OpenEXR.DWAB_COMPRESSION, half)
exr('lm_zip.exr', OpenEXR.ZIP_COMPRESSION, half); exr('lm_piz.exr', OpenEXR.PIZ_COMPRESSION, half); exr('lm_float.exr', OpenEXR.ZIP_COMPRESSION, img)
for q in (10, 20, 100, 200): exr('lm_dwaa_%d.exr' % q, OpenEXR.DWAA_COMPRESSION, half, dwaCompressionLevel=float(q))
prev = np.clip(img / (1 + img), 0, 1) ** (1 / 2.2)
from PIL import Image; Image.fromarray((prev * 255).astype(np.uint8)).resize((1024, 1024)).save(os.path.join(out, 'preview.png'))
