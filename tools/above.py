"""Test 5, second half: does the browser view from above match the drawing?
    .venv/bin/python -W ignore tools/above.py OUTDIR            (OUTDIR/above.png and above.json come from web/tests/above.test.mjs)
A  every drawn wall, glass line, column, shaft, door opening and piece of furniture: along each free side the mean profile across the side
   is taken from the picture (120 mm to both sides); its steep places are the real edges. Reported: distance of the nearest clear one from the drawn edge
   (not the steepest one: walls are 75 to 125 mm thick, their other face often has the stronger contrast).
B  the lines of the PDF itself: the picture is cut into tiles of 5.2 m; for each tile the shift is searched at which the lines lie best on the edges.
C  the 91 seats: place of each chair in the browser against its drawn centre.
Control: the same measurement with a drawing that is shifted by 100 mm must fail, or the test would prove nothing.
Limits, fixed before the first run: A median 10 mm, 90 % within 30 mm; B every tile within 30 mm; C 60 mm, as in the layout gate."""
import json, sys
import numpy as np
from PIL import Image, ImageFilter
from scipy import ndimage as nd, signal
CUT, REACH = 2690, 150
out = sys.argv[1]; view = json.load(open(f"{out}/above.json")); pic = np.asarray(Image.open(f"{out}/above.png").convert("RGB"), np.float32); H, W = pic.shape[:2]
M = np.array(view["matrix"]).reshape(4, 4).T; plan = json.load(open("plan/ace_plan.json")); placed = json.load(open("build/placed.json")); assert (W, H) == (view["width"], view["height"]), "picture has another size"


def pixel(x, y, z):  # plan mm -> pixel
    x, y, z = np.broadcast_arrays(np.asarray(x, float), np.asarray(y, float), np.asarray(z, float)); q = M @ np.stack([x.ravel() / 1000, z.ravel() / 1000, y.ravel() / 1000, np.ones(x.size)]); u, v = q[0] / q[3], q[1] / q[3]
    return ((u + 1) / 2 * W - .5).reshape(x.shape), ((1 - v) / 2 * H - .5).reshape(x.shape)


def look(x, y, z):
    u, v = pixel(x, y, z); return np.stack([nd.map_coordinates(pic[..., k], [v, u], order=1, mode="nearest") for k in range(3)], -1)


def top(i, high=CUT):
    for k in (i, i + "_DESK", i + "-DESK"):
        if k in placed: return min(placed[k]["z"][1], CUT)
    return high


items = [(w["id"], "walls", w["rect"], CUT) for w in plan["walls"]] + [(g["id"], "glass", g["rect"], top(g["id"])) for g in plan["glass_partitions_75"]]
items += [(f"COL{i + 1}", "columns", r if isinstance(r, list) else r["rect"], CUT) for i, r in enumerate(plan["columns_600x600"])] + [(s["id"], "shafts", s.get("outer") or s.get("rect"), CUT) for s in plan["shafts_closed"] if s.get("outer") or s.get("rect")]
for f in plan["furniture"]:
    r = f.get("rect") or f.get("desk")
    if r: items.append((f["id"], "furniture", r, top(f["id"], None)))
items = [i for i in items if i[3]]; box = np.array([i[2] for i in items], float); high = np.array([i[3] for i in items], float)
solid = [s["inner"] for s in plan["shafts_closed"] if "inner" in s] + [l["car"] for l in plan["lift_doors"]]; box = np.vstack([box, solid]); high = np.r_[high, [CUT] * len(solid)]  # closed shafts are filled with the colour of the walls: no edge to be seen there


