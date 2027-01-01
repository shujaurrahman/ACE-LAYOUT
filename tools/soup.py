"""Dump build/office.blend once for the bake and for the browser export, so that light and geometry always belong together.
  .venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/soup.py
build/soup.npz: one row per face (4 corners, a triangle repeats its last corner), Blender metres, moving parts SHUT, objects by name.
  P N (n,4,3)  UV LM (n,4,2)  T (n,3)  mat light(0 none 1 light map 2 per corner) zone cell chart coll thing mover (-1 none)
build/soup.json: names of materials, things, movers, seats, fingerprint.  build/chairs.npz: the light copies of the makers' models (one set of arrays per model; P0 = places before front and back of thin cloth were moved apart, for the lighter levels)."""
import bpy, hashlib, json, math, os, subprocess, sys
import numpy as np
from mathutils import Matrix, Vector
from mathutils.bvhtree import BVHTree
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import office_lib as ol
from lod import Lod
COLL = ["SHELL", "GLASS", "DOORS", "CEILING", "FURNITURE", "PLANTS", "DETAIL", "PLANVIEW"]; mats, things, movers = [], [], []; rows = []
C = np.load(ol.ROOT + "/build/ready/_cells.npz"); ZONE = C["zone"]


def corners(me, M):
    """Faces of a mesh as quads. Faces with more corners are cut into triangles."""
    nl, np_ = len(me.loops), len(me.polygons); st = np.empty(np_, np.int32); me.polygons.foreach_get("loop_start", st); tot = np.empty(np_, np.int32); me.polygons.foreach_get("loop_total", tot); vi = np.empty(nl, np.int32); me.loops.foreach_get("vertex_index", vi)
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3).astype(np.float64); R = np.array(M); co = co @ R[:3, :3].T + R[:3, 3]; no = np.empty(nl * 3, np.float32); me.corner_normals.foreach_get("vector", no); no = no.reshape(-1, 3).astype(np.float64) @ np.linalg.inv(R[:3, :3]); no /= np.maximum(np.linalg.norm(no, axis=1, keepdims=True), 1e-9)
    if (tot <= 4).all(): f = np.arange(np_); L = np.stack([st, st + 1, st + 2, st + np.minimum(tot, 4) - 1], 1)
    else:
        f, L = [], []
        for i in range(np_):
            if tot[i] <= 4: f.append(i); L.append([st[i], st[i] + 1, st[i] + 2, st[i] + tot[i] - 1])
            else: me.calc_loop_triangles(); break
        if len(f) < np_:
            t = np.empty(len(me.loop_triangles) * 3, np.int32); me.loop_triangles.foreach_get("loops", t); t = t.reshape(-1, 3); f = np.empty(len(t), np.int32); me.loop_triangles.foreach_get("polygon_index", f); L = np.concatenate([t, t[:, 2:]], 1)
        f, L = np.asarray(f), np.asarray(L)
    P, N = co[vi[L]], no[L]; bad = np.linalg.norm(N, axis=2) < .5                # a corner without direction gets the direction of its face
    if bad.any(): g = np.cross(P[:, 2] - P[:, 0], P[:, 3] - P[:, 1]); g3 = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]); g = np.where(np.linalg.norm(g, axis=1, keepdims=True) > 1e-12, g, g3); g /= np.maximum(np.linalg.norm(g, axis=1, keepdims=True), 1e-12); N = np.where(bad[..., None], g[:, None], N)
    return f, L, P.astype(np.float32), N.astype(np.float32)


def uv_of(me, name, L):
    l = me.uv_layers.get(name)
    if l is None: return np.zeros((*L.shape, 2), np.float32)
    a = np.empty(len(me.loops) * 2, np.float32); l.data.foreach_get("uv", a); return a.reshape(-1, 2)[L]


def number(li, x):
    if x not in li: li.append(x)
    return li.index(x)


