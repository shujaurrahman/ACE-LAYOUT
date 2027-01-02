#!/usr/bin/env python3
"""The office for the browser: build/soup.*, build/chairs.npz and build/bake/ -> web/data/scene.json + web/data/geo/*.bin.gz. The format stands in web/FORMAT.md.
.venv/bin/python -W ignore tools/export_web.py"""
import gzip, json, math, os, sys, time, hashlib
import numpy as np
import own_cut
from scipy.spatial import cKDTree
import shapely
from shapely.geometry import Point, Polygon
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); os.chdir(ROOT); sys.path.insert(0, "tools")
import lightpoints as lp
import smooth_points as sp
from lod import Lod, hang, places, probes, same_light, sharpen
STEP, ORIGIN = .0004, np.array([-.5, -3.3, -.1])          # one grid for everything that stands still, metres in three.js axes: x east, y up, z south
LOD = [5.5, 12]                                           # metres from which the second and the third level of a piece are drawn
LIGHTER = None                                            # the simplifier, opened in main()
WINDOW = .85                                              # daylight passes the window glass, which is not in the bake (the light maps already contain this)
LM_PER_W = 177.83                                         # nits per unit of radiance
SOFT = ("carpet", "rug", "felt", "fabric", "soil", "paper")
FLOORS = ("limestone", "limestone_entry", "terrazzo", "tile_stone")   # polished floors that mirror the room softly
REGIONS = dict(lobby=["LIFT-LOBBY", "WEST-COMMON", "VESTIBULE", "STAIR", "SERVICE-SW"], reception=["RECEPTION", "RECEPTION-EXIT"], nw=["WS-NW", "PASSAGE-N", "REPRO"], cabins=["CABIN-01", "CABIN-02", "CABIN-03", "CABIN-04"],
               ne=["WS-N-WALL", "WS-NE", "BOOTHS", "AISLE-NE"], mid=["WS-MID"], collab=["PASSAGE-MAIN", "COLLAB", "AISLE-EAST"], conference=["CONFERENCE"], se=["WS-SE", "AISLE-SE", "WAITING", "PASSAGE-S"], meeting=["MEETING-01", "MEETING-02"],
               heads=["HEAD-CABIN-01", "HEAD-CABIN-02"], cafe=["CAFETERIA", "CAFE-ENTRY"], wet=["FEMALE-TOILET", "MALE-TOILET", "TOILET-LOBBY"], plain=["SERVER", "BATTERY-UPS", "STORE", "SERVICE-NW"])
PROBES = [["LIFT-LOBBY"], ["RECEPTION", "RECEPTION-EXIT"], ["WS-NW", "PASSAGE-N", "REPRO"], ["WS-N-WALL", "WS-NE", "BOOTHS", "AISLE-NE"], ["WS-MID"], ["PASSAGE-MAIN", "COLLAB", "AISLE-EAST"], ["CONFERENCE"], ["WS-SE", "AISLE-SE", "WAITING", "PASSAGE-S"],
          ["CAFETERIA", "CAFE-ENTRY"], ["VESTIBULE"], ["TOILET-LOBBY"]]                # every other room is a probe of its own
CORNER = np.array([0, 1, 2, 3])


def lin(h): v = np.array([int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]); return np.where(v <= .04045, v / 12.92, ((v + .055) / 1.055) ** 2.4)
def t3(p): p = np.asarray(p); return np.stack([p[..., 0], p[..., 2], -p[..., 1]], -1)
def lum(c): return np.asarray(c) @ np.array([.2126, .7152, .0722])
def u8(v): return np.clip(np.round(np.asarray(v, np.float64) * 255), 0, 255).astype(np.uint8)


def rgb9e5(c):
    """Linear light to 32 bit as in WebGL: three mantissas of 9 bits, one exponent."""
    c = np.clip(np.asarray(c, np.float64), 0, 65408.); m = c.max(-1); e = np.maximum(-16, np.floor(np.log2(np.maximum(m, 1e-12)))) + 16; d = 2. ** (e - 24); up = np.floor(m / d + .5) == 512; e = e + up; d = np.where(up, d * 2, d)
    k = np.floor(c / d[..., None] + .5).astype(np.uint32); return k[..., 0] | k[..., 1] << 9 | k[..., 2] << 18 | e.astype(np.uint32) << 27


def octa(n):
    n = n / np.maximum(np.abs(n).sum(-1, keepdims=True), 1e-9); xy = n[..., :2].copy(); low = n[..., 2] < 0
    xy[low] = ((1 - np.abs(n[..., 1::-1])) * np.where(n[..., :2] >= 0, 1., -1.))[low]; return np.round(np.clip(xy, -1, 1) * 32767).astype(np.int16)


class File:
    """One file of arrays. Every array is stored as differences from vertex to vertex, split into its bytes: this packs about a third smaller."""
    def __init__(s, name): s.name, s.parts, s.size = name, [], 0
    def add(s, a):
        a = np.ascontiguousarray(a); k = 1 if a.ndim == 1 else a.shape[1]; u = a.view({1: np.uint8, 2: np.uint16, 4: np.uint32}[a.dtype.itemsize]).reshape(-1, k); d = u.copy(); d[1:] -= u[:-1]
        b = d.view(np.uint8).reshape(len(d) * k, -1) if a.dtype.itemsize > 1 else d.reshape(-1, 1)
        b = b.reshape(len(d), k, -1).transpose(1, 2, 0).tobytes(); at = s.size; pad = -len(b) % 4; s.parts.append(b + b"\0" * pad); s.size += len(b) + pad; return at
    def close(s):
        p = f"web/data/geo/{s.name}.bin.gz"
        with open(p, "wb") as f: f.write(gzip.compress(b"".join(s.parts), 9, mtime=0))
        return dict(file=f"geo/{s.name}.bin.gz", bytes=s.size, packed=os.path.getsize(p))


def weld(cols):
    """cols: list of (m,k) arrays, one row per corner -> first corner of each vertex in order of use, vertex number of every corner"""
    b = np.concatenate([np.ascontiguousarray(c).reshape(len(c), -1).view(np.uint8).reshape(len(c), -1) for c in cols], 1); v = b.view(np.dtype((np.void, b.shape[1]))).ravel()
    _, first, inv = np.unique(v, return_index=True, return_inverse=True); o = np.argsort(first); r = np.empty(len(o), np.int64); r[o] = np.arange(len(o)); return first[o], r[inv]


def triangles(P, N, L=None):
    """(m,4,3) quads (a triangle repeats its last corner) -> face and corner numbers of the triangles. The diagonal joins the corners with the more similar light."""
    tri = np.abs(P[:, 3] - P[:, 2]).max(1) < 1e-7; n = N.mean(1); cr = lambda a, b, c: (np.cross(P[:, b] - P[:, a], P[:, c] - P[:, a]) * n).sum(1)
    a = np.minimum(cr(0, 1, 2), cr(0, 2, 3)); b = np.minimum(cr(0, 1, 3), cr(1, 2, 3)); useb = b > a + 1e-9
    if L is not None: la = np.abs(L[:, 0] - L[:, 2]); lb = np.abs(L[:, 1] - L[:, 3]); both = (a > 1e-12) & (b > 1e-12); useb = np.where(both, lb < la * .98, useb)
    i = np.arange(len(P)); f = np.stack([i * 4 + 0, i * 4 + 1, np.where(useb, i * 4 + 3, i * 4 + 2)], 1); g = np.stack([np.where(useb, i * 4 + 1, i * 4), i * 4 + 2, i * 4 + 3], 1); f[tri] = np.stack([i * 4, i * 4 + 1, i * 4 + 2], 1)[tri]
    t = np.stack([f, g], 1).reshape(-1, 3); keep = np.ones(len(t), bool); keep[1::2] = ~tri; return t[keep]


