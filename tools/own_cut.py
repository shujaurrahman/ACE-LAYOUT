"""Every board and every rib gets its own piece of veneer: the grain is shifted per board (same object, same tint) and per rib (narrow strips of ribbed fronts), as a joiner would lay it.
Only the place in the wood picture changes, never the geometry. Used by tools/export_web.py for the browser, by tools/stills.py and tools/deliver_blend.py for Blender."""
import zlib
import numpy as np

WOOD = ("oak_smoked", "oak_light", "oak_table", "stone_brand")      # and the slabs of the brand wall: no two are cut alike
SIZE = np.array([2.4, 1.2])


def _join(n, a, b):
    """Groups of faces that touch: smallest number spreads until nothing changes."""
    g = np.arange(n)
    while True:
        m = np.minimum(g[a], g[b]); h = g.copy(); np.minimum.at(h, a, m); np.minimum.at(h, b, m); h = h[h]
        if (h == g).all(): return g
        g = h


def shift(P, N, UV, T, thing):
    """P, N (n,4,3) corners and normals in metres, UV (n,4,2) in metres along and across the grain, T (n,3) tint, thing (n) number that is stable for an object. Returns the UV moved per board or rib."""
    n = len(P)
    if not n: return UV
    q = np.round(P.reshape(-1, 3) * 1e4).astype(np.int64); m = N.reshape(-1, 3); face = np.repeat(np.arange(n), 4); a, b = [], []
    for o in (0., .5):
        k = np.c_[np.repeat(thing, 4).astype(np.int64), q, np.floor(m * 6 + o).astype(np.int64)]; _, i = np.unique(k, axis=0, return_inverse=True); i = i.ravel(); s = np.argsort(i, kind="stable"); same = i[s][1:] == i[s][:-1]; a.append(face[s][1:][same]); b.append(face[s][:-1][same])
    _, g = np.unique(_join(n, np.concatenate(a), np.concatenate(b)), return_inverse=True); g = g.ravel(); c = g.max() + 1; lo = np.full((c, 2), 1e9); hi = -lo; np.minimum.at(lo, g, UV.min(1)); np.maximum.at(hi, g, UV.max(1)); e = hi - lo; rib = ((e[:, 1] < .045) & (e[:, 0] > .1))[g]
    _, t = np.unique(np.c_[thing, np.round(T * 400)], axis=0, return_inverse=True); t = t.ravel(); num = lambda x, y: np.array([zlib.crc32(b"%d %d" % v) for v in zip(x.tolist(), y.tolist())], np.uint32)
    first = np.full(c, n); np.minimum.at(first, g, np.arange(n)); base = np.full(thing.max() + 1, n); np.minimum.at(base, thing, np.arange(n)); start = np.full(t.max() + 1, n); np.minimum.at(start, t, np.arange(n))
    h = np.where(rib, num(thing, first[g] - base[thing]), num(thing, 7_000_000 + start[t] - base[thing])); d = np.c_[h % 4093 / 4093., h // 4093 % 4093 / 4093.] * SIZE
    u = UV + d[:, None]; low = np.full((c, 2), 1e9); np.minimum.at(low, g, u.min(1)); tl = np.full((t.max() + 1, 2), 1e9); np.minimum.at(tl, t, u.min(1))                     # back near 0, the picture repeats there
    return u - (np.floor(np.where(rib[:, None], low[g], tl[t]) / SIZE) * SIZE)[:, None]


def scene():
    """The same for the open Blender scene."""
    import bpy
    done = 0
    for me in {o.data for o in bpy.context.scene.objects if o.type == "MESH"}:
        slot = np.array([bool(m) and m.name.split("|")[0] in WOOD for m in me.materials] or [False]); uv = me.uv_layers.get("UV"); tint = me.attributes.get("tint")
        if not slot.any() or uv is None or me.get("own_cut"): continue
        f = len(me.polygons); get = lambda c, a, k, t=np.float32: (lambda x: (c.foreach_get(a, x), x)[1])(np.empty(k, t)); mi = np.minimum(get(me.polygons, "material_index", f, np.int32), len(slot) - 1); w = np.where(slot[mi])[0]
        st, ct = get(me.polygons, "loop_start", f, np.int32)[w], get(me.polygons, "loop_total", f, np.int32)[w]; co = get(me.vertices, "co", len(me.vertices) * 3).reshape(-1, 3); vi = get(me.loops, "vertex_index", len(me.loops), np.int32); no = get(me.corner_normals, "vector", len(me.loops) * 3).reshape(-1, 3)
        L = st[:, None] + np.minimum(np.arange(4)[None], ct[:, None] - 1); a = get(uv.data, "uv", len(me.loops) * 2).reshape(-1, 2); T = np.ones((len(w), 3))
        if tint is not None: x = get(tint.data, "color", len(tint.data) * 4).reshape(-1, 4)[:, :3]; T = x[{"CORNER": st, "POINT": vi[st], "FACE": w}[tint.domain]]
        new = shift(co[vi[L]], no[L], a[L].astype(float), T, np.zeros(len(w), np.int64) + zlib.crc32(me.name.encode()) % 9973); d = new[:, 0] - a[st]; k = np.repeat(np.arange(len(w)), ct); l = np.concatenate([np.arange(s, s + c) for s, c in zip(st, ct)]); a[l] += d[k]; uv.data.foreach_set("uv", a.ravel()); me["own_cut"] = 1; done += 1
    print("own cut of veneer on", done, "meshes")