for o in sorted((o for o in bpy.context.scene.objects if o.type == "MESH"), key=lambda o: o.name):
    me = o.data; c = o.users_collection[0].name
    if c not in COLL: continue
    mv = json.loads(o["move"]) if "move" in o else None; M = o.matrix_world if not mv else Matrix.Translation(ol.to3(mv["at"])) if mv["type"] == "hinge" else Matrix.Identity(4)
    if "UV" not in me.uv_layers: ol.box_uv(me)
    f, L, P, N = corners(me, M); n = len(f); g = lambda k, d: np.full(n, d, np.int32)
    def face(k, d):
        a = me.attributes.get(k)
        if a is None: return g(k, d)
        v = np.empty(len(me.polygons), np.int32); a.data.foreach_get("value", v); return v[f]
    t = me.attributes.get("tint"); T = np.ones((n, 3), np.float32)
    if t: v = np.empty(len(me.polygons) * 4, np.float32); t.data.foreach_get("color", v); T = v.reshape(-1, 4)[f, :3]
    mi = np.empty(len(me.polygons), np.int32); me.polygons.foreach_get("material_index", mi); slot = np.array([number(mats, m.name) for m in me.materials]); cell = face("cell", -1)
    if (cell < 0).any():                                                 # a white stand-in: look its place up
        m = P.mean((0, 1)); r = C["grid"]; cell[:] = r[min(max(int((-m[1] - C["z0"]) / .02), 0), r.shape[0] - 1), min(max(int((m[0] - C["x0"]) / .02), 0), r.shape[1] - 1)]
    k = -1
    if mv: k = len(movers); movers.append({**mv, "name": mv.get("name") or o.name, "thing": o.name})
    things.append(dict(name=o.name, id=o.get("plan_id"), module=o.get("module"), coll=c, stand_in=bool(o.get("stand_in", False)), note=o.get("note")))
    rows.append(dict(P=P, N=N, UV=uv_of(me, "UV", L), LM=uv_of(me, "LM", L), T=T, mat=slot[np.minimum(mi, len(slot) - 1)][f], light=face("light", 2), zone=face("zone", -1), cell=cell, chart=face("chart", -1), coll=g("", COLL.index(c)), thing=g("", len(things) - 1), mover=g("", k)))
A = {k: np.concatenate([r[k] for r in rows]) for k in rows[0]}
for k in ("mat", "light", "zone", "cell", "coll", "mover"): A[k] = A[k].astype(np.int16)
made = {m: json.loads(bpy.data.materials[m]["made"]) for m in mats if "made" in bpy.data.materials[m]}

def open_faces():
    """Faces one can see from somewhere, however dark they are, like the strip behind a joint: a ray gets more than 50 mm away from them. Parts that move do not count as a cover, glass neither.
    Straight rays along both diagonals every 2.5 mm find every joint that crosses the face, slanted ones what lies behind a lip."""
    P = A["P"].astype(np.float64); n = np.cross(P[:, 2] - P[:, 0], P[:, 3] - P[:, 1]); n *= np.sign((n * A["N"].sum(1)).sum(1))[:, None]; l = np.linalg.norm(n, axis=1); n /= np.maximum(l, 1e-12)[:, None]
    solid = np.flatnonzero((A["mover"] < 0) & ~np.isin(A["coll"], (COLL.index("GLASS"), COLL.index("PLANVIEW"))) & (l > 1e-10)); tree = BVHTree.FromPolygons(P[solid].reshape(-1, 3).tolist(), np.arange(len(solid) * 4).reshape(-1, 4).tolist()); out = np.ones(len(P), bool); tests = 0
    free = lambda p, d: tree.ray_cast(Vector(p), Vector(d), .05)[0] is None
    for i in solid[A["light"][solid] > 0]:
        a, b, c, d = P[i]; m = n[i]; up = m * .0003
        if free((a + b + c + d) / 4 + up, m): continue
        tests += 1; ok = False
        for p, q in ((a, c), (b, (a + c) / 2 if (d == c).all() else d)):
            k = min(int(np.linalg.norm(q - p) / .0025) + 2, 400); t = ((np.arange(k) + .5) / k)[:, None]
            if any(free(x, m) for x in p + (q - p) * t + up): ok = True; break
        if not ok:
            h = np.array([1., 0, 0]) if abs(m[0]) < .9 else np.array([0, 1., 0]); u = np.cross(m, h); u /= np.linalg.norm(u); v = np.cross(m, u)
            for s, t in ((.06, .5), (.94, .5), (.5, .06), (.5, .94), (.5, .5), (.1, .1), (.9, .1), (.9, .9), (.1, .9)):
                x = (a * (1 - s) + b * s) * (1 - t) + (d * (1 - s) + c * s) * t + up
                if any(free(x, m * z + (u * np.cos(w) + v * np.sin(w)) * np.sqrt(1 - z * z)) for z in (.82, .34) for w in np.arange(8) * np.pi / 4): ok = True; break
        out[i] = ok
    print(f"OPEN: {tests} faces lie close behind something, {int((~out).sum())} of them cannot be seen from anywhere"); return out


