"""The view out of the windows: assets/hdri (free CC0 panoramas) -> assets/sky/day.exr, sunset.exr, night.exr (4096 x 2048, first row zenith, left edge west, then north, east, south).
  /Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13 tools/sky_make.py          # then tools/sky_web.py for the browser
A photographed hill view with clouds, haze and tree crowns is laid round the building: its good parts in front of the north, east and south windows, the rest to the west, where there is none.
No recognisable building. Sunset and night use other skies behind the same horizon, so the three states blend into each other."""
import os, sys
import numpy as np, OpenEXR
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, "tools"))
from sky_web import read_hdr
ONLY = next((a[7:].split(",") for a in sys.argv if a.startswith("--only=")), ["day", "sunset", "night"]); W = next((int(a[4:]) for a in sys.argv if a.startswith("--w=")), 4096); H = W // 2; K = W / 4096        # the day is made with --w=8192 --only=day
D = W / 360; EL = 90 - (np.arange(H) + .5) / H * 180; AZ = (np.arange(W) + .5) / W * 360; LUM = np.array([.2126, .7152, .0722], np.float32)
# from (degrees in the finished picture: west 0, north 90, east 180, south 270), what stands there in the photograph, 1 or -1 = mirrored
PIECES = [(5, 168, -1), (108, 65, 1), (211, 168, -1), (314, 65, 1)]        # the wide view from above on all sides; mirrored where two pieces meet, the one open joint lies in the west, where no window is
# parts of the photograph laid over others: (from, to, top, bottom) in degrees, then how far away the cover is taken from
COVER = [((66, 103, -5.2, -19.), (38, 0.)), ((62, 184, -12.2, -40.), (9, 6.6)), ((298.6, 304.4, -6.4, -13.5), (-6.2, 0.)), ((331, 342, .8, -18.), (-12.5, 0.)), ((231, 238, -5., -14.), (9., 0.))]


def smooth(a, b, x): t = np.clip((x - a) / (b - a), 0, 1); return t * t * (3 - 2 * t)
def blur(a, s):
    """Soft copy, s in texels, round in azimuth."""
    r = int(3 * s); k = np.exp(-.5 * (np.arange(-r, r + 1) / s) ** 2); k /= k.sum(); f = np.fft.rfft(a, axis=1); g = np.zeros(a.shape[1]); g[:r + 1] = k[r:]; g[-r:] = k[:r]
    a = np.fft.irfft(f * np.fft.rfft(g).reshape((1, -1) + (1,) * (a.ndim - 2)), a.shape[1], axis=1); p = np.pad(a, [(r, r)] + [(0, 0)] * (a.ndim - 1), mode="edge"); c = np.zeros_like(a)
    for i, w in enumerate(k): c += w * p[i:i + a.shape[0]]
    return c.astype(np.float32)


def photo():
    a = read_hdr(os.path.join(ROOT, "assets/hdri/outside_8k.hdr" if W == 8192 else "assets/hdri/outside_4k.hdr")).astype(np.float32); assert a.shape == (H, W, 3)
    for (u, v, top, low), (du, dv) in COVER:
        m = (smooth(u - .8, u + .8, AZ) * (1 - smooth(v - .8, v + .8, AZ)))[None] * ((1 - smooth(top - .5, top + .5, EL)) * smooth(low - .5, low + .5, EL))[:, None]; rows = np.clip(np.arange(H) - int(round(dv * D)), 0, H - 1)
        b = np.roll(a[rows], -int(round(du * D)), axis=1); a = a + (b - a) * m[..., None].astype(np.float32)
    return a


