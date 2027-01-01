"""Light bake. Reads build/soup.npz (tools/soup.py) and uses the materials, lamps and sky of build/office.blend.
  .venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/bake.py -- [--spp=32] [--points=128] [--zones=a,b] [--what=lm,vx] [--light=day,lamps]
  ... -- --glass      how much of the sun the window glass lets through (written to build/bake/glass.json)
  ... -P tools/bake.py -- --test          white furnace and point test, prints what comes out
Writes build/bake/lm_<zone>_<light>.npy (half float, h x w x 4, row 0 at the bottom, alpha 1 = this texel lies on a face) and vx_<light>.npz.
Value = light that arrives, divided by pi, without the colour of the surface. DAY = sky, and the sun's light after its first bounce. The sun's direct light is not in it: the browser adds that live (web/src/engine/sun.js).
LAMPS = all lamps at full strength with a black sky."""
import bpy, json, math, os, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import office_lib as ol, lightpoints as lp
A = dict(a.lstrip("-").split("=", 1) if "=" in a else (a.lstrip("-"), "1") for a in (sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else [])); OUT = ol.ROOT + "/build/bake"; os.makedirs(OUT, exist_ok=True); T0 = time.time()
S = bpy.context.scene; L = ol.look(); say = lambda *a: print(f"[{time.time() - T0:6.1f}]", *a, flush=True); ID = np.array([1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0])


def settings(spp):
    ol.setup_render(spp, L, texture_limit="512", denoise=False); c = S.cycles; c.use_adaptive_sampling = False; c.samples = spp; b = S.render.bake; b.use_pass_direct = b.use_pass_indirect = True; b.use_pass_color = False; b.margin = 0; b.use_clear = True; b.use_selected_to_active = False; b.target = "IMAGE_TEXTURES"
    c.max_bounces = 12; c.diffuse_bounces = 10; c.sample_clamp_indirect = 6


def picture(w, h):
    im = bpy.data.images.get("BAKE")
    if im and tuple(im.size) != (w, h): bpy.data.images.remove(im); im = None
    if im is None: im = bpy.data.images.new("BAKE", w, h, alpha=True, float_buffer=True); im.colorspace_settings.name = "Non-Color"
    for m in bpy.data.materials:
        if m.node_tree and "baked" in m: k = m.node_tree.nodes["BAKE"]; k.image = im; m.node_tree.nodes.active = k
    return im


def bakeable(m):
    """At the measured point every material is plain white, for all other rays it stays what it is. So metals, films and dark wood are measured right and still colour the light around them."""
    if "baked" in m: return m
    N = m.node_tree; o = next(n for n in N.nodes if n.type == "OUTPUT_MATERIAL"); li = o.inputs[0].links; k = N.nodes.new("ShaderNodeTexImage"); k.name = "BAKE"; k.select = True
    if li: src = li[0].from_socket; mix = N.nodes.new("ShaderNodeMixShader"); d = N.nodes.new("ShaderNodeBsdfDiffuse"); d.inputs[0].default_value = (.8, .8, .8, 1); N.links.new(N.nodes.new("ShaderNodeLightPath").outputs["Is Camera Ray"], mix.inputs[0]); N.links.new(src, mix.inputs[1]); N.links.new(d.outputs[0], mix.inputs[2]); N.links.new(mix.outputs[0], o.inputs[0])
    m["baked"] = 1; return m


def white():
    m = bpy.data.materials.get("PROBE") or bpy.data.materials.new("PROBE")
    if "baked" not in m: m.use_nodes = True; N = ol.Net(m.node_tree); N.t.links.new(N.n("BsdfDiffuse", None, Color=(.8, .8, .8, 1)).outputs[0], N.n("OutputMaterial").inputs[0]); k = N.n("TexImage"); k.name = "BAKE"; k.select = True; m["baked"] = 1
    return m