A["seen"] = open_faces()

def outside(name, P, N, UV, S):
    """The makers' meshes hold inner layers nobody can see and faces that point inwards. 64 rays from four places on both sides of every face decide:
    faces no ray gets out of go (a ring around the visible ones stays), faces that are open only at the back are turned round."""
    key = hashlib.sha1(P.tobytes() + b"1").hexdigest()[:16]; store = ol.path(f"build/outside_{name}_{key}.npz")
    if os.path.exists(store): z = np.load(store); keep, turn = z["keep"], z["turn"]
    else:
        tree = BVHTree.FromPolygons(P.reshape(-1, 3).tolist(), np.arange(len(P) * 3).reshape(-1, 3).tolist(), all_triangles=True); k = np.arange(16); z = 1 - (k + .5) / 16; a = k * 2.399963; D = np.stack([np.sqrt(1 - z * z) * np.cos(a), np.sqrt(1 - z * z) * np.sin(a), z], 1)
        n = N.sum(1); n /= np.maximum(np.linalg.norm(n, axis=1, keepdims=True), 1e-9); h = np.where(np.abs(n[:, :1]) < .9, [[1., 0, 0]], [[0, 1., 0]]); u = np.cross(n, h); u /= np.maximum(np.linalg.norm(u, axis=1, keepdims=True), 1e-9); v = np.cross(n, u); W = np.array([[1, 1, 1], [4, 1, 1], [1, 4, 1], [1, 1, 4]]) / np.array([[3], [6], [6], [6]]); free = np.zeros((len(P), 2))
        for i in range(len(P)):
            for s, g in enumerate((1, -1)):
                for w in range(4):
                    c, q = np.cos(w * .9), np.sin(w * .9); d = (D[:, :1] * c - D[:, 1:2] * q) * u[i] + (D[:, :1] * q + D[:, 1:2] * c) * v[i] + D[:, 2:] * n[i] * g; o = Vector(W[w] @ P[i] + n[i] * g * .0004)
                    free[i, s] += sum(tree.ray_cast(o, Vector(x), 2.)[0] is None for x in d)
        free /= 64; seen = free.max(1) > 0; _, vx = np.unique(np.round(P.reshape(-1, 3) * 2e4).astype(np.int64), axis=0, return_inverse=True); vx = vx.reshape(-1, 3); lit = np.zeros(vx.max() + 1, bool); lit[vx[seen]] = True; keep = lit[vx].any(1); turn = (free[:, 1] > .06) & (free[:, 0] < .25 * free[:, 1]); np.savez(store, keep=keep, turn=turn)
    P, N, UV = P.copy(), N.copy(), UV.copy(); P[turn] = P[turn][:, ::-1]; N[turn] = -N[turn][:, ::-1]; UV[turn] = UV[turn][:, ::-1]; print(f"{name}: {(~keep).sum()} hidden faces dropped, {(turn & keep).sum()} turned round, {keep.sum()} stay"); return P[keep], N[keep], UV[keep], S[keep]


