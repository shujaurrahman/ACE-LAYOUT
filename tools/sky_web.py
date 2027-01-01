"""Sky pictures for the browser: assets/sky/*.exr -> web/data/sky/*.exr (only the band of the sky that a window can show, TOP to LOW degrees, first row on top) and sky.json with the light the whole sky gives (same formula as _sky_light in office_lib.py).
/Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13 tools/sky_web.py"""
import json, math, os, re
import numpy as np, OpenEXR

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, "web/data/sky"); TOP, LOW = 52, -38


def read_hdr(file):
    b = open(file, "rb").read(); m = re.search(rb"\n\n-Y (\d+) \+X (\d+)\n", b); h, w = int(m[1]), int(m[2]); p = m.end(); out = np.empty((h, w, 4), np.uint8)
    for y in range(h):
        assert b[p] == 2 and b[p + 1] == 2 and (b[p + 2] << 8 | b[p + 3]) == w, "old RGBE form"; p += 4
        for c in range(4):
            x = 0
            while x < w:
                n = b[p]; p += 1
                if n > 128: out[y, x:x + n - 128, c] = b[p]; p += 1; x += n - 128
                else: out[y, x:x + n, c] = np.frombuffer(b, np.uint8, n, p); p += n; x += n
    e = out[..., 3].astype(np.int32); return out[..., :3] * np.where(e > 0, np.ldexp(1., e - 136), 0.)[..., None]


def read_exr(file): return np.asarray(OpenEXR.File(file).channels()["RGB"].pixels, np.float32)


def main():
    os.makedirs(OUT, exist_ok=True); info = {}
    for name in ("day", "sunset", "night"):
        a = read_exr(os.path.join(ROOT, f"assets/sky/{name}.exr")); h, w = a.shape[:2]
        th = math.pi / 2 - (np.arange(h) + .5) / h * math.pi; up = th > 0
        E = (a[up].mean(1) * (np.sin(th[up]) * np.cos(th[up]))[:, None]).sum(0) * 2 * math.pi * math.pi / h; mean = float(E @ [.2126, .7152, .0722])
        r0, r1 = round((90 - TOP) / 180 * h), round((90 - LOW) / 180 * h); b = a[r0:r1]
        b = b[:len(b) // 2 * 2]
        if name == 'day':                                                                                             # the land is photographed through haze: a little more local contrast, as every photographer gives it
            k = np.clip((math.radians(9) - th[r0:r0 + len(b)]) / math.radians(6), 0, 1)[:, None, None]; g = np.log(np.maximum(b, 1e-4)); n = lambda v, r: sum(np.roll(v, i, 1) for i in range(-r, r + 1)) / (2 * r + 1); m = lambda v, r: sum(np.take(v, np.clip(np.arange(len(v)) + i, 0, len(v) - 1), 0) for i in range(-r, r + 1)) / (2 * r + 1)
            b = np.exp(g + k * (.55 * (g - n(m(g, 1), 1)) + .30 * (g - n(m(g, 12), 12)))).astype(np.float32)
            y = (b @ np.array([.2126, .7152, .0722], np.float32))[..., None]; green = np.clip((b[..., 1:2] - np.maximum(b[..., :1], b[..., 2:3])) / np.maximum(y, 1e-4) * 4, 0, 1); b = b + (y * np.array([1.06, 1., .94], np.float32) - b) * (.38 * green)      # trees near the house: less loud, as in the haze of a city
        s = (b[::2, ::2] + b[1::2, ::2] + b[::2, 1::2] + b[1::2, 1::2]) / 4; f = os.path.join(OUT, name + ".exr")
        for p, q in ((f, b), (os.path.join(OUT, name + "_small.exr"), s)): OpenEXR.File({"compression": OpenEXR.DWAA_COMPRESSION, "type": OpenEXR.scanlineimage, "dwaCompressionLevel": 320. if q.shape[1] > 4096 else 150.}, {"RGB": np.ascontiguousarray(q.astype(np.float16))}).write(p)
        info[name] = {"file": f"sky/{name}.exr", "small": f"sky/{name}_small.exr", "mean": mean, "band": [r0 / h, len(b) / h], "bytes": os.path.getsize(f)}; print(name, (w, h), "->", b.shape[1::-1], f"mean light {mean:.4f}, largest {b.max():.1f}, {os.path.getsize(f) / 1024:.0f} KB")
    json.dump(info, open(os.path.join(OUT, "sky.json"), "w"), indent=1); print("SKY OK")


if __name__ == "__main__": main()