def sides(dx=0, dy=0):
    """(item, kind, side, offset in mm of the nearest clear edge, size of the step in codes)"""
    t = np.arange(-REACH, REACH + 1, 2.5); found = []
    for n, (i, k, r, z) in enumerate(items):
        x0, y0, x1, y1 = np.array(r, float) + [dx, dy, dx, dy]
        for s, (a, b, nx, ny) in {"W": ((x0, y0), (x0, y1), -1, 0), "E": ((x1, y0), (x1, y1), 1, 0), "N": ((x0, y0), (x1, y0), 0, -1), "S": ((x0, y1), (x1, y1), 0, 1)}.items():
            L = np.hypot(b[0] - a[0], b[1] - a[1]); q = np.arange(25, L - 24, 10.) if L > 120 else np.array([L / 2]); x = a[0] + (b[0] - a[0]) * q / L; y = a[1] + (b[1] - a[1]) * q / L
            free = np.ones(len(q), bool)  # not where a neighbour of the same or a greater height continues the piece: there is no edge
            for d in (12, 45): free &= ~((x[:, None] + nx * d >= box[:, 0]) & (x[:, None] + nx * d <= box[:, 2]) & (y[:, None] + ny * d >= box[:, 1]) & (y[:, None] + ny * d <= box[:, 3]) & (high >= z - 60) & (np.arange(len(box)) != n)).any(1)
            inside = ((x[:, None] - nx * 12 >= box[:, 0]) & (x[:, None] - nx * 12 <= box[:, 2]) & (y[:, None] - ny * 12 >= box[:, 1]) & (y[:, None] - ny * 12 <= box[:, 3]) & (high > z + 60) & (np.arange(len(box)) != n)).any(1); free &= ~inside
            if free.sum() < min(12, len(q)): continue
            p = look(x[free][:, None] + nx * t, y[free][:, None] + ny * t, z); p = np.median(p, 0) if free.sum() > 30 else p.mean(0); g = np.abs(nd.gaussian_filter1d(p, 2.2, axis=0, order=1)).sum(-1) / 2.5
            g[np.abs(t) > 120] = 0; top_ = g.max(); peaks = signal.find_peaks(g, height=.22 * top_, prominence=.15 * top_)[0]; j = peaks[np.argmin(np.abs(t[peaks]))] if len(peaks) else int(np.argmax(g)); lo, hi = max(j - 8, 0), min(j + 8, len(t) - 1); step = np.abs(p[hi] - p[lo]).max(); found.append((i, k, s, float(t[j]), float(step)))
    return found


def report(f, name, show=True):
    clear = [q for q in f if q[4] >= 4]; d = np.array([abs(q[3]) for q in clear]); med, p90 = np.median(d), np.percentile(d, 90)
    if show:
        for k in ("walls", "columns", "shafts", "glass", "furniture"):
            e = np.array([abs(q[3]) for q in clear if q[1] == k]); a = sum(q[1] == k for q in f)
            if len(e): print(f"   {k:10} sides {a:4}, with a clear edge {len(e):4}, median {np.median(e):5.1f} mm, 90 % {np.percentile(e, 90):5.1f} mm, within 30 mm {(e <= 30).mean() * 100:5.1f} %")
    print(f"{name}: {len(clear)} clear edges of {len(f)}, median {med:.1f} mm, 90 % within {p90:.1f} mm, within 30 mm {(d <= 30).mean() * 100:.1f} %"); return med <= 10 and p90 <= 30, clear


def drawing():  # the PDF's lines, resampled to the pixels of the picture at the height of the cut
    m = json.load(open("web/data/plan.json"))["map"]; im = np.asarray(Image.open(f"web/data/{m['file']}").convert("L"), np.float32); x0, y0, x1, y1 = np.array(m["rect"]) * 1000; h, w = im.shape
    c = np.array(pixel([0, 10000, 0], [0, 0, 10000], CUT)); A = np.array([[c[0, 1] - c[0, 0], c[0, 2] - c[0, 0]], [c[1, 1] - c[1, 0], c[1, 2] - c[1, 0]]]) / 10000; B = np.linalg.inv(A); v, u = np.mgrid[:H, :W]; x = B[0, 0] * (u - c[0, 0]) + B[0, 1] * (v - c[1, 0]); y = B[1, 0] * (u - c[0, 0]) + B[1, 1] * (v - c[1, 0])
    return nd.map_coordinates(nd.gaussian_filter(im, .8), [(y - y0) / (y1 - y0) * h - .5, (x - x0) / (x1 - x0) * w - .5], order=1, mode="constant", cval=255), x, y