def around(a):
    """The pieces side by side; they melt into each other over 4 degrees at the trees and over up to 30 degrees high in the sky."""
    w = (4 + 26 * smooth(3, 32, EL))[:, None]; out = np.zeros_like(a)
    for i, (at, src, side) in enumerate(PIECES):
        nxt = PIECES[(i + 1) % len(PIECES)][0]; span = (nxt - at) % 360; x = (AZ - at + 40) % 360 - 40                                # degrees after the start of the piece
        k = np.clip((x[None] + w / 2) / w, 0, 1) * np.clip((span + w / 2 - x[None]) / w, 0, 1); k = k * k * (3 - 2 * k)
        c = np.roll(a if side > 0 else a[:, ::-1], int(round(((at - src) if side > 0 else (at - 360 + src)) * D)), axis=1); out += c * k[..., None].astype(np.float32); n = k if i == 0 else n + k
    return out / n[..., None].astype(np.float32)


def land(a):
    """1 = ground and trees, 0 = sky. Leaves are greener and darker than the sky behind them."""
    L = a @ LUM; ref = np.percentile(L[(EL > 2) & (EL < 14)], 60, axis=0); ref = blur(ref[None].astype(np.float32).repeat(1, 0), 60 * K)[0]; r = L / ref[None]; green = a[..., 1] / np.maximum(a[..., 2], 1e-5)
    m = 1 - smooth(.44, .74, r - .22 * (green - 1)); m = np.where((EL > 24)[:, None], 0, m); m = np.maximum(m, (1 - smooth(-.55, -.05, EL))[:, None]); return m.astype(np.float32)


def save(name, a):
    f = os.path.join(ROOT, f"assets/sky/{name}.exr"); OpenEXR.File({"compression": OpenEXR.DWAA_COMPRESSION, "type": OpenEXR.scanlineimage, "dwaCompressionLevel": 30.}, {"RGB": np.ascontiguousarray(np.maximum(a, 0).astype(np.float16))}).write(f)
    L = a @ LUM; b = lambda u, v: np.percentile(L[(EL > u) & (EL < v)], (5, 50, 95)).round(3); print(name, f"{os.path.getsize(f) / 1e6:.1f} MB", "sky 3..20 deg", b(3, 20), "below", b(-12, -2))


