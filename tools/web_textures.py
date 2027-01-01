"""Pictures for the browser: per material one colour map and one map with normal x, normal y and roughness ("nr").

.venv/bin/python -W ignore tools/web_textures.py [--all]      (--all makes also materials the scene does not use yet)
Reads build/soup.json (materials in use), writes web/data/tex/*.avif|webp and web/data/tex/tex.json:
  {"color": {source: {file,w,h,bytes}}, "nr": {"normal|rough": {...}}, "cover": {source: {...}}}
Colour maps are sRGB, nr and cover are plain numbers. Made once, then only again when a source or a size changes.
"""
import hashlib, json, os, sys, time
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path
import numpy as np
from PIL import Image
from scipy import ndimage

Image.MAX_IMAGE_PIXELS = None
ROOT = Path(__file__).resolve().parents[1]
OUT = ROOT / "web/data/tex"
OUT.mkdir(parents=True, exist_ok=True)

# longest side in the browser; the first word that is part of the source path counts
SIZE = [("limestone/", 2048), ("veneer", (2048, 1024)), ("color_vein", (2048, 1368)), ("_vein", (2048, 1368)), ("stone_slab_b", 1536), ("rug/", 1536), ("stone_tile", 1536), ("art/art_1", 2048), ("art/art_", 1536), ("art/screen", 1024), ("pachira_aquatica_01_leaves", 1536), ("calathea", 1536), ("plants/", 1024), ("props/", 768), ("brushed_metal", 1024), ("mesh_fabric", 256), ("glass_band", 2048)]
QUALITY = [("art/", 84), ("limestone/", 74), ("_leaves", 76), ("plants/", 72), ("props/", 74)]


def rule(table, src, other):
    return next((v for k, v in table if k in src), other)


def small(a, size):
    """Mean over the area, in linear numbers. a: float (h, w, c)."""
    h, w = a.shape[:2]
    if isinstance(size, int):
        size = (size, max(8, round(size * h / w / 8) * 8)) if w >= h else (max(8, round(size * w / h / 8) * 8), size)
    W, H = min(size[0], w), min(size[1], h)
    if (W, H) == (w, h):
        return a
    return np.stack([np.asarray(Image.fromarray(a[..., i].astype(np.float32), "F").resize((W, H), Image.BOX if w % W == 0 and h % H == 0 else Image.LANCZOS, reducing_gap=None)) for i in range(a.shape[2])], 2)


lin = lambda c: np.where(c <= .04045, c / 12.92, ((c + .055) / 1.055) ** 2.4)
srgb = lambda c: np.where(c <= .0031308, c * 12.92, 1.055 * np.clip(c, 0, None) ** (1 / 2.4) - .055)
to8 = lambda a: np.clip(np.round(a * 255), 0, 255).astype(np.uint8)


def read(src, mode):
    return np.asarray(Image.open(ROOT / src).convert(mode), dtype=np.float32) / 255


def color(src):
    im = Image.open(ROOT / src)
    size = rule(SIZE, src, 1024)
    if im.mode == "RGBA":                                   # leaves: spread the leaf colour over the empty part, else pale rims appear
        a = read(src, "RGBA")
        hole = a[..., 3] < .6
        if hole.any() and not hole.all():
            _, (iy, ix) = ndimage.distance_transform_edt(hole, return_indices=True)
            a[..., :3] = a[iy, ix, :3]
        c = small(np.concatenate([lin(a[..., :3]), a[..., 3:]], 2), size)
        return np.concatenate([srgb(c[..., :3]), c[..., 3:]], 2)
    return srgb(small(lin(read(src, "RGB")), size))


def normal_rough(n, r):
    size = rule(SIZE, n or r, 1024)
    if n:
        v = read(n, "RGB") * 2 - 1
        v[..., 2] = np.maximum(v[..., 2], .05)
        v /= np.linalg.norm(v, axis=2, keepdims=True)
        s = small(v, size)
        long = np.clip(np.linalg.norm(s, axis=2, keepdims=True), .3, 1)
        s /= long
    if r:
        g = small(read(r, "RGB")[..., 1:2], size)
        if n and g.shape != s[..., :1].shape:
            g = np.asarray(Image.fromarray(g[..., 0], "F").resize((s.shape[1], s.shape[0]), Image.BILINEAR))[..., None]
    if not n:
        s, long = np.zeros(g.shape[:2] + (3,), np.float32), 1
    if not r:
        g = np.ones(s.shape[:2] + (1,), np.float32)
    return np.concatenate([s[..., :2] * .5 + .5, g], 2)