def mesh(name, V, uvs, mats, slot, normals=None, tint=None, origin=None):
    """V (n,4,3) with double last corner for triangles. uvs {name: (n,4,2)}, the first is the one the textures use, the last one the bake writes to."""
    tri = np.abs(V[:, 3] - V[:, 2]).max(1) < 1e-9; use = np.ones((len(V), 4), bool); use[tri, 3] = False; c = use.sum(1); v = V[use] - (0 if origin is None else np.asarray(origin)); me = bpy.data.meshes.new(name); me.vertices.add(len(v)); me.vertices.foreach_set("co", v.astype(np.float32).ravel()); me.loops.add(len(v)); me.loops.foreach_set("vertex_index", np.arange(len(v), dtype=np.int32)); me.polygons.add(len(V)); me.polygons.foreach_set("loop_start", np.concatenate([[0], np.cumsum(c)[:-1]]).astype(np.int32)); me.polygons.foreach_set("material_index", slot.astype(np.int32))
    for m in mats: me.materials.append(m)
    me.update(calc_edges=True)
    for k, a in uvs.items(): l = me.uv_layers.new(name=k); l.data.foreach_set("uv", a[use].astype(np.float32).ravel())
    li = me.uv_layers; li[0].active_render = True; li.active = li[len(li) - 1]
    if tint is not None: t = me.attributes.new("tint", "FLOAT_COLOR", "FACE"); t.data.foreach_set("color", np.concatenate([tint, np.ones((len(tint), 1))], 1).astype(np.float32).ravel())
    if normals is not None: me.normals_split_custom_set(normals[use].astype(np.float32))
    ob = bpy.data.objects.new(name, me); S.collection.objects.link(ob); return ob


def bake(ob, w, h):
    im = picture(w, h)
    for o in S.objects: o.select_set(False)
    ob.select_set(True); bpy.context.view_layer.objects.active = ob; bpy.ops.object.bake(type="DIFFUSE", pass_filter={"DIRECT", "INDIRECT"}, margin=0, use_clear=True, target="IMAGE_TEXTURES"); a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); return a.reshape(h, w, 4)