def apart(name, P, N, UV, S):
    """No two faces in the same place, also inside the makers' models (tools/chairs_apart.py; it needs a library Blender's Python has not)."""
    a, b = ol.path("build/apart_in.npz"), ol.path("build/apart_out.npz"); np.savez(a, P=P, N=N); r = subprocess.run([ol.path(".venv/bin/python"), "-W", "ignore", ol.path("tools/chairs_apart.py"), a, b], capture_output=True, text=True, env={k: v for k, v in os.environ.items() if not k.startswith("PYTHON")})
    if r.returncode: raise SystemExit("chairs_apart: " + r.stderr[-400:])
    z = np.load(b); print(f"{name}: {r.stdout.strip()}"); os.remove(a); os.remove(b); k = z["keep"]; return z["P"].astype(P.dtype), N[k], UV[k], S[k], P[k]


def rounded(P, S, deg):
    """New surface directions: the makers' own are spoilt by faces that pointed inwards. At every place the faces that follow each other at less than `deg` (per face) share one direction; large faces count more."""
    f = np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0]).astype(np.float64); ar = np.linalg.norm(f, axis=1); u = f / np.maximum(ar, 1e-15)[:, None]; w = np.repeat(ar, 3); face = np.repeat(np.arange(len(P)), 3); q = np.concatenate([np.round(P.reshape(-1, 3) * 2e4), np.repeat(S, 3)[:, None]], 1).astype(np.int64)
    _, g = np.unique(q, axis=0, return_inverse=True); g = g.ravel(); order = np.argsort(g, kind="stable"); cut = np.r_[0, np.flatnonzero(np.diff(g[order])) + 1, len(g)]; N = np.zeros((len(g), 3)); c = np.cos(np.radians(deg))
    for i, j in zip(cut[:-1], cut[1:]):
        k = order[i:j]; n = u[face[k]]; r = n @ n.T > c[face[k]][:, None]
        for _ in range(4): r = (r.astype(np.float32) @ r) > 0
        N[k] = (r * w[k]) @ n
    l = np.linalg.norm(N, axis=1, keepdims=True); N = np.where(l > 1e-12, N / np.maximum(l, 1e-15), u[face]); return N.reshape(-1, 3, 3).astype(np.float32)


def lighter(name, P, N, UV, S):
    """The browser's copy of a maker's model: fewer triangles where the surface allows it (tools/lod.py), every part keeps its curves. Cloth and mesh may be .4 mm off, legs and mechanics .7 mm."""
    soft = np.array([any(k in x for k in ("fabric", "leather", "mesh")) for x in seat_mats[name]])[S]; N = rounded(P, S, np.where(soft, 62, 38)); got = [thin(P[k], N[k], S[k], e) for k, e in ((soft, .00025), (~soft, .0003)) if k.any()]; P, N, UV, S_ = (np.concatenate([g[i] for g in got]) for i in range(4))
    print(f"{name}: {len(soft)} -> {len(P)} triangles, per material " + " ".join(f"{(S_ == i).sum()}" for i in range(S.max() + 1))); return P, N, UV, S_