def main():
    a = around(photo()); m = land(a); L = a @ LUM; sky = float(np.percentile(L[(EL > 3) & (EL < 20)], 60)); a = a / sky                       # sky behind the trees = 1
    far = np.where(EL < 0, np.exp(-np.abs(EL) / 2.6), np.exp(-np.abs(EL) / 7.)).astype(np.float32)[:, None, None]                            # the nearer to the horizon the farther away
    hz = blur((a * (1 - m[..., None])).astype(np.float32), 90 * K) / np.maximum(blur(1 - m, 90 * K), .02)[..., None]                               # colour of the air, taken from the sky itself
    tall = (m * ((EL > .35) & (EL < 9))[:, None]).max(0); near = blur(smooth(.35, .8, tall)[None].astype(np.float32), 1.2 * D)[:1]; near = near * .85; fog = far * (1 - near[..., None])             # a tree that rises above the horizon stands near: no haze in front of it
    row = np.searchsorted(-EL, -2.5); air = np.where((EL < 2.5)[:, None, None], hz[row][None], hz)
    grey = np.array([.97, 1., 1.05], np.float32); lum = (a @ LUM)[..., None]
    # day: a sunny morning. White clouds with body, blue between them, a wide glow round the sun, hills with light and shade; haze only far away
    low = np.exp(-np.maximum(EL, 0) / 8.)[:, None, None].astype(np.float32); soft = blur(lum[..., 0], 2 * K)[..., None]; cloud = smooth(.74, 1.16, soft).astype(np.float32); blue = np.array([.10, .36, .88], np.float32) * (1 - low) + np.array([.50, .76, 1.04], np.float32) * low
    up, turn = np.radians(EL)[:, None], np.radians(AZ - 210)[None]; d = np.degrees(np.arccos(np.clip(np.sin(up) * np.sin(np.radians(25)) + np.cos(up) * np.cos(np.radians(25)) * np.cos(turn), -1, 1)))[..., None].astype(np.float32); glow = .55 * np.exp(-d / 16) + .35 * np.exp(-d / 45)
    white = np.array([1.16, 1.15, 1.13], np.float32) * (lum / .95).clip(.3, 1.6) ** .9; s = blue * (1 - cloud) + white * cloud; s = s * (1 + .35 * glow) + glow * np.array([.62, .56, .46], np.float32) * .8
    g = lum + (a - lum) * 1.2; g = 1.75 * g * (lum / .30).clip(.05, 3) ** .30 * np.array([1.07, 1.02, .86], np.float32)
    day = s * (1 - m[..., None]) + g * m[..., None]; veil = (.015 + .30 * fog ** 1.5) * m[..., None] + .10 * far * (1 - m[..., None]); day = day * (1 - veil) + air * np.array([.99, 1., 1.02], np.float32) * veil
    os.makedirs(os.path.join(ROOT, "assets/sky"), exist_ok=True); "day" in ONLY and save("day", day)
    # sunset and night: another sky behind the same trees
    for name, file, turn, dim, tint, v in (("sunset", "sunset_low_sun_4k.hdr", None, .30, (1.06, .97, .93), .30), ("night", "early_night_4k.hdr", None, .16, (.72, .9, 1.25), .22)):
        if name not in ONLY: continue
        b = read_hdr(os.path.join(ROOT, "assets/hdri", file)).astype(np.float32); Lb = blur(b, 12) @ LUM; i = Lb[(EL > -2) & (EL < 30)].max(0).argmax(); b = np.roll(b, int(round(333 * D)) - int(i), axis=1)      # its brightest side to the west-south-west
        b = np.minimum(b, np.percentile(b @ LUM, 99.7) * 2.5); ref = float(np.percentile((b @ LUM)[(EL > 3) & (EL < 20)], 50)); b = b / ref; r2 = np.searchsorted(-EL, -3.); ha = blur(b, 70)[r2][None]; b = np.where((EL < 1.)[:, None, None], ha, b)
        if name == "sunset": w = np.exp(-np.maximum(EL - 1, 0) / 9.)[:, None, None].astype(np.float32); b = b * (1 + w * np.array([.22, -.03, -.22], np.float32)); ha = ha * np.array([1.16, .98, .84], np.float32)
        g = (lum + (a - lum) * .7) * dim * np.array(tint, np.float32); veil = ((.05 + v * fog) * m[..., None]); out = b * (1 - m[..., None]) + (g * (1 - veil) + ha * .8 * veil) * m[..., None]
        if name == "night": out = out + lights(m)
        save(name, out)


def lights(m):
    """Windows and street lamps of a city far away: small warm and cool points, no shapes."""
    r = np.random.default_rng(11); n = 5200; az = r.uniform(0, 360, n); el = -.12 - r.gamma(1.2, .85, n); big = r.uniform(size=n) < .05; c = np.zeros((H, W, 3), np.float32); dens = .35 + .65 * np.sin(np.radians(az * 3 + 40)) ** 2; k = r.uniform(size=n) < dens
    for u, e, b in zip(az[k], el[k], big[k]):
        if e < -7: continue
        x, y = u * D, (90 - e) * D; s = .5 + (.16 if b else 0); i, j = int(y), int(x); q = 4; yy, xx = np.mgrid[i - q:i + q + 1, j - q:j + q + 1]; g = np.exp(-.5 * ((yy + .5 - y) ** 2 + (xx + .5 - x) ** 2) / s ** 2)
        col = np.array([(1, .62, .3), (1, .78, .5), (.86, .93, 1.)][r.choice(3, p=(.5, .35, .15))], np.float32); c[yy, xx % W] += (g * (r.lognormal(.75, .75) * (2. if b else 1) * np.exp(e * .16)))[..., None] * col
    return c * (.25 + .75 * m[..., None])


if __name__ == "__main__": main()