def save(name, a, q, flat=False):
    im = Image.fromarray(to8(a) if a.ndim == 3 and a.shape[2] > 1 else to8(a).reshape(a.shape[:2]))
    if flat:
        f = OUT / (name + ".webp")
        im.save(f, "WEBP", lossless=True, method=5)
    else:
        f = OUT / (name + ".avif")
        im.save(f, "AVIF", quality=q, subsampling="4:4:4" if name.endswith("_nr") else "4:2:0", speed=6, max_threads=2)
    return {"file": "tex/" + f.name, "w": im.width, "h": im.height, "bytes": f.stat().st_size}


def nice(src):
    p = Path(src)
    head = p.parent.parent.name if p.parent.name == "textures" else p.parent.name
    return (head + "_" + p.stem).replace("_2k", "").replace("_rgba", "").replace("art_art", "art").lower()


def main():
    made = {}
    for f in ("model/materials.json", "model/materials_plants.json"):
        made.update({k: v for k, v in json.loads((ROOT / f).read_text()).items() if isinstance(v, dict) and "color" in v or isinstance(v, dict) and "map" in v})
    if "--all" not in sys.argv:
        use = json.loads((ROOT / "build/soup.json").read_text())["made"]
        made = {k: v for k, v in use.items()}
    jobs = {}
    for m in made.values():
        if m.get("map"):
            jobs[("color", m["map"])] = nice(m["map"])
        if m.get("normal") or m.get("rough_map"):
            n, r = m.get("normal") or "", m.get("rough_map") or ""
            jobs[("nr", n + "|" + r)] = nice(n or r) + ("" if r or not n else "x") + "_nr"
        if m.get("alpha_map"):
            jobs[("cover", m["alpha_map"])] = nice(m["alpha_map"]) + "_cover"
    old = json.loads((OUT / "tex.json").read_text()) if (OUT / "tex.json").exists() else {}
    out = {"color": {}, "nr": {}, "cover": {}}

    def one(job):
        (kind, src), name = job
        q = rule(QUALITY, src, 72 if kind == "color" else 66)
        mark = hashlib.sha1(repr([(s, os.path.getmtime(ROOT / s)) for s in src.split("|") if s] + [rule(SIZE, src, 1024), q, name, 3]).encode()).hexdigest()[:12]
        was = old.get(kind, {}).get(src)
        if was and was.get("mark") == mark and (ROOT / "web/data" / was["file"]).exists():
            return kind, src, was, False
        if kind == "color":
            d = save(name, color(src), q)
        elif kind == "nr":
            d = save(name, normal_rough(*src.split("|")), q)
        else:
            d = save(name, small(read(src, "L")[..., None], rule(SIZE, src, 1024)), 90, flat=True)
        return kind, src, dict(d, mark=mark), True

    t, new = time.time(), 0
    with ThreadPoolExecutor(4) as pool:
        for kind, src, d, fresh in pool.map(one, jobs.items()):
            out[kind][src] = d
            new += fresh
    (OUT / "tex.json").write_text(json.dumps(out, indent=1))
    keep = {Path(d["file"]).name for k in out.values() for d in k.values()} | {"tex.json"}
    for f in OUT.iterdir():
        if f.name not in keep:
            f.unlink()
    size = sum(d["bytes"] for k in out.values() for d in k.values())
    gpu = sum(d["w"] * d["h"] * 4 * 4 / 3 for k in out.values() for d in k.values())
    big = sorted(((d["bytes"], d["file"]) for k in out.values() for d in k.values()), reverse=True)[:6]
    print(f"TEXTURES OK {sum(map(len, out.values()))} files ({new} new, {time.time() - t:.0f} s), {size / 1e6:.1f} MB, {gpu / 1e6:.0f} MB on the GPU; biggest " + ", ".join(f"{f[4:]} {b / 1e6:.2f}" for b, f in big))


main()