def write(F, cols, P, N, L=None, lod=None):
    """Weld, index and store one chunk. cols: {name: (m*4,k) array}. lod = levels of detail, all of them lists of triangles over the same corners, one after the other in the index:
    dict(P places per corner, A attributes per corner, body per face, lit = column of the light in A, grain = columns of the picture's place in metres, steps=[(weights, errors in metres, prune)])."""
    t = triangles(P, N, L); face = t[:, 0] // 4; first, inv = weld(list(cols.values()) + ([np.repeat(lod["body"], 4)[:, None]] if lod else [])); t = inv[t]; q = cols["pos"][first][:, :3]      # no corner belongs to two bodies
    a, b, c = (q[t[:, i]] for i in range(3)); ok = ~((a == b).all(1) | (b == c).all(1) | (a == c).all(1)); t = t[ok]; parts = [t]
    if lod:
        parts = []; body = lod["body"][face[ok]]; X, A = lod["P"][first], lod["A"][first]
        for w, error, prune in lod["steps"]: parts += LIGHTER(X, A, w, t, body, error, prune); t = parts[-1]; body = np.zeros(len(first), np.int64) if not len(t) else near_body(first, lod["body"])[t[:, 0]]
        if lod.get("alike"): k = slice(lod["lit"], lod["lit"] + lod["lits"]); H = lod["A"][:, k]; more, left = same_light(LIGHTER, X, A, k, lod["weight"], t, body, probes(lod["P"].reshape(-1, 4, 3), H.reshape(-1, 4, H.shape[1]), lod["body"]), *lod["alike"]); parts += more; ALIKE.append(left)
        if lod.get("leaf"): t = parts[-1]; parts += LIGHTER(X, A, *lod["leaf"][:1], t, near_body(first, lod["body"])[t[:, 0]], *lod["leaf"][1:])      # one more level, only for the images in glass
    src = first                                                            # corners whose place comes from one corner and everything else from another
    if lod and os.environ.get("DUMP"): import pickle; pickle.dump((parts, first, lod), open(f"{os.environ['DUMP']}/{lod.get('name', 'model')}_{len(first)}.pkl", "wb"))
    if lod and not lod.get("leaf"): parts, first, src = upright(parts, first, lod)
    row = np.full(len(first), -1); cols = dict(cols)
    if lod and lod.get("grain"):
        parts, first, src, row, more = laid(parts, first, src, lod); size = lod["size"]; g = lod["A"][:, lod["grain"]][src] / size[src]; k = row >= 0; g[k] = more[row[k]] / size[src[k]]
        up = np.maximum(np.ceil(-g.min(0) - 1e-6), 0); g += up; R = np.maximum(np.ceil(g.max(0) - 1e-3), 1); uv = np.round(np.clip(g / R, 0, 1) * 65535).astype(np.uint16)
    used = np.unique(np.concatenate([p.reshape(-1) for p in parts])); r = np.full(len(first), -1); r[used] = np.arange(len(used)); first, src = first[used], src[used]; uv = uv[used] if row.max(initial=-1) >= 0 else None; ix = r[np.concatenate(parts)].reshape(-1); assert ix.min(initial=0) >= 0; ix = ix.astype(np.uint16 if len(first) < 65536 else np.uint32); n = np.cumsum([0] + [p.size for p in parts])
    o = dict(v=len(first), i=len(ix), wide=int(ix.dtype == np.uint32), at={**{k: F.add(uv if k == "uv" and uv is not None else c[first if k == "pos" else src]) for k, c in cols.items()}, "index": F.add(ix)})
    if uv is not None: o["uv"] = [int(v) for v in R]
    if len(parts) > 1: o["lod"] = [[int(n[i]), int(p.size)] for i, p in enumerate(parts)]
    return o


def upright(parts, first, lod):
    """The simplifier sometimes lets a flat front share a corner with its narrow side or its bevel: the front then takes the light and the gloss of the side and flashes white or black.
    Such a corner keeps its place and takes everything else from the nearest corner of the same body whose own face looks the way the new triangle does."""
    from scipy.spatial import cKDTree
    P = lod["P"].reshape(-1, 4, 3); own = np.cross(P[:, 2] - P[:, 0], P[:, 3] - P[:, 1]); own /= np.maximum(np.linalg.norm(own, axis=1), 1e-15)[:, None]; P = lod["P"]; A = lod["A"]; lit = np.sqrt((A[:, lod["lit"]:lod["lit"] + lod.get("lits", 1)] ** 2).sum(1)); body = lod["body"]; c4 = np.arange(len(P)) // 4
    X, out, place, rest, n, turn = P[first], [], [first], [first], len(first), .2; tree = cKDTree(np.concatenate([P, own[c4] * turn, body[c4][:, None] * 10.], 1))
    for t in parts:
        t = t.copy().reshape(-1, 3); fn = np.cross(X[t[:, 1]] - X[t[:, 0]], X[t[:, 2]] - X[t[:, 0]]); ar = np.linalg.norm(fn, axis=1); fn /= np.maximum(ar, 1e-15)[:, None]; v = t.reshape(-1); g = np.repeat(fn, 3, 0); o = first[v]
        c = tree.query(np.concatenate([X[v], g * turn, body[c4[o]][:, None] * 10.], 1))[1]; fits = (body[c4[c]] == body[c4[o]]) & ((own[c4[c]] * g).sum(1) > .94) & (np.linalg.norm(P[c] - X[v], axis=1) < .05) & (np.repeat(ar, 3) > 1e-7)
        side, now = (A[o, :3] * g).sum(1), (A[c, :3] * g).sum(1)
        wrong = fits & (((side < .35) & (now > side + .2)) | ((abs(lit[o] - lit[c]) > .06) & (now > side - .02))); k = np.flatnonzero(wrong)
        if len(k): u, w = np.unique(np.stack([o[k], c[k]], 1), axis=0, return_inverse=True); v = v.copy(); v[k] = n + w.ravel(); n += len(u); place.append(u[:, 0]); rest.append(u[:, 1]); FIXED[0] += len(u)
        FIXED[1] += len(v); out.append(v.reshape(-1, 3))
    return out, np.concatenate(place), np.concatenate(rest)


SAME = float(os.environ.get("SAME", .015)); ALIKE = []              # a coarser shape may differ by that much in sqrt(light) on 5 % of a body; area that still differs
FIXED = [0, 0]                                                            # corners put right, corners looked at
LONG = float(os.environ.get("LONG", 64))                                  # repeats of a picture along one thing, above that every face gets its own shift by whole repeats
GRAIN = {}                                                                # picture: triangles, how many of them had it stretched, squeezed or turned over, square metres, of these stretched, corners put right