def probes(P, N, spp, block=1 << 20, width=1024):
    """Light at free points: a tiny white triangle for each one, laid so that it covers exactly one pixel. No other ray sees the triangles."""
    out = np.empty((len(P), 3), np.float32); S.cycles.samples = spp
    for a in range(0, len(P), block):
        p, n = P[a:a + block], N[a:a + block]; m = len(p); h = math.ceil(m / width); i = np.arange(m); px = np.stack([i % width, i // width], 1).astype(float); t = np.where(np.abs(n[:, 2:]) < .9, [[0, 0, 1.]], [[1., 0, 0]]); u = np.cross(t, n); u /= np.linalg.norm(u, axis=1, keepdims=True); v = np.cross(n, u)
        c = np.array([[.05, .1], [.95, .1], [.5, 1.3]]); r = .0012; V = np.stack([p + ((x - .5) * u + (y - .5) * v) * r for x, y in c], 1); uv = np.stack([(px + k) / (width, h) for k in c], 1); ob = mesh("PROBES", lp.as_quads(V), {"LM": lp.as_quads(uv)}, [white()], np.zeros(m))
        for k in ("camera", "diffuse", "glossy", "transmission", "shadow"): setattr(ob, "visible_" + k, False)
        ob.visible_volume_scatter = True; b = bake(ob, width, h).reshape(-1, 4)[:m]; miss = int((b[:, 3] < .5).sum()); out[a:a + block] = b[:, :3]; bpy.data.objects.remove(ob); bpy.data.meshes.remove(bpy.data.meshes["PROBES"])
        if miss: say(f"WARNING {miss} of {m} light points were not baked")
    return out


def lights(kind):
    """day: sky and sun.  lamps: every lamp at full strength, no sky."""
    bpy.context.scene.cycles.sample_clamp_indirect = 20 if kind == "day" else 0      # cutting off bright hits costs light: the reception lost 4 % of its lamp light at 6
    if kind == "day": ol.set_world(L, "day"); sun("indirect")
    else: w = bpy.data.worlds.get("BLACK") or bpy.data.worlds.new("BLACK"); w.use_nodes = True; N = ol.Net(w.node_tree); N.t.links.new(N.n("Background", None, Color=(0, 0, 0, 1), Strength=0.).outputs[0], N.n("OutputWorld").inputs[0]); S.world = w
    for o in S.objects:
        if o.type == "LIGHT": day = o.data.type == "SUN" or o.name.startswith("PORTAL_"); o.hide_render = day != (kind == "day"); o.data.energy = o.get("watt", o.data.energy)


def sun(part):
    """part: indirect = only light that has bounced at least once.  direct = only the ray that comes straight from the sun."""
    li = next(o for o in S.objects if o.type == "LIGHT" and o.data.type == "SUN").data; li.use_nodes = True; t = li.node_tree; t.nodes.clear(); N = t.nodes.new
    o = next(o for o in S.objects if o.type == "LIGHT" and o.data is li); d = o.matrix_world.to_3x3().normalized().col[2]                                  # the browser's sun: direction in its axes, light on a surface that faces the sun
    json.dump(dict(dir=[round(float(v), 5) for v in (d.x, d.z, -d.y)], light=[round(float(c) * li.energy / math.pi, 4) for c in li.color]), open(f"{OUT}/sun.json", "w"))
    p, m, e, o = N("ShaderNodeLightPath"), N("ShaderNodeMath"), N("ShaderNodeEmission"), N("ShaderNodeOutputLight"); m.operation = {"indirect": "GREATER_THAN", "direct": "LESS_THAN"}[part]; m.inputs[1].default_value = 1.5
    t.links.new(p.outputs["Ray Depth"], m.inputs[0]); t.links.new(m.outputs[0], e.inputs["Strength"]); t.links.new(e.outputs[0], o.inputs[0])


def glass(obj):
    """Share of the sun that comes through the window glass, in red, green and blue: direct light on flat points 1 m above the floor, divided by what would arrive without glass."""
    lights("lamps"); o = next(o for o in S.objects if o.type == "LIGHT" and o.data.type == "SUN"); sun("direct")
    for l in S.objects:
        if l.type == "LIGHT": l.hide_render = True
    x, y = np.meshgrid(np.arange(.1, 21.2, .05), np.arange(.1, 25.2, .05)); P = np.stack([x.ravel(), -y.ravel(), np.full(x.size, 1.02)], 1); O = np.array(ol.P["footprint_outline"]) / 1000; a, b = O, np.roll(O, -1, 0); X, Y = P[:, :1], -P[:, 1:2]   # only points inside the building
    P = P[(((a[:, 1] > Y) != (b[:, 1] > Y)) & (X < a[:, 0] + (Y - a[:, 1]) * (b[:, 0] - a[:, 0]) / np.where(a[:, 1] == b[:, 1], 1, b[:, 1] - a[:, 1]))).sum(1) % 2 == 1]; up = np.tile([0., 0, 1], (len(P), 1)); v = -probes(P, up, 64); o.hide_render = False; v += probes(P, up, 64)   # the first pass holds only glowing surfaces
    e = math.radians(L["sun"]["elevation_deg"]); full = np.array(o.data.color[:]) * o.data.energy / math.pi * (o.matrix_world.to_3x3() @ __import__("mathutils").Vector((0, 0, 1))).z; q = v / full
    lit = q[:, 1] > .5 * np.percentile(q[:, 1], 99.5); r = np.median(q[lit], 0); say(f"{lit.sum()} sunlit points, share through the glass {r.round(3).tolist()}, 10 to 90 % {np.percentile(q[lit][:, 1], [10, 90]).round(3).tolist()}")
    json.dump([round(float(a), 4) for a in r], open(f"{OUT}/glass.json", "w"))


def inside_out():
    """From here on every back face glows with 1 and nothing else gives light. What arrives at a point is then the share of its view that back faces fill: a point that sits inside another body sees nothing else."""
    lights("lamps")
    for o in S.objects:
        if o.type == "LIGHT": o.hide_render = True
    for m in bpy.data.materials:
        if m.name == "PROBE" or not m.node_tree: continue
        N = m.node_tree; e = N.nodes.new("ShaderNodeEmission"); m.cycles.emission_sampling = "NONE"
        if "leaf" in m.name.lower() or m.get("kind") == "leaf": e.inputs["Strength"].default_value = 0
        else: N.links.new(N.nodes.new("ShaderNodeNewGeometry").outputs["Backfacing"], e.inputs["Strength"])
        for o in N.nodes:
            if o.type == "OUTPUT_MATERIAL": N.links.new(e.outputs[0], o.inputs[0])


def test():
    for o in list(bpy.data.objects): bpy.data.objects.remove(o)
    settings(64); w = bpy.data.worlds.new("ONE"); w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (1, 1, 1, 1); S.world = w; q = np.array([[[0, 0, 0], [1, 0, 0], [1, 1, 0], [0, 1, 0]]], float); m = bpy.data.materials.new("GREY"); m.use_nodes = True; bakeable(m); f = mesh("PLANE", q, {"UV": q[..., :2], "LM": q[..., :2]}, [m], np.zeros(1)); a = bake(f, 64, 64); say(f"white furnace: mean {a[..., :3].mean():.4f}, must be 1; covered {100 * a[..., 3].mean():.1f} %")
    e = (np.array([[[0, 0], [1, 0], [1, 1], [0, 1]]], float) * 63 + .5) / 64; c = e.mean(1, keepdims=True)
    for grow in (0, .001, .003, .006): u = c + (e - c) * (1 + 2 * grow / 63); g = mesh("P2", q + (3, 0, 0), {"UV": q[..., :2], "LM": u}, [m], np.zeros(1)); a = bake(g, 64, 64); say(f"chart with edges on texel centres, grown by {grow} px: covered {100 * a[..., 3].mean():.2f} %, edge texel {a[0, 0, 0]:.3f} {a[-1, -1, 0]:.3f}"); bpy.data.objects.remove(g)
    w.node_tree.nodes["Background"].inputs[1].default_value = 0; li = bpy.data.lights.new("P", "POINT"); li.energy = 100; li.shadow_soft_size = .01; lo = bpy.data.objects.new("P", li); lo.location = (.3, .4, 2); S.collection.objects.link(lo); r = np.random.default_rng(1); P = np.concatenate([r.uniform((-2, -2, .3), (2, 2, 1.5), (3000, 3))]); N = r.normal(size=(3000, 3)); N /= np.linalg.norm(N, axis=1, keepdims=True); bpy.data.objects.remove(f)
    v = probes(P, N, 16)[:, 0]; d = np.array([.3, .4, 2]) - P; l = np.linalg.norm(d, axis=1); want = np.maximum((d * N).sum(1) / l, 0) * 100 / (4 * math.pi * l * l) / math.pi; ok = want > want.max() * .02; say(f"points: baked/formula median {np.median(v[ok] / want[ok]):.4f}, 1 % {np.percentile(v[ok] / want[ok], 1):.4f}, 99 % {np.percentile(v[ok] / want[ok], 99):.4f}; turned away points mean {v[want == 0].mean():.6f}")
    floor = mesh("FLOOR", np.array([[[-3, -3, 0], [3, -3, 0], [3, 3, 0], [-3, 3, 0]]], float), {"UV": q[..., :2]}, [m], np.zeros(1)); a = probes(np.array([[0, 0, .001], [0, 0, -.001]]), np.array([[0, 0, 1.], [0, 0, 1.]]), 64); say(f"1 mm above a floor {a[0, 0]:.4f}, 1 mm below it {a[1, 0]:.4f} (must be 0)")


def seats_in(lib, J, H):
    """The seats in the bake are the browser's own copies, so every light point lies exactly on its surface."""
    for m, names in J["seat_mats"].items():
        q = lambda a: H[f"{m}_{a}"][:, [0, 1, 2, 2]].astype(np.float64); me = None
        for s in J["seats"]:
            if s["model"] != m: continue
            if me is None: o = mesh("SEAT_" + m, q("P"), {"UV": q("UV")}, [lib.get(n.split("|")[0], tint=False) for n in names], H[m + "_mat"], q("N")); me = o.data
            else: o = bpy.data.objects.new("SEAT_" + s["id"], me); S.collection.objects.link(o)
            o.location = s["at"]; o.rotation_euler.z = s["turn"]
    return len(J["seats"])


def main():
    spp, pts = int(A.get("spp", 32)), int(A.get("points", 128)); what = A.get("what", "lm,vx").split(","); kinds = A.get("light", "day,lamps").split(","); Z = np.load(ol.ROOT + "/build/soup.npz"); Z = {k: Z[k] for k in Z.files}; J = json.load(open(ol.ROOT + "/build/soup.json")); H = np.load(ol.ROOT + "/build/chairs.npz"); H = {k: H[k] for k in H.files}
    for o in list(bpy.data.objects):
        if o.type in ("MESH", "EMPTY") and o.name in S.objects: bpy.data.objects.remove(o)
    ol.add_slabs(ol.collection("SLABS")); lib = ol.Library(); n = seats_in(lib, J, H); say(f"{n} chairs and sofas, {len(Z['P'])} faces")
    mats = [bpy.data.materials.get(m) or lib.get(m.split("|")[0], "|" not in m) for m in J["materials"]]; solid = (Z["light"] > 0) & (np.array(J["coll"])[Z["coll"]] != "PLANVIEW"); Q = np.load(ol.ROOT + "/build/ready/_charts.npz")["charts"]; size = int(A.get("size", 2048))
    def obj(name, f, lm=False, origin=None):
        used, slot = np.unique(Z["mat"][f], return_inverse=True); uv = {"UV": Z["UV"][f]}
        if lm:                                                           # grow every chart by a few thousandths of a texel, else its last row and column are not baked
            q = Q[Z["chart"][f]]; x, y, w, h = (q[:, i, None] for i in (1, 2, 3, 4)); g = .003; e = np.stack([x + w / 2, y + h / 2], 2) / 2048; k = np.stack([1 + 2 * g / np.maximum(w - 1, 1), 1 + 2 * g / np.maximum(h - 1, 1)], 2); uv["LM"] = e + (Z["LM"][f] - e) * k
        return mesh(name, Z["P"][f].astype(np.float64), uv, [bakeable(mats[u]) for u in used], slot, Z["N"][f], Z["T"][f], origin)
    zones = {z: obj("Z_" + z, np.flatnonzero(solid & (Z["light"] == 1) & (Z["zone"] == i) & (Z["mover"] < 0)), True) for i, z in enumerate(J["zones"]) if (solid & (Z["light"] == 1) & (Z["zone"] == i)).any()}; obj("STATIC_VX", np.flatnonzero(solid & (Z["light"] == 2) & (Z["mover"] < 0))); movers = []
    for i, mv in enumerate(J["movers"]):
        f = np.flatnonzero(solid & (Z["mover"] == i))
        if len(f): o = obj("MOVER_%d" % i, f, origin=tuple(ol.to3(mv["at"])) if mv["type"] == "hinge" else None); ol.pose(o, mv); movers.append((o, mv))
    bpy.data.orphans_purge(do_recursive=True); G = lp.groups(Z, J, H); st = G["static"]; seats = [(s, G["models"][s["model"]]) for s in J["seats"]]; T = [(lp.turn_z(s["turn"]), np.array(s["at"])) for s, _ in seats]
    PP = np.concatenate([st["P"], *[m["P"] @ R.T + v for (R, v), (_, m) in zip(T, seats)]]); NN = np.concatenate([st["N"], *[m["N"] @ R.T for (R, v), (_, m) in zip(T, seats)]]); first = np.cumsum([len(st["P"]), *[len(m["P"]) for _, m in seats]]); settings(spp); say(f"scene ready: {len(zones)} zones, {len(movers)} moving parts; light points: {len(st['P'])} still, {len(PP) - len(st['P'])} on seats, {sum(len(m['P']) for m in G['movers'])} on moving parts")
    pick = A["zones"].split(",") if "zones" in A else list(zones)
    if "glass" in A: return glass(obj)
    for k in kinds:
        lights(k)
        if "lm" in what:
            for z in pick:
                S.cycles.samples = spp; t = time.time(); a = bake(zones[z], size, size); np.save(f"{OUT}/lm_{z}_{k}.npy", a.astype(np.float16)); say(f"{k:5} {z:11} {time.time() - t:6.1f} s, covered {100 * a[..., 3].mean():.0f} %, mean light {a[a[..., 3] > .5][:, :3].mean():.3f}")
        if "vx" in what:
            t = time.time(); v = probes(PP, NN, pts); d = dict(static=v[:first[0]], seats=v[first[0]:], first=first - first[0]); say(f"{k:5} points      {time.time() - t:6.1f} s, mean light {v.mean():.3f}")
            for name, at in (("shut", 0.), ("open", 1.)):
                for o, mv in movers: ol.pose(o, mv, at)
                R = [lp.move(mv, at) for mv in J["movers"]]; d["move_" + name] = probes(np.concatenate([g["P"] @ r.T + v_ for g, (r, v_) in zip(G["movers"], R)]), np.concatenate([g["N"] @ r.T for g, (r, v_) in zip(G["movers"], R)]), pts)
            for o, mv in movers: ol.pose(o, mv)
            np.savez(f"{OUT}/vx_{k}.npz", **{q: w.astype(np.float32) if w.dtype.kind == "f" else w for q, w in d.items()}); say(f"{k:5} moving parts done")
    if "vx" in what:
        inside_out(); d = {}; t = time.time(); v = probes(PP, NN, 48)[:, 0]; d["static"], d["seats"] = v[:first[0]], v[first[0]:]
        for name, at in (("shut", 0.), ("open", 1.)):
            for o, mv in movers: ol.pose(o, mv, at)
            R = [lp.move(mv, at) for mv in J["movers"]]; d["move_" + name] = probes(np.concatenate([g["P"] @ r.T + v_ for g, (r, v_) in zip(G["movers"], R)]), np.concatenate([g["N"] @ r.T for g, (r, v_) in zip(G["movers"], R)]), 48)[:, 0]
        np.savez(f"{OUT}/vx_in.npz", fingerprint=J["fingerprint"], **{q: w.astype(np.float16) for q, w in d.items()}); say(f"points inside other bodies {time.time() - t:6.1f} s: " + ", ".join(f"{q} {100 * (w > .5).mean():.1f} %" for q, w in d.items()))
    json.dump(dict(fingerprint=J["fingerprint"], spp=spp, points=pts, size=size, zones=pick), open(f"{OUT}/bake_{'_'.join(what)}.json", "w")); say("BAKE OK")


test() if "test" in A else main()