def thin(P, N, S, error):
    q = np.concatenate([np.round(P.reshape(-1, 3) * 2e4), np.round(N.reshape(-1, 3) * 500), np.repeat(S, 3)[:, None]], 1).astype(np.int64); _, first, inv = np.unique(q, axis=0, return_index=True, return_inverse=True); p, n = P.reshape(-1, 3)[first], N.reshape(-1, 3)[first]; s = S[first // 3]
    global LOD; LOD = globals().get("LOD") or Lod(); t = LOD(p, n, [.004] * 3, inv.reshape(-1, 3), S, [error], [1])[0]; t = t[np.linalg.norm(np.cross(p[t[:, 1]] - p[t[:, 0]], p[t[:, 2]] - p[t[:, 0]]), axis=1) > 1e-10]; P, N, S_ = p[t], n[t], s[t[:, 0]]
    g = np.abs(np.cross(P[:, 1] - P[:, 0], P[:, 2] - P[:, 0])).argmax(1); UV = np.where((g == 0)[:, None, None], P[..., [1, 2]], np.where((g == 1)[:, None, None], P[..., [0, 2]], P[..., [0, 1]])); return P, N, UV, S_


# ---- seats and sofas: the browser's copies, and where they stand
seats = [dict(id=o["plan_id"], model=o["product"], at=[round(v, 5) for v in o.location], turn=round(o.rotation_euler.z, 5)) for o in sorted(bpy.context.scene.objects, key=lambda o: o.name) if "product" in o]; have = sorted({s["model"] for s in seats}); lib = ol.Library()
new = {m: bpy.data.collections[m] for m in have}; ol.dress_chairs(lib)
for c in new.values(): bpy.context.scene.collection.children.link(c)
bpy.context.view_layer.update(); dg = bpy.context.evaluated_depsgraph_get(); H = {}; seat_mats = {}
for m, c in new.items():
    got = []
    for o in sorted(c.objects, key=lambda o: o.name):
        if o.type != "MESH": continue
        e = o.evaluated_get(dg); me = e.to_mesh(); f, L, P, N = corners(me, o.matrix_world); tri = np.concatenate([np.stack([L[:, 0], L[:, 1], L[:, 2]], 1), np.stack([L[:, 0], L[:, 2], L[:, 3]], 1)[L[:, 3] != L[:, 2]]]); ix = np.concatenate([np.arange(len(f)), np.flatnonzero(L[:, 3] != L[:, 2])]); w = np.concatenate([np.tile([0, 1, 2], (len(f), 1)), np.tile([0, 2, 3], (len(ix) - len(f), 1))])
        uv = uv_of(me, "UV", L); r = np.arange(len(ix))[:, None]; name = o.data.materials[0].name; seat_mats.setdefault(m, []); got.append((P[ix[:, None], w], N[ix[:, None], w], uv[ix[:, None], w], np.full(len(ix), number(seat_mats[m], name), np.int16))); e.to_mesh_clear()
    P, N, UV, S, P0 = apart(m, *lighter(m, *outside(m, *(np.concatenate([g[i] for g in got]) for i in range(4))))); H[m + "_P"], H[m + "_N"], H[m + "_UV"], H[m + "_mat"], H[m + "_P0"] = P.astype(np.float32), N.astype(np.float32), UV.astype(np.float32), S, P0.astype(np.float32)
    made.update({n: json.loads(bpy.data.materials[n]["made"]) for n in seat_mats[m]})
print_ = hashlib.sha1(A["P"].tobytes() + A["LM"].tobytes() + b"".join(H[k].tobytes() for k in sorted(H) if k.endswith("_P"))).hexdigest()[:16]
np.savez(ol.ROOT + "/build/soup.npz", **A); np.savez(ol.ROOT + "/build/chairs.npz", **H)
json.dump(dict(fingerprint=print_, coll=COLL, cells=C["names"].tolist(), zones=C["zones"].tolist(), zone_of=ZONE.tolist(), materials=mats, made=made, things=things, movers=movers, seats=seats, seat_mats=seat_mats), open(ol.ROOT + "/build/soup.json", "w"))
tri = lambda m: int((A["P"][m][:, 3] != A["P"][m][:, 2]).any(1).sum() + m.sum()); li = A["light"]
print(f"SOUP OK {print_}: {len(A['P'])} faces, {tri(li > -1)} triangles (light map {tri(li == 1)}, per corner {tri(li == 2)}, none {tri(li == 0)}), {len(things)} things, {len(movers)} movers, {len(mats)} materials, {len(seats)} seats of {len(have)} models: " + ", ".join(f"{m} {len(H[m + '_P'])}" for m in have))