def laid(parts, first, src, lod, tol=.0012):
    """Every triangle of the lighter shapes gets the picture exactly as it lies on the face it stands for. The simplifier lets corners of a front come from a bevel, a narrow side or the next board,
    and the picture was pulled along there, differently in every shape. -> parts, first, src, row (-1 = the picture's place of corner src, else a row of more), more (places in metres)"""
    P, G, M = lod["P"], lod["A"][:, lod["grain"]], lod["body"]; Q, H = P.reshape(-1, 4, 3), G.reshape(-1, 4, 2); e1, e2, d1, d2 = Q[:, 2] - Q[:, 0], Q[:, 3] - Q[:, 1], H[:, 2] - H[:, 0], H[:, 3] - H[:, 1]
    own = np.cross(e1, e2); full = np.linalg.norm(own, axis=1); own /= np.maximum(full, 1e-15)[:, None]; gain = np.full(len(Q), 9.); J = np.zeros((len(Q), 3, 2))
    for k in range(3):                                                    # the picture is mostly laid on straight along one axis: find it, then points beside the face are right as well
        a, b = [i for i in range(3) if i != k]; det = e1[:, a] * e2[:, b] - e1[:, b] * e2[:, a]; ok = np.abs(det) > .4 * np.maximum(full, 1e-12); det = np.where(ok, det, 1)
        m = np.stack([(d1 * e2[:, [b]] - d2 * e1[:, [b]]) / det[:, None], (d2 * e1[:, [a]] - d1 * e2[:, [a]]) / det[:, None]], 1); off = np.where(ok, np.abs(m @ m.transpose(0, 2, 1) - np.eye(2)).max((1, 2)), 9); take = (off < .2) & (off < gain)
        gain[take] = off[take]; near = np.abs(np.abs(m) - np.round(np.abs(m))).max((1, 2)) < .12; m = np.where(near[:, None, None], np.round(m), m); J[take] = 0; J[np.flatnonzero(take)[:, None], [a, b]] = m[take]
    rest = np.flatnonzero(gain > 5); E = np.stack([e1, e2], 1)[rest]; J[rest] = np.linalg.pinv(E, rcond=1e-4) @ np.stack([d1, d2], 1)[rest]; mid, mig = Q.mean(1), H.mean(1)
    from scipy.spatial import cKDTree                                     # points spread over all source faces: the face under the middle of a triangle is the one it stands for
    lu, lv = np.linalg.norm(Q[:, 1] - Q[:, 0], axis=1), np.linalg.norm(Q[:, 2] - Q[:, 1], axis=1); gap = np.clip(np.minimum(lu, lv) * 1.5, .02, .05); nu, nv = np.maximum(np.ceil(lu / gap), 1).astype(int), np.maximum(np.ceil(lv / gap), 1).astype(int)
    of = np.repeat(np.arange(len(Q)), nu * nv); i = np.arange(len(of)) - np.repeat(np.cumsum(nu * nv) - nu * nv, nu * nv); x, y = ((i % nu[of] + .5) / nu[of])[:, None], ((i // nu[of] + .5) / nv[of])[:, None]; good = full[of] > 1e-9
    tree = cKDTree(np.concatenate([(Q[of, 0] * (1 - x) + Q[of, 1] * x) * (1 - y) + (Q[of, 3] * (1 - x) + Q[of, 2] * x) * y, own[of] * .05, M[of][:, None] * 10.], 1)[good]); of = of[good]
    out, n, F1, S1, row, more = [], len(first), [first], [src], [np.full(len(first), -1)], []; v = GRAIN.setdefault(lod["name"], np.zeros(5)); flat = lambda g: ((g[:, 1] - g[:, 0])[:, 0] * (g[:, 2] - g[:, 0])[:, 1] - (g[:, 1] - g[:, 0])[:, 1] * (g[:, 2] - g[:, 0])[:, 0]) / 2
    for t in parts:
        t = np.asarray(t).reshape(-1, 3).copy(); p = P[first[t]]; fn = np.cross(p[:, 1] - p[:, 0], p[:, 2] - p[:, 0]); ar = np.linalg.norm(fn, axis=1); fn /= np.maximum(ar, 1e-15)[:, None]; have = G[src[t]]; d, q = tree.query(np.concatenate([p.mean(1), fn * .05, M[first[t[:, 0]] // 4][:, None] * 10.], 1), k=10); q = of[np.minimum(q, len(of) - 1)]
        high = np.abs(np.einsum("nkd,ncd->nkc", own[q], p) - (own[q] * mid[q]).sum(2)[:, :, None]).max(2); want = mig[q][:, :, None] + np.einsum("nkcd,nkde->nkce", p[:, None] - mid[q][:, :, None], J[q]); wide = np.abs(want - have[:, None]).max(3)
        k = np.argmin(d + 5 * high + .04 * (wide > .004).sum(2), 1); i = np.arange(len(t)); r, want = q[i, k], want[i, k]; off = np.abs(want - have).max(2)
        a = ar / 2; bad = (np.abs(flat(have) - flat(want)) > .25 * np.maximum(np.abs(flat(want)), .3 * a)) & (off.max(1) > tol) & (a > 1e-6); v += [len(t), bad.sum(), a.sum(), a[bad].sum(), 0]
        i, k = np.nonzero((off > tol) & ((own[r] * fn).sum(1) > .5)[:, None])
        if len(i): w = want[i, k]; u, at, inv = np.unique(np.concatenate([t[i, k][:, None], np.round(w / .0006)], 1), axis=0, return_index=True, return_inverse=True); o = t[i, k][at]; t[i, k] = n + inv.ravel(); n += len(u); F1.append(first[o]); S1.append(src[o]); row.append(np.arange(len(u)) + sum(map(len, more))); more.append(w[at]); v[4] += len(u)
        out.append(t)
    return out, np.concatenate(F1), np.concatenate(S1), np.concatenate(row), np.concatenate(more) if more else np.zeros((0, 2))


def near_body(first, body): return body[first // 4]                       # a corner belongs to the body of its face


class Sets:
    """Materials of the browser: one for each set of pictures. Colour and roughness factor travel with the vertices, so materials that share their pictures share a piece."""
    def __init__(s, T): s.T, s.key, s.list = T, {}, []
    def of(s, name, d):
        kind = d.get("kind", "solid"); T = s.T; nr = f"{d.get('normal') or ''}|{d.get('rough_map') or ''}"; f = lambda g, k: T[g][k]["file"] if k in T[g] else None
        if nr != "|" and nr not in T["nr"]: nr = next(k for k in T["nr"] if [v if v != "None" else "" for v in k.split("|")] == nr.split("|"))
        color, nrf, cover = f("color", d.get("map")), f("nr", nr), f("cover", d.get("alpha_map"))
        if kind in ("solid", "glow", "mirror") and not (color or nrf or cover): return -1
        k = (kind, color, nrf, cover, bool(d.get("cut")), d.get("normal_scale", 1.) if nrf else 0, d.get("spec", .15 if name.startswith(SOFT) else .5), float(d.get("metal") or 0), d.get("emit"), d.get("aspect"), name if kind in ("glass", "mirror") else None)
        if k not in s.key: s.key[k] = len(s.list); s.list.append(dict(name=name.split("|")[0], kind=kind, color=color, nr=nrf, cover=cover, cut=k[4], normal=k[5], spec=k[6], metal=k[7], **{n: d[n] for n in ("emit", "aspect", "alpha", "rough") if n in d and kind in ("screen", "glass")}))
        return s.key[k]


def look_of(d, name, textured):
    """Colour factor, roughness factor (or roughness), metal, emission code, specular of one material."""
    c = lin(d.get("color", "#ff00ff")); rough = d.get("rough", .8); metal = float(d.get("metal") or 0); glow = 0; spec = d.get("spec", .15 if name.startswith(SOFT) else .5)
    if d.get("map"): c = c / np.maximum(d.get("map_avg") or [1, 1, 1], 1e-4)
    if textured: rough = rough / max(d.get("rough_avg") or 1, 1e-3) if d.get("rough_map") else rough
    if d.get("kind") == "glow": c = c / lum(c); mx = c.max(); c = c / mx; glow = int(round(16 * (math.log2(mx * d.get("nits", 2000) / LM_PER_W) + 8))); spec = 0
    return c, rough, metal, glow, spec


def tidy(G, J, *bakes):
    """light of the points without its grain, kept in build/bake/tidy_<light>.npz"""
    out = []; nets = None; I = np.load("build/bake/vx_in.npz") if os.path.exists("build/bake/vx_in.npz") else None
    if I is None or str(I["fingerprint"]) != J["fingerprint"]: I = {k: np.zeros(len(bakes[0][k])) for k in ("static", "seats", "move_shut", "move_open")}; print("no record of points inside other bodies for this model")
    I = {k: np.asarray(I[k]) > .5 for k in ("static", "seats", "move_shut", "move_open")}; mark = b"".join(np.packbits(v).tobytes() for v in I.values())
    for name, B in zip(("day", "lamps"), bakes):
        key = hashlib.sha1(b"3" + mark + B["static"].tobytes() + B["seats"].tobytes() + open("tools/smooth_points.py", "rb").read()).hexdigest(); store = f"build/bake/tidy_{name}.npz"
        if os.path.exists(store) and str(np.load(store)["key"]) == key: out.append(np.load(store)); continue
        if nets is None: nets = sp.neighbours(G["static"]["P"], G["static"]["N"], G["static"]["body"]), {m: sp.neighbours(g["P"], g["N"]) for m, g in G["models"].items()}, [sp.neighbours(m["P"], m["N"], m["body"]) if len(m["P"]) else None for m in G["movers"]]
        still = sp.smooth(nets[0], sp.fill(nets[0], B["static"], I["static"])); seats = B["seats"].astype(np.float32).copy(); first = B["first"]; shut, opened = B["move_shut"].copy(), B["move_open"].copy(); k = 0
        for i, e in enumerate(J["seats"]): a, b = int(first[i]), int(first[i + 1]); seats[a:b] = sp.smooth(nets[1][e["model"]], sp.fill(nets[1][e["model"]], seats[a:b], I["seats"][a:b]))
        for net, m in zip(nets[2], G["movers"]):
            q = slice(k, k + len(m["P"])); k += len(m["P"])
            if len(m["P"]): shut[q] = sp.smooth(net, sp.fill(net, shut[q], I["move_shut"][q])); opened[q] = sp.smooth(net, sp.fill(net, opened[q], I["move_open"][q]))
        print(f"{name}: grain of the points {sp.rough(nets[0], B['static']) * 100:.1f} % -> {sp.rough(nets[0], still) * 100:.1f} %"); np.savez(store, key=key, static=still, seats=seats, first=first, move_shut=shut, move_open=opened); out.append(np.load(store))
    return out


def through(st, S, J):
    """cloth that lets some light through ("through" in the material list) -> for every light point the one on its other side and the share that comes across"""
    from scipy.spatial import cKDTree
    other = np.arange(len(st["P"])); share = np.zeros(len(st["P"]), np.float32)
    for m, n in enumerate(J["materials"]):
        t = J["made"][n].get("through")
        if not t: continue
        q = np.unique(st["index"][S["mat"][st["faces"]] == m]); P, N = st["P"][q], st["N"][q]; d, ix = cKDTree(np.concatenate([P, N], 1)).query(np.concatenate([P, -N], 1), distance_upper_bound=.06); ok = np.isfinite(d); other[q[ok]] = q[ix[ok]]; share[q[ok]] = t; print(f"{n}: {ok.mean() * 100:.0f} % of {len(q)} points get light through the cloth")
    return other, share


def swept(m, b):
    """Box in the plan that a moving part covers on its whole way. b (n,3): its corners at rest position 0."""
    lo, hi = b.min(0), b.max(0); c = np.array([[x, y, z] for x in (lo[0], hi[0]) for y in (lo[1], hi[1]) for z in (lo[2], hi[2])])
    if m["type"] == "hinge":
        at = np.array([m["at"][0], m["at"][2], m["at"][1]]) / 1000; k = np.array([m["axis"][0], m["axis"][2], -m["axis"][1]], float); k /= np.linalg.norm(k); v = c - at
        c = np.concatenate([v * math.cos(a) + np.cross(k, v) * math.sin(a) + np.outer(v @ k, k) * (1 - math.cos(a)) + at for a in np.linspace(0, math.radians(m["deg"]), 9)])
    else: c = np.concatenate([c, c + np.array([m["by"][0], m["by"][2], m["by"][1]]) / 1000])
    return [float(c[:, 0].min()), float(c[:, 2].min()), float(c[:, 0].max()), float(c[:, 2].max())]


class Maps:
    """Mean light of the baked maps (without denoising) around single places, only from texels of the same surface that light reaches."""
    def __init__(s, J, ch): s.J, s.ch, s.z, s.sum = J, ch, None, None
    def _open(s, z):
        if s.z == z: return
        a = [np.load(f"build/bake/lm_{s.J['zones'][z]}_{k}.npy").astype(np.float64) for k in ("day", "lamps")]; on = (a[0][..., 3] > .5) & ((a[0][..., :3].max(-1) >= 1e-4) | (a[1][..., :3].max(-1) >= 1e-4)); q = np.concatenate([a[0][..., :3] * WINDOW, a[1][..., :3], np.ones(on.shape + (1,))], -1) * on[..., None]
        s.z = z; s.size = on.shape[0]; s.sum = np.zeros((on.shape[0] + 1, on.shape[1] + 1, 7)); s.sum[1:, 1:] = np.nan_to_num(q).cumsum(0).cumsum(1)
    def at(s, z, chart, uv, r=9):
        """uv (n,2) places in the map 0..1, chart (n) -> (n,6) day rgb, lamps rgb"""
        s._open(z); _, x, y, w, h = s.ch[chart].astype(int).T; u, v = np.floor(uv[:, 0] * s.size).astype(int), np.floor(uv[:, 1] * s.size).astype(int); out = np.zeros((len(uv), 6)); todo = np.ones(len(uv), bool)
        for k in (r, 4 * r, 4096):                                           # nothing but hidden texels there: look further round
            i = np.flatnonzero(todo); cl = lambda a, lo, n: np.clip(a, lo, lo + n); x0, x1, y0, y1 = cl(u[i] - k, x[i], w[i] - 1), cl(u[i] + k + 1, x[i] + 1, w[i] - 1), cl(v[i] - k, y[i], h[i] - 1), cl(v[i] + k + 1, y[i] + 1, h[i] - 1); q = s.sum[y1, x1] - s.sum[y0, x1] - s.sum[y1, x0] + s.sum[y0, x0]; good = q[:, 6] > .5
            out[i[good]] = q[good, :6] / q[good, 6:]; todo[i[good]] = False
            if not todo.any(): break
        return out


def echo(F, f, S, P, N, col, rough, L, slot, maps, field=.6, bevel=.010, error=.013):
    """A region once more in one piece and with few triangles, only for the soft image in the stone floor: plain colours, light maps turned into light per corner, no small bevels.
    f: its faces, col (n,3) mean colour, rough (n,4) roughness, metal, glow, specular in bytes."""
    a, b = f[S["light"][f] == 1], f[S["light"][f] != 1]; body = S["thing"].astype(np.int64) * 256 + S["mat"]; X, M, E, I = [sharpen(P[b], N[b], body[b], bevel)], [N[b]], [L[:, b].transpose(1, 2, 0, 3).reshape(-1, 4, 6)], [b]
    p = P[a]; e = lambda i, j: np.linalg.norm(p[:, i] - p[:, j], axis=1); cut = lambda d: np.maximum(np.ceil(d / field - 1e-6), 1).astype(int); nu, nv = cut(np.maximum(e(0, 1), e(3, 2))), cut(np.maximum(e(1, 2), e(0, 3)))
    for i, j in np.unique(np.stack([nu, nv], 1), axis=0) if len(a) else ():
        s = a[(nu == i) & (nv == j)]; u = (np.arange(i)[:, None, None] + np.array([0, 1, 1, 0])) / i; v = (np.arange(j)[None, :, None] + np.array([0, 0, 1, 1])) / j; u, v = np.broadcast_arrays(u, v); w = np.stack([(1 - u) * (1 - v), u * (1 - v), u * v, (1 - u) * v], -1).reshape(-1, 4)      # four corners of every field as mixtures of the face's corners
        mix = lambda q: np.einsum("kc,ncd->nkd", w, q).reshape(-1, 4, q.shape[-1]); g = np.repeat(s, i * j); uv = mix(S["LM"][s].astype(np.float64)); uv += (uv.mean(1, keepdims=True) - uv) * .04; lt = np.zeros((len(g), 4, 6))
        for z in np.unique(S["zone"][g]): k = S["zone"][g] == z; lt[k] = maps.at(int(z), np.repeat(S["chart"][g[k]], 4), uv[k].reshape(-1, 2)).reshape(-1, 4, 6)
        X.append(mix(P[s])); M.append(np.repeat(N[s], i * j, 0)); E.append(lt); I.append(g)
    X, M, E, I = (np.concatenate(v) for v in (X, M, E, I)); q = np.round((X - ORIGIN) / STEP); c = len(I); rep = lambda v: np.repeat(v, 4, 0); E = E.reshape(-1, 6)
    cols = dict(pos=np.concatenate([q.reshape(-1, 3).astype(np.uint16), rep(slot[I])[:, None]], 1), nor=octa(M.reshape(-1, 3)), tint=rep(np.concatenate([u8(np.sqrt(np.minimum(col[I], 1))), np.zeros((c, 1), np.uint8)], 1)), rm=rep(rough[I]), day=rgb9e5(E[:, :3]), lamps=rgb9e5(E[:, 3:]))
    lt = np.sqrt(lum(E[:, :3] + E[:, 3:])); return write(F, cols, X, M, lt.reshape(-1, 4) ** 2, dict(P=q.reshape(-1, 3) * STEP, A=np.concatenate([M.reshape(-1, 3), lt[:, None], rep(np.sqrt(lum(col[I])))[:, None]], 1), body=body[I], lit=3, steps=[([.012] * 3 + [.14, .05], [error], [1])]))


def seat_bytes(F, D, A, seats, order):
    """Light of the chairs: brightness as the root of its share of the brightest point of the chair, red and blue as their share of the brightness in 64ths. Points that face the same way and stand close together follow each other, so the differences are small."""
    first = D["first"]; n = int(first[-1]) if len(first) > len(seats) else len(D["seats"]); ends = [*first[1:len(seats)], n]; out = []
    for B, k in ((D, WINDOW), (A, 1.)):
        V = np.concatenate([B["seats"][a:b][order[s["model"]]] for s, a, b in zip(seats, first, ends)]).astype(np.float64) * k; y = lum(V); top = [max(float(y[a:b].max()), 1e-6) for a, b in zip(first, ends)]; m = np.repeat(top, np.diff([*first[:len(seats)], n])); share = lambda i: np.clip(np.round(V[:, i] / np.maximum(y, 1e-9) * 64), 0, 255).astype(np.uint8)
        out.append(dict(at=[F.add(u8(np.sqrt(y / m))), F.add(share(0)), F.add(share(2))], top=[float(f"{v:.5g}") for v in top]))
    return n, out


def along(P, N):
    """Order of a chair's light points: same direction together, then place by place on a Z curve of 12 mm cells. Neighbours in the file then have similar light, which packs best."""
    ax = np.abs(N).argmax(1); side = ax * 2 + (N[np.arange(len(N)), ax] > 0); q = ((P - P.min(0)) / .012).astype(np.int64); z = np.zeros(len(P), np.int64)
    for b in range(9):
        for i in range(3): z |= ((q[:, i] >> b) & 1) << (3 * b + i)
    return np.lexsort((z, side))


def main():
    global LIGHTER; LIGHTER = Lod(); t0 = time.time(); S = {k: v for k, v in np.load("build/soup.npz").items()}; J = json.load(open("build/soup.json")); H = np.load("build/chairs.npz"); T = json.load(open("web/data/tex/tex.json")); plan = json.load(open("web/data/plan.json")); mean = json.load(open("build/bake/cells.json")); look = json.load(open("model/look.json"))
    bk = json.load(open("build/bake/bake_lm_vx.json")); assert bk.get("fingerprint") == J["fingerprint"] == mean["fingerprint"], "bake and dump do not belong together"
    os.makedirs("web/data/geo", exist_ok=True); [os.remove("web/data/geo/" + f) for f in os.listdir("web/data/geo")]
    n = len(S["mat"]); G = lp.groups(S, J, H)
    for g in (G["static"], *G["movers"]): g["body"] = np.zeros(len(g["P"]), np.int64); g["body"][g["index"].ravel()] = np.repeat(S["thing"][g["faces"]].astype(np.int64) * 256 + S["mat"][g["faces"]], g["index"].shape[1])
    D, A = tidy(G, J, *(np.load(f"build/bake/vx_{k}.npz") for k in ("day", "lamps"))); L = np.zeros((2, n, 4, 3), np.float32); L1 = np.zeros((2, n, 4, 3), np.float32); st = G["static"]
    other, share = through(st, S, J)
    for i, (B, w) in enumerate(((D, WINDOW), (A, 1.))):
        V = B["static"]; V = V + share[:, None] * V[other]; L[i][st["faces"]] = V[st["index"]] * w; k = 0
        for m in G["movers"]: L[i][m["faces"]] = B["move_shut"][m["index"] + k] * w; L1[i][m["faces"]] = B["move_open"][m["index"] + k] * w; k += len(m["P"])
        assert k == len(B["move_shut"])
    # rooms
    cells = J["cells"]; cid = {c: i for i, c in enumerate(cells)}; shape = {}
    for a in plan["rooms"]: shape[a["id"]] = (Polygon(a["ring"]), a["ceil"])
    for a in plan["areas"]: x0, z0, x1, z1 = a["rect"]; shape[a["id"]] = (shapely.box(x0, z0, x1, z1), a["ceil"])
    region = np.array([next(i for i, v in enumerate(REGIONS.values()) if c in v) for c in cells]); probes = PROBES + [[c] for c in cells if not any(c in p for p in PROBES)]; probe = np.array([next(i for i, v in enumerate(probes) if c in v) for c in cells])
    order = [a["id"] for a in plan["areas"]] + [a["id"] for a in plan["rooms"]]
    def cell_at(x, z):
        p = Point(x, z); return next((cid[c] for c in order if shape[c][0].covers(p)), -1)
    P, N = t3(S["P"]).astype(np.float64), t3(S["N"]).astype(np.float64); N /= np.maximum(np.linalg.norm(N, axis=-1, keepdims=True), 1e-9); cell, mover, light, coll = S["cell"], S["mover"], S["light"], np.array(J["coll"])[S["coll"]]
    home = np.array([np.bincount(cell[mover == i]).argmax() if (mover == i).any() else 0 for i in range(len(J["movers"]))]); cell = np.where(mover >= 0, home[np.maximum(mover, 0)], cell)      # a moving part belongs to one room
    # materials
    sets = Sets(T); name = J["materials"]; made = J["made"]; setof = np.array([sets.of(m, made[m]) for m in name]); looks = [look_of(made[m], m, setof[i] >= 0) for i, m in enumerate(name)]; kind = np.array([made[m].get("kind", "solid") for m in name]); mat = S["mat"]
    C = np.array([l[0] for l in looks])[mat] * S["T"]; ro, me, gl, sp = (np.array([l[i] for l in looks])[mat] for i in (1, 2, 3, 4)); textured = setof[mat] >= 0; k_ = kind[mat]
    size = np.array([[1, 1] if made[m].get("unit") or not made[m].get("size") else np.broadcast_to(made[m]["size"], 2) for m in name], float)[mat]; UV = S["UV"].astype(np.float64); wood = np.where(np.isin(np.array([m.split("|")[0] for m in name])[mat], own_cut.WOOD))[0]; UV[wood] = own_cut.shift(S["P"][wood], S["N"][wood], UV[wood], S["T"][wood], S["thing"][wood].astype(np.int64)); UV /= size[:, None]; UV[..., 1] = 1 - UV[..., 1]
    plan_part = coll == "PLANVIEW"; glass = np.isin(k_, ("glass", "mirror")); keep = (light > 0) | np.isin(k_, ("glow", "glass", "mirror", "screen")) | plan_part
    # what no light reaches and no eye either (open_faces() in soup.py) is left out; the dark strip behind a joint stays
    dark = (light == 2) & (mover < 0) & (L.max((0, 2, 3)) <= 1e-6) & ~np.isin(k_, ("glow", "screen", "glass", "mirror")); ch = np.load("build/ready/_charts.npz")["charts"]; top = np.zeros(len(ch))
    for z, zn in enumerate(J["zones"]):
        m = np.maximum(*(np.load(f"build/bake/lm_{zn}_{k}.npy", mmap_mode="r")[..., :3].max(-1) for k in ("day", "lamps")))
        for i in np.flatnonzero(ch[:, 0] == z): _, x, y, w, h = ch[i]; top[i] = m[y:y + h, x:x + w].max()
    lmf = light == 1; dark[lmf] = top[S["chart"][lmf]] <= 1e-5; mid = P.mean(1) + N.mean(1) * .15; outline = Polygon(plan["outline"]); out = ~shapely.contains_xy(outline, mid[:, 0], mid[:, 2]); dark &= ~out & ~S["seen"]; keep &= ~dark
    print(f"dropped: {int((~keep & (light == 0)).sum())} without light class, {int(dark.sum())} faces no light reaches; outside {int((out & keep).sum())}")
    # uv: whole repeats taken away per chart, or per thing and direction
    ax = np.abs(N.mean(1)).argmax(1) * 2 + (np.take_along_axis(N.mean(1), np.abs(N.mean(1)).argmax(1)[:, None], 1)[:, 0] > 0); grp = np.where(lmf, S["chart"].astype(np.int64), 10 ** 6 + S["thing"].astype(np.int64) * 1000 + mat * 8 + ax); _, gi = np.unique(grp, return_inverse=True)
    lo = np.full((gi.max() + 1, 2), np.inf); np.minimum.at(lo, gi, UV.min(1)); UV -= np.floor(lo + 1e-4)[gi][:, None]; UV = np.maximum(UV, 0)
    far = np.zeros(gi.max() + 1); np.maximum.at(far, gi, UV.max((1, 2))); long = far[gi] > LONG; UV[long] -= np.floor(UV[long].min(1) + 1e-4)[:, None]; UV = np.maximum(UV, 0)      # long rows of small things: face by face, else the numbers get coarse
    # glass: room on both sides, light on the film
    side = np.full((n, 2), 255, np.int64); gf = np.flatnonzero(glass)
    for f in gf:
        c, nn = P[f].mean(0), N[f].mean(0)
        for s, q in enumerate((c + nn * .15, c - nn * .15)): i = cell_at(q[0], q[2]); side[f, s] = probe[i] if i >= 0 else 255
    tree = cKDTree(t3(st["P"])); band = np.flatnonzero(np.array([m == "glass_band" for m in name])[mat]); _, near = tree.query(P[band].reshape(-1, 3), 64, distance_upper_bound=1.6)
    for i, B in enumerate((D["static"] * WINDOW, A["static"])): B = np.concatenate([B, np.zeros((1, 3), np.float32)]); v = B[near]; ok = (near < len(B) - 1) & (v.max(-1) > 1e-4); L[i][band] = L1[i][band] = ((v * ok[..., None]).sum(1) / np.maximum(ok.sum(1), 1)[:, None]).reshape(-1, 4, 3)
    # pieces
    up = (N.mean(1)[:, 1] > .99) & (np.abs(P.mean(1)[:, 1]) < .004) & np.array([m in FLOORS for m in name])[mat]; mv = mover >= 0; reg = np.where(plan_part, -1, region[cell]); cl = np.where(light == 1, 1, 2); cl = np.where(glass, 3, cl)
    key = np.stack([np.where(plan_part, 99, reg), mv, plan_part, setof[mat], cl, np.where(cl == 1, S["zone"], -1), up, coll == "CEILING"], 1).astype(np.int64); u, which = np.unique(key[keep], axis=0, return_inverse=True); kf = np.flatnonzero(keep); which = which.ravel()
    files = {}; chunks = []; rn = list(REGIONS); tris = 0; body = S["thing"].astype(np.int64) * 256 + mat; slots = lambda f, room: (np.where(room == 255, 63, room) + 64 * (mover[f] + 1)).astype(np.uint16)
    box = lambda x, grow=0: [round(float(v), 2) for v in (x[..., 0].min() - grow, x[..., 2].min() - grow, x[..., 0].max() + grow, x[..., 2].max() + grow)]; ways = [box(np.array(swept(m, P[mover == i].reshape(-1, 3))).reshape(2, 2)[:, [0, 0, 1]], .2) for i, m in enumerate(J["movers"])]      # a shut leaf stands in the middle of its wall: a little larger
    for c, row in enumerate(u):
        r, ismv, isplan, si, k, zone, mirror, ceil = (int(v) for v in row); f = kf[which == c]; fn = "plan" if isplan else rn[r]; F = files.setdefault(fn, File(fn)); m4 = len(f) * 4; rep = lambda a: np.repeat(a, 4, 0)
        room = side[f, 0] if k == 3 else probe[cell[f]]; slot = slots(f, room); q = np.round((P[f] - ORIGIN) / STEP); assert q.min() >= 0 and q.max() < 65536; pos = np.concatenate([q.reshape(-1, 3).astype(np.uint16), rep(slot)[:, None]], 1)
        cols = dict(pos=pos, nor=octa(N[f].reshape(-1, 3))); o = dict(file=fn, form="glass" if k == 3 else ("tex" if si >= 0 else "pal") + ("_lm" if k == 1 else "_vx")); lv = None
        if si >= 0: R = np.maximum(np.ceil(UV[f].max((0, 1)) - 1e-3), 1); cols["uv"] = np.round(np.clip(UV[f].reshape(-1, 2) / R, 0, 1) * 65535).astype(np.uint16); o.update(mat=si, uv=[int(v) for v in R])
        if k == 3: kd = {"glass": 0, "glass_band": 1, "glass_window": 2, "mirror": 3}[name[mat[f[0]]]]; cols["rm"] = rep(np.stack([np.full(len(f), kd), side[f, 0], side[f, 1], np.zeros(len(f))], 1)).astype(np.uint8)
        elif si >= 0: assert ro[f].max() <= 2 and C[f].max() <= 6.01, (name[mat[f[0]]], ro[f].max(), C[f].max()); cols["tint"] = rep(np.concatenate([u8(np.sqrt(C[f] / 6)), u8(ro[f] / 2)[:, None]], 1))
        else: cols["tint"] = rep(np.concatenate([u8(np.sqrt(np.minimum(C[f], 1))), np.zeros((len(f), 1), np.uint8)], 1)); cols["rm"] = rep(np.stack([u8(ro[f]), u8(me[f]), gl[f].astype(np.uint8), u8(sp[f])], 1))
        if k == 1: uv1 = S["LM"][f].reshape(-1, 2).astype(np.float64); uv1[:, 1] = 1 - uv1[:, 1]; cols["uv1"] = np.round(np.clip(uv1, 0, 1) * 65535).astype(np.uint16); o["zone"] = zone
        elif not isplan and (k != 3 or kd == 1):
            lv = lum(L[0][f] + L[1][f]); cols["day"], cols["lamps"] = (rgb9e5(L[i][f].reshape(-1, 3)) for i in (0, 1))
            if ismv: cols["day1"], cols["lamps1"] = (rgb9e5(L1[i][f].reshape(-1, 3)) for i in (0, 1))
        lod = None
        if k == 2 and not isplan:                                            # levels of detail for everything with light per corner
            lit = [np.sqrt(np.maximum(lum(v[i][f]), 0)).reshape(-1, 1) for v in ((L, L1) if ismv else (L,)) for i in (0, 1)]; grain = [(UV[f] * size[f][:, None]).reshape(-1, 2)] if si >= 0 else []; w = lambda light: [.012] * 3 + [light] * len(lit) + [.05] + [.1] * (2 * len(grain))
            lod = dict(name=name[mat[f[0]]], P=q.reshape(-1, 3) * STEP, A=np.concatenate([N[f].reshape(-1, 3), *lit, rep(np.sqrt(lum(C[f])))[:, None], *grain], 1), body=body[f], lit=3, lits=2, grain=[4 + len(lit), 5 + len(lit)] if grain else None, size=np.broadcast_to(size[f][:, None], UV[f].shape).reshape(-1, 2), steps=[(w(.1), [.0003], [0])], weight=w, alike=([.003, .006], SAME, .05))
            if k_[f[0]] == "leaf": lod.update(grain=None, leaf=([.004] * 3 + [.02] * len(lit) + [.02] + [.03] * (2 * len(grain)), [.02], [0]))      # curved, both sides seen: the picture stays with its corners
        o.update(write(F, cols, P[f], N[f], lv, lod)); o.update({a: 1 for a, v in (("movers", ismv), ("plan", isplan), ("mirror", mirror), ("ceiling", ceil)) if v}); o["box"] = [round(float(v), 3) for v in (*P[f].min((0, 1)), *P[f].max((0, 1)))]
        if ismv: o["rects"] = [[*ways[i], int(home[i])] for i in np.unique(mover[f])]
        elif not isplan: o["rects"] = [[*box(P[f[cell[f] == ce]]), int(ce)] for ce in np.unique(cell[f])]
        chunks.append(o); tris += (o["lod"][0][1] if "lod" in o else o["i"]) // 3
    print(f"{len(chunks)} pieces, {tris} triangles, {sum(o['v'] for o in chunks)} vertices, largest repeat {max(max(o.get('uv', [1])) for o in chunks)}")
    # every region once more, coarse: its soft image in the stone floor while walking, and the reflection pictures of the rooms
    avg = np.array([(made[m].get("map_avg") or [1, 1, 1]) if made[m].get("map") else [1, 1, 1] for m in name], float); rm = np.stack([u8(np.array([made[m].get("rough", .8) for m in name])[mat]), u8(np.array([float(made[m].get("metal") or 0) for m in name])[mat]), gl.astype(np.uint8), u8(sp[:])], 1); maps = Maps(J, ch); f0 = np.flatnonzero(keep & ~mv & ~plan_part & ~glass & ~up & (k_ != "leaf")); count = {}
    for r in np.unique(region[cell[f0]]):
        f = f0[region[cell[f0]] == r]; o = dict(file=rn[r], form="pal_vx", echo=1); o.update(echo(files[rn[r]], f, S, P, N, C * avg[mat], rm, L, slots(np.arange(n), probe[cell]), maps)); o["box"] = [round(float(v), 3) for v in (*P[f].min((0, 1)), *P[f].max((0, 1)))]; o["rects"] = [[*box(P[f[cell[f] == ce]]), int(ce)] for ce in np.unique(cell[f])]; chunks.append(o); count[rn[r]] = o["i"] // 3
    for i in range(2): print(f"light of level {i + 1} differs from level {i} by more than {SAME} on {100 * sum(a[i][0] for a in ALIKE) / max(sum(a[i][1] for a in ALIKE), 1e-9):.1f} % of the area")
    print("coarse copies, triangles:", count, "levels:", [sum(o["lod"][i][1] for o in chunks if "lod" in o) // 3 for i in range(3)])
    line = {mo: along(g["P"], g["N"]) for mo, g in G["models"].items()}; rank = {mo: np.argsort(v) for mo, v in line.items()}      # light points in the order of the file
    # chairs
    seats = []; models = {}; F = files["seats"] = File("seats"); first = D["first"]; until = [*first[1:len(J["seats"])], int(first[-1]) if len(first) > len(J["seats"]) else len(D["seats"])]
    def shade(mo):  # how light falls on a chair of this kind: root of the brightness, one column for each place in the office, by day and by lamp light
        return np.stack([np.sqrt(np.maximum(lum(B["seats"][a:b].astype(np.float64) * k), 0))[line[mo]] for B, k in ((D, WINDOW), (A, 1.)) for s, a, b in zip(J["seats"], first, until) if s["model"] == mo], 1)
    for s, e in enumerate(J["seats"]): at = t3(e["at"]); c = cell_at(at[0], at[2]); seats.append(dict(id=e["id"], model=e["model"], at=[round(float(v), 4) for v in at], turn=round(e["turn"], 5), first=int(first[s]), cell=c, room=int(probe[c])))
    for mo, ml in J["seat_mats"].items():
        p, no, uv, mi = t3(H[mo + "_P"]).astype(np.float64), t3(H[mo + "_N"]).astype(np.float64), H[mo + "_UV"].astype(np.float64), H[mo + "_mat"]; p0 = t3(H[mo + "_P0"]).astype(np.float64); no /= np.maximum(np.linalg.norm(no, axis=-1, keepdims=True), 1e-9); ix = rank[mo][G["models"][mo]["index"]]; lo, hi = p.min((0, 1)), p.max((0, 1)); step = float((hi - lo).max() / 65000); parts = []; md = [made[m] for m in ml]; sid = np.array([sets.of(m, d) for m, d in zip(ml, md)]); lk = [look_of(d, m, sid[i] >= 0) for i, (m, d) in enumerate(zip(ml, md))]
        quad = lambda a: np.concatenate([a, a[:, 2:]], 1)
        for si in np.unique(sid):
            f = np.flatnonzero(sid[mi] == si); rep = lambda a: np.repeat(a, 4, 0); g = lambda i: np.array([l[i] for l in lk])[mi[f]]; pos = np.concatenate([np.round((quad(p[f]).reshape(-1, 3) - lo) / step).astype(np.uint16), np.zeros((len(f) * 4, 1), np.uint16)], 1); cols = dict(pos=pos, nor=octa(quad(no[f]).reshape(-1, 3))); o = dict(file="seats", form="seat_tex" if si >= 0 else "seat_pal")
            if si >= 0:
                sz = np.array([np.broadcast_to(d.get("size", [1, 1]), 2) for d in md], float)[mi[f]]; w = quad(uv[f]) / sz[:, None]; w[..., 1] = 1 - w[..., 1]; w -= np.floor(w.min((0, 1))); R = np.maximum(np.ceil(w.max((0, 1)) - 1e-3), 1); cols["uv"] = np.round(np.clip(w.reshape(-1, 2) / R, 0, 1) * 65535).astype(np.uint16); o.update(mat=int(si), uv=[int(v) for v in R]); cols["tint"] = rep(np.concatenate([u8(np.sqrt(np.minimum(g(0), 6) / 6)), u8(g(1) / 2)[:, None]], 1))
            else: cols["tint"] = rep(np.concatenate([u8(np.sqrt(np.minimum(g(0), 1))), np.zeros((len(f), 1), np.uint8)], 1)); cols["rm"] = rep(np.stack([u8(g(1)), u8(g(2)), np.zeros(len(f), np.uint8), u8(g(4))], 1))
            cols["pid"] = quad(ix[f][..., None]).reshape(-1).astype(np.uint32); o.update(write(F, cols, quad(p[f]), quad(no[f]))); parts.append(o)
        models[mo] = dict(at=[round(float(v), 5) for v in lo], step=step, box=[round(float(v), 4) for v in (*lo, *hi)], parts=parts, points=len(G["models"][mo]["P"]), low=low(F, p, p0, no, mi, ix, lo, step, md, ml, shade(mo)))
        print(f"{mo:13s} {sum(o['i'] for o in parts) // 3:6d} triangles in {len(parts)} parts, lighter {[c // 3 for _, c in models[mo]['low']['lod']]}, other light on {' / '.join(f'{100 * a / b:.1f}' for a, b in ALIKE[-1])} %, light points {models[mo]['points']}")
    F = files["seatlight"] = File("seatlight"); count, (day, lamps) = seat_bytes(F, D, A, J["seats"], line); seatlight = dict(file="seatlight", n=count, w=2048, h=math.ceil(count / 2048), first=[int(v) for v in first[:len(seats)]], day=day, lamps=lamps)
    # reflection rooms: the box, and a free place near its middle to look from
    solid = [Polygon(s["ring"]) for s in plan["solids"] if s["y1"] > .9 and len(s["ring"]) > 2]; rooms = []; au = look.get("auto", dict(base=.3, gain=.5, min=.4, max=2.1))
    for i, pc in enumerate(probes):
        b = [shape[c][0].bounds for c in pc]; x0, z0, x1, z1 = min(v[0] for v in b), min(v[1] for v in b), max(v[2] for v in b), max(v[3] for v in b); area = shapely.union_all([shape[c][0].buffer(.02) for c in pc]); best = None; cm = area.representative_point() if not area.contains(Point((x0 + x1) / 2, (z0 + z1) / 2)) else Point((x0 + x1) / 2, (z0 + z1) / 2)
        for x in np.arange(x0 + .2, x1 - .15, .12):
            for z in np.arange(z0 + .2, z1 - .15, .12):
                q = Point(x, z)
                if not area.contains(q): continue
                d = min([area.exterior.distance(q) if area.geom_type == "Polygon" else 9, *(s.distance(q) for s in solid)]); v = min(d, .9) - .12 * q.distance(cm)
                if best is None or v > best[0]: best = (v, x, z)
        a = np.array([mean["cells"][c]["area"] for c in pc]); E = {k: (np.array([mean["cells"][c][k] for c in pc]) * a[:, None]).sum(0) / max(a.sum(), 1e-6) for k in ("day", "lamps")}; ev = {}
        for sn, s in look["states"].items(): e = lum(E["day"]) * (s["sky"] if sn != "day" else 1) + lum(E["lamps"]) * s["lamps"]; ev[sn] = round(float(np.clip(au["base"] + au["gain"] * math.log2(1 / max(e, 1e-3)), au["min"], au["max"])) + au.get("trim", {}).get(pc[0], 0), 2)
        rooms.append(dict(id=pc[0], cells=pc, min=[round(x0, 3), 0, round(z0, 3)], max=[round(x1, 3), max(shape[c][1] for c in pc), round(z1, 3)], at=[round(float(best[1]), 2), 1.5, round(float(best[2]), 2)], ev=ev))
    R3 = lambda v: [round(float(x), 5) for x in v]; movers = []
    for i, m in enumerate(J["movers"]):
        b = P[mover == i]; o = {k: m[k] for k in ("type", "name", "rest", "click") if k in m}; o.update(thing=m["thing"], box=R3((*b.min((0, 1)), *b.max((0, 1)))))
        if m["type"] == "hinge": o.update(at=R3((m["at"][0] / 1000, m["at"][2] / 1000, m["at"][1] / 1000)), axis=R3((m["axis"][0], m["axis"][2], -m["axis"][1])), turn=round(math.radians(m["deg"]), 5))
        else: o["by"] = R3((m["by"][0] / 1000, m["by"][2] / 1000, m["by"][1] / 1000))
        if m.get("pair"): o["pair"] = next((j for j, e in enumerate(J["movers"]) if m["pair"] in (e["thing"], e["name"])), None)
        movers.append(o)
    table = {k: F.close() for k, F in files.items()}; zones = [dict(id=z, **{k: f"lm/{z}_{k}.exr" for k in ("day", "lamps")}, **{"small_" + k: f"lm/s/{z}_{k}.exr" for k in ("day", "lamps")}) for z in J["zones"]]
    cs = [dict(id=c, room=int(probe[i]), region=rn[region[i]], zone=int(J["zone_of"][i]) if isinstance(J["zone_of"], list) else J["zone_of"][c], ceil=shape[c][1], ring=[[round(float(a), 3) for a in q] for q in shape[c][0].exterior.coords[:-1]]) for i, c in enumerate(cells)]
    json.dump(dict(version=1, fingerprint=J["fingerprint"], grid=dict(at=ORIGIN.tolist(), step=STEP), look=look, sun=dict(json.load(open("build/bake/sun.json")), solid=[[round(v / 1000, 3) for v in ((a[0] - g, a[1] - g, a[2] + g, a[3] + g))] for s in json.load(open("plan/ace_plan.json"))["shafts_closed"] for a, g in [(s["inner"], 40) if "inner" in s else (s["outer"], -60)]]), files=table, regions=rn, rooms=rooms, cells=cs, zones=zones, materials=sets.list, chunks=chunks, lod=LOD, movers=movers, models=models, seats=seats, seatlight=seatlight), open("web/data/scene.json", "w"), separators=(",", ":"))
    v = np.array(list(GRAIN.values())); print(f"pictures on lighter shapes: {v[:, 1].sum():.0f} of {v[:, 0].sum():.0f} triangles stretched, {v[:, 3].sum():.1f} of {v[:, 2].sum():.0f} m2; most:", ", ".join(f"{n} {w[1]} ({w[3]:.2f} m2)" for n, w in sorted(GRAIN.items(), key=lambda w: -w[1][3])[:8]))
    print("corners of the coarser copies: put right, looked at", FIXED); LIGHTER.close(); tot = lambda d: sum(os.path.getsize(os.path.join(r, f)) for r, _, fs in os.walk(d) for f in fs if "/s" != r[-2:]) / 1e6
    print("rooms", [(r["id"], r["at"][0], r["at"][2], r["ev"]["day"], r["ev"]["night"]) for r in rooms]); print("files", {k: f"{v['bytes'] / 1e6:.1f}>{v['packed'] / 1e6:.2f}" for k, v in table.items()}); print(f"MB: geo {tot('web/data/geo'):.1f}, tex {tot('web/data/tex'):.1f}, light maps {tot('web/data/lm'):.1f}, scene.json {os.path.getsize('web/data/scene.json') / 1e6:.2f}"); print(f"EXPORT OK {time.time() - t0:.0f} s")


def low(F, p, p0, no, mi, pid, lo, step, md, ml, light):
    """Light copies of a chair as one piece without pictures, three levels: some metres away, far away, for the floor's image and the reflection pictures.
    The light counts too, so that the shading stays and the change from one copy to the next is not seen: compared for every place where such a chair stands, in fields as large as 8 pixels are at that distance, and less on dark parts, where light hardly shows.
    Measured on p0, the places before front and back of thin cloth were moved apart, so that both collapse alike."""
    solid = ~np.array([bool(d.get("alpha_map")) for d in md])[mi]; p, p0, no, mi, pid = (v[solid] for v in (p, p0, no, mi, pid))      # the woven back is drawn whole at every distance: never a second time as a solid sheet
    quad = lambda a: np.concatenate([a, a[:, 2:]], 1); rep = lambda a: np.repeat(a, 4, 0); m = len(p); col = np.array([np.minimum(lin(d.get("color", "#888888")), 1) for d in md])[mi]; q = np.array([look_of(d, k, False)[1:5] for k, d in zip(ml, md)], float)[mi]
    cols = dict(pos=np.concatenate([np.round((quad(p).reshape(-1, 3) - lo) / step).astype(np.uint16), np.zeros((m * 4, 1), np.uint16)], 1), nor=octa(quad(no).reshape(-1, 3)), tint=rep(np.concatenate([u8(np.sqrt(col)), np.zeros((m, 1), np.uint8)], 1)), rm=rep(np.stack([u8(q[:, 0]), u8(q[:, 1]), np.zeros(m, np.uint8), u8(q[:, 3])], 1)), pid=quad(pid[..., None]).reshape(-1).astype(np.uint32))
    C, V = places(light); r = C.shape[1]; A = np.concatenate([quad(no).reshape(-1, 3), rep(np.sqrt(lum(col)))[:, None], C[quad(pid[..., None]).reshape(-1)] * rep(np.sqrt(lum(col) / .6).clip(.2, 1))[:, None]], 1)
    return dict(file="seats", form="seat_pal", **write(F, cols, quad(p), quad(no), None, dict(P=quad(p0).reshape(-1, 3), A=A, body=hang(quad(p0), mi), lit=4, lits=r, steps=[], weight=lambda w: [.012] * 3 + [.05] + [w] * r, alike=([.0018, .005, .014], SAME, .1, V, .03, (.07, .16, .16)))))


if __name__ == "__main__": main()
