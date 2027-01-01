"""What stands at this place of a fixed view?   .venv/bin/python -W ignore tools/pick.py 01_lobby 302,805 713,155 [--size=1600x900]
Prints for every pixel the bodies the sight line meets one after the other: name, material, place on the plan in mm, height, distance."""
import json, math, os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT)
args = [a for a in sys.argv[1:] if not a.startswith("--")]; opt = dict(a[2:].split("=", 1) for a in sys.argv[1:] if a.startswith("--")); W, H = map(int, opt.get("size", "1600x900").split("x"))
v = {"eye": [float(c) for c in opt["eye"].split(",")], "look": [float(c) for c in opt["look"].split(",")], "hfov": float(opt.get("hfov", 73.7)), "shift": float(opt.get("shift", 0))} if "eye" in opt else next(v for v in json.load(open("model/views.json"))["views"] if v["id"].startswith(args[0])); args = ["-"] + args if "eye" in opt else args; Z = np.load("build/soup.npz"); P = Z["P"].astype(np.float64); info = json.load(open("build/soup.json"))
things, mats = info["things"], info["materials"]; eye = np.array([v["eye"][0], -v["eye"][1], v["eye"][2]]) / 1000; look = np.array([v["look"][0], -v["look"][1], v["look"][2]]) / 1000
f = look - eye; f /= np.linalg.norm(f); r = np.cross(f, [0, 0, 1]); r /= np.linalg.norm(r); u = np.cross(r, f); half = math.tan(math.radians(v["hfov"]) / 2)
A = np.concatenate([P[:, [0, 1, 2]], P[:, [0, 2, 3]]]); own = np.tile(np.arange(len(P)), 2)
for a in args[1:]:
    x, y = map(float, a.split(",")); px, py = (x / W - .5) * 2 * half, (.5 - y / H) * 2 * half * H / W - 2 * half * v.get("shift", 0); d = f + r * px + u * py; d /= np.linalg.norm(d)
    e1, e2 = A[:, 1] - A[:, 0], A[:, 2] - A[:, 0]; h = np.cross(d, e2); det = (e1 * h).sum(1); ok = np.abs(det) > 1e-12; inv = np.where(ok, 1 / np.where(ok, det, 1), 0); s = eye - A[:, 0]; b = (s * h).sum(1) * inv; q = np.cross(s, e1); c = (q @ d) * inv; t = (e2 * q).sum(1) * inv
    hit = np.nonzero(ok & (b >= 0) & (c >= 0) & (b + c <= 1) & (t > .05))[0]; hit = hit[np.argsort(t[hit])]; print(f"pixel {a}:"); last = None
    for i in hit[:14]:
        k = own[i]; name = things[Z["thing"][k]]; name = name if isinstance(name, str) else name.get("name", str(name)[:60])
        if name == last: continue
        last = name; p = eye + d * t[i]; print(f"   {t[i]:6.2f} m  {name:28} {str(mats[Z['mat'][k]])[:24]:24} plan {p[0] * 1000:7.0f}, {-p[1] * 1000:7.0f}  height {p[2] * 1000:5.0f}  light {Z['light'][k]} mover {Z['mover'][k]}")