def tiles(ink, size=5200, far=300):
    mm = view["mm"]; n = int(far / mm); g = np.sqrt(sum(nd.sobel(nd.gaussian_filter(pic[..., k], .8), a) ** 2 for k in range(3) for a in (0, 1))); g = np.minimum(g, np.percentile(g, 97)); g = nd.gaussian_filter(g, .8); g -= nd.gaussian_filter(g, 8); ink = ink - nd.gaussian_filter(ink, 8); q = int(size / mm); res = []
    for j in range(0, H - q // 2, q):
        for i in range(0, W - q // 2, q):
            a = ink[max(j, n):min(j + q, H - n), max(i, n):min(i + q, W - n)]
            if a.size < q * q / 4 or (a > 60).mean() < .01: continue
            J, I = max(j, n), max(i, n); b = g[J - n:J + a.shape[0] + n, I - n:I + a.shape[1] + n]; a = a - a.mean(); c = signal.fftconvolve(b - b.mean(), a[::-1, ::-1], mode="valid"); v, u = np.unravel_index(np.argmax(c), c.shape); z = (c.max() - c.mean()) / c.std(); away = np.hypot(*(np.mgrid[:c.shape[0], :c.shape[1]] - np.array([v, u])[:, None, None])) > 6; second = c[away].max() / c.max()
            res.append((i, j, (u - n) * mm, (v - n) * mm, z, second))
    return res


f = sides(); okA, clear = report(f, "A edges against the plan"); worst = sorted((q for q in clear if abs(q[3]) > 30), key=lambda q: -abs(q[3])); print("   over 30 mm:", ", ".join(f"{q[0]}/{q[2]} {q[3]:+.0f}" for q in worst[:24]), "..." if len(worst) > 24 else "")
okK = not report(sides(100, 100), "  control, drawing shifted by 100 mm", False)[0]
ink, X, Y = drawing(); dark = 255 - ink; res = tiles(dark); d = np.array([np.hypot(r[2], r[3]) for r in res]); okB = len(d) >= 16 and d.max() <= 30
print(f"B lines of the PDF: {len(res)} tiles, median shift {np.median(d):.0f} mm, largest {d.max():.0f} mm, mean x {np.mean([r[2] for r in res]):+.1f} y {np.mean([r[3] for r in res]):+.1f} mm"); [print(f"   tile at pixel {r[0]},{r[1]}: {r[2]:+.0f} {r[3]:+.0f} mm, sharpness {r[4]:.1f}, second best place {r[5]:.2f}") for r in res if np.hypot(r[2], r[3]) > 30]
seats = {s["id"]: s for s in (view["seats"] or [])}; e = [(i["id"], float(np.hypot(seats[i["id"]]["at"][0] * 1000 - c[0], seats[i["id"]]["at"][2] * 1000 - c[1]))) for i in plan["furniture"] for c in [i.get("center") or i.get("chair_center")] if c and i["id"] in seats]
e += [(i["id"] + "_CHAIR", float(np.hypot(seats[k]["at"][0] * 1000 - i["chair_center"][0], seats[k]["at"][2] * 1000 - i["chair_center"][1]))) for i in plan["furniture"] if "chair_center" in i for k in (i["id"] + "_CHAIR", i["id"] + "-CHAIR") if k in seats]
okC = bool(e) and max(v for _, v in e) <= 60; print(f"C seats with a drawn centre: {len(e)} of {len(seats)}, median {np.median([v for _, v in e]) if e else -1:.1f} mm, largest {max(e, key=lambda q: q[1]) if e else None}")
a = (dark / 255).clip(0, 1)[..., None] ** .8; g = pic.mean(-1, keepdims=True); soft = (pic * .55 + g * .45) * .8 + 51; over = soft * (1 - a) + np.array([200., 0, 90]) * a; Image.fromarray(over.round().astype(np.uint8)).save(f"{out}/overlay.jpg", quality=90)
print(f"control {'fails as it must' if okK else 'PASSES: the test proves nothing'}; picture with the drawing laid over it: {out}/overlay.jpg"); ok = okA and okB and okC and okK; print("ABOVE", "PASS" if ok else "FAIL"); sys.exit(0 if ok else 1)
