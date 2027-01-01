"""More calm wallpapers for the monitors, drawn from formulas (nothing copied, nothing readable): dunes, rings, mist, folded sheets.
  .venv/bin/python tools/art_screens.py        writes assets/art/screen_dunes.jpg, screen_rings.jpg, screen_mist.jpg, screen_wall.jpg and prints the mean colour (linear) for model/materials.json"""
import os
import numpy as np
from PIL import Image
from scipy.ndimage import gaussian_filter
R = os.path.join(os.path.dirname(os.path.dirname(os.path.abspath(__file__))), "assets/art/"); W, H = 2560, 1440; rng = np.random.default_rng(7)
x, y = np.meshgrid(np.linspace(0, 1, W), np.linspace(0, 1, H)); mix = lambda a, b, t: np.array(a, float) * (1 - t[..., None]) + np.array(b, float) * t[..., None]


def wave(seed, n=5): g = np.random.default_rng(seed); return sum(g.normal() / (k + 1) * np.sin((k + 1) * 2.1 * x[0] + g.random() * 6.3) for k in range(n)) * .5


def dunes():
    a = mix((236, 226, 211), (214, 196, 174), y ** 1.3); tone = [(224, 206, 182), (206, 181, 152), (186, 155, 124), (150, 120, 95), (96, 77, 64)]
    for i, c in enumerate(tone):
        line = .42 + .125 * i + .085 * wave(20 + i); d = y - line[None]; inside = np.clip(d * H / 1.5 + .5, 0, 1); shade = np.exp(-np.maximum(d, 0) * 7); col = mix(np.array(c) * .9, np.minimum(np.array(c) * 1.1, 250), shade); a = a * (1 - inside[..., None]) + col * inside[..., None]
    return a


def rings():
    a = mix((44, 58, 64), (22, 30, 35), np.hypot(x - .3, y - .2).clip(0, 1)); d = np.hypot((x - .74) * W / H, y - .58)
    for k in range(9): r = .1 + .085 * k; a = a + np.exp(-((d - r) / .0016) ** 2)[..., None] * np.array([150, 138, 112]) * (1 - .095 * k) + (np.clip((r - d) * 40, 0, 1) * 3.2)[..., None]
    return a


def mist():
    a = mix((196, 208, 214), (238, 232, 222), y ** .8)
    for i, c in enumerate([(178, 192, 199), (146, 166, 174), (110, 134, 143), (74, 99, 108), (42, 62, 70)]):
        ridge = .38 + .12 * i + .05 * wave(50 + i, 4) + .012 * wave(80 + i, 14); d = y - ridge[None]; inside = np.clip(d * H / 1.5 + .5, 0, 1); a = a * (1 - inside[..., None]) + mix(c, (206, 213, 214), np.clip(d * 4.2, 0, .62)) * inside[..., None]
    return a


def wall():
    """For the big screens: folded sheets of light with fine lines along the folds, sharp when one stands close."""
    a = mix((28, 66, 72), (18, 44, 50), y); X = x[0]; g = np.random.default_rng(91)
    sheets = [((58, 112, 114), .30, .10, 1.0, .0), ((104, 152, 148), .42, .13, 1.25, 1.1), ((196, 184, 160), .55, .11, .9, 2.3), ((226, 216, 198), .66, .09, 1.35, 3.4), ((82, 128, 128), .80, .10, 1.1, 4.6)]
    for c, m, amp, f, ph in sheets:
        top = m + amp * np.sin(6.3 * f * X * .8 + ph) + .03 * np.sin(6.3 * 2.1 * X + ph * 2); low = top + .16 + .13 * np.sin(6.3 * .55 * f * X + ph * 1.7)
        t = (y - top[None]) / np.maximum(low - top, .02)[None]; d = np.minimum(y - top[None], low[None] - y); inside = np.clip(d * H / 1.5 + .5, 0, 1); glow = .30 + .70 * np.exp(-np.clip(t, 0, 1) * 2.6)
        shade = np.exp(-np.clip(y - low[None], 0, 1) * 26) * (y > low[None]) * .38; a = a * (1 - shade[..., None]); fine = np.abs(((t * 26) % 1) - .5) * 2; line = np.clip((fine - .86) / .14, 0, 1) * .20 * np.clip(1 - t, 0, 1)
        col = np.minimum(np.array(c, float) * (glow + line)[..., None] * 1.12, 246); a = a * (1 - (inside * .93)[..., None]) + col * (inside * .93)[..., None]
    g = a @ np.array([.2126, .7152, .0722]); return np.clip(g[..., None] + (a - g[..., None]) * .55, 0, 255) * np.array([1.02, 1., .965])      # calm: little colour


for n, f in (("dunes", dunes), ("rings", rings), ("mist", mist), ("wall", wall)):
    a = f() + gaussian_filter(rng.normal(0, 1, (H, W)), .7)[..., None] * 1.1; a = np.clip(a, 0, 255); Image.fromarray(a.astype(np.uint8)).resize((1920, 1080) if n == "wall" else (1600, 900), Image.LANCZOS).save(f"{R}screen_{n}.jpg", quality=93)
    s = a / 255; l = np.where(s <= .04045, s / 12.92, ((s + .055) / 1.055) ** 2.4).mean((0, 1)); print(n, l.round(4).tolist(), "#%02X%02X%02X" % tuple(int(round(255 * (1.055 * v ** (1 / 2.4) - .055))) for v in l))
