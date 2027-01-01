#!/usr/bin/env python3
"""Blender's own view transform (AgX with the look of model/look.json) as a table for the browser -> web/data/view.bin (57^3 x 32 bit). Made by sending a colour chart through Blender's colour management.
/Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13 tools/view_table.py"""
import json, os, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.path.insert(0, "tools")
import grade
M = np.array([[.5593711, .3047833, .1358456], [.0762207, .7879718, .1358075], [.0655267, .1645468, .7699265]]); n = 57     # linear Rec.709 to linear FilmLight E-Gamut
look = json.load(open("model/look.json")); name = look.get("look") or look.get("view_look") or "AgX - Medium High Contrast"; print("look:", name)
dec = lambda v: np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4)
g = np.arange(n) / (n - 1) * 17 - 12; b, gr, r = np.meshgrid(g, g, g, indexing="ij"); x = 2. ** np.stack([r, gr, b], -1).reshape(-1, 3); rgb = x @ np.linalg.inv(M).T
out = grade.view(rgb.reshape(1, -1, 3).astype(np.float32), 0, name).reshape(-1, 3); t = dec(out.astype(np.float64)) ** (1 / 2.4); k = np.round(t * 1023).astype(np.uint32); (k[:, 0] | k[:, 1] << 10 | k[:, 2] << 20).astype("<u4").tofile("web/data/view.bin")


def table(c):
    v = np.clip((np.log2(np.maximum(c @ M.T, 1e-10)) + 12) / 17, 0, 1) * (n - 1); T = (k / 1023.).reshape(n, n, n, 3); i = np.minimum(v.astype(int), n - 2); f = v - i; o = 0
    for a in range(8):
        d = [(a >> j) & 1 for j in range(3)]; w = np.prod([f[:, j] if d[j] else 1 - f[:, j] for j in range(3)], 0); o = o + w[:, None] * T[i[:, 2] + d[2], i[:, 1] + d[1], i[:, 0] + d[0]]
    l = o ** 2.4; return np.where(l <= .0031308, l * 12.92, 1.055 * l ** (1 / 2.4) - .055)


R = np.random.default_rng(1); h = R.random((200000, 1)); c = 2. ** (R.random((200000, 1)) * 11 - 8) * (1 - R.random((200000, 3)) * h); e = np.abs(table(c) - grade.view(c.reshape(1, -1, 3).astype(np.float32), 0, name).reshape(-1, 3)) * 255
print(f"table against Blender's view: mean {e.mean():.3f}, 99 % {np.quantile(e, .99):.2f}, largest {e.max():.2f} codes of 255; {os.path.getsize('web/data/view.bin') / 1e6:.2f} MB")
