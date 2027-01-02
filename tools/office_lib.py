"""Shared by all Blender scripts of this project: geometry of build/model as Blender objects, materials, lamps, sky, chairs, camera.
Units: plan millimetres in the plan and in the lamps, metres in Blender (X = x/1000, Y = -y/1000, Z = z/1000)."""
import ast, bpy, glob, json, math, os, re, sys, time
import numpy as np
from mathutils import Matrix, Vector, geometry
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, "tools"))
from metal_gpu import use_metal
OUT = os.path.join(ROOT, "build", "model"); LM_PER_W = 177.83            # the figure Cycles itself uses to turn candela of IES files into watts
P = json.load(open(os.path.join(ROOT, "plan", "ace_plan.json")))
SOFT = ("carpet", "rug", "felt", "fabric", "soil", "paper")             # cloth and fibres: hardly any mirror light
def path(p): return p if os.path.isabs(p) else os.path.join(ROOT, p)
def look(): return json.load(open(path("model/look.json")))
def to3(p): return Vector((p[0] / 1000, -p[1] / 1000, p[2] / 1000))
def lin(h):
    h = h.lstrip("#"); h = "".join(c * 2 for c in h) if len(h) == 3 else h
    return [(lambda c: c / 12.92 if c <= .04045 else ((c + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (0, 2, 4)]


# ---------------------------------------------------------------- colour of light
def _bb(T):
    x = -.2661239e9 / T**3 - .2343589e6 / T**2 + .8776956e3 / T + .179910 if T <= 4000 else -3.0258469e9 / T**3 + 2.1070379e6 / T**2 + .2226347e3 / T + .240390
    y = (-1.1063814 * x**3 - 1.34811020 * x**2 + 2.18555832 * x - .20219683 if T <= 2222 else -.9549476 * x**3 - 1.37418593 * x**2 + 2.09137015 * x - .16748867 if T <= 4000
         else 3.0817580 * x**3 - 5.87338670 * x**2 + 3.75112997 * x - .37001483)
    X, Z = x / y, (1 - x - y) / y; return np.array([3.2404542 * X - 1.5371385 - .4985314 * Z, -.9692660 * X + 1.8760108 + .0415560 * Z, .0556434 * X - .2040259 + 1.0572252 * Z])
def kelvin(T, L=None):
    """Colour of a lamp as a camera sees it that is balanced to white_kelvin; luminance 1."""
    L = L or look(); c = np.maximum(_bb(T) / _bb(L["white_kelvin"]), 1e-3) ** L["white_strength"]; return c / (c @ [.2126, .7152, .0722])


# ---------------------------------------------------------------- materials
def materials():
    m = {}
    for f in [path("model/materials.json")] + sorted(glob.glob(path("model/materials_*.json"))): m.update({k: v for k, v in json.load(open(f)).items() if not k.startswith("_")})
    return m
class Net:
    """Short way to write node trees."""
    def __init__(s, tree): s.t = tree; tree.nodes.clear()
    def n(s, kind, props=None, **ins):
        k = s.t.nodes.new("ShaderNode" + kind)
        for a, v in (props or {}).items(): setattr(k, a, v)
        for a, v in ins.items():
            i = k.inputs[int(a[1:])] if re.fullmatch(r"i\d+", a) else k.inputs[a.replace("_", " ")]
            if isinstance(v, bpy.types.NodeSocket): s.t.links.new(v, i)
            else: i.default_value = v
        return k
    def m(s, op, *a, clamp=False): return s.n("Math", dict(operation=op, use_clamp=clamp), **{f"i{i}": v for i, v in enumerate(a)}).outputs[0]
    def v(s, op, *a): return s.n("VectorMath", dict(operation=op), **{f"i{i}": v for i, v in enumerate(a)}).outputs[0]
    def img(s, file, srgb, uv=None):
        im = bpy.data.images.load(path(file), check_existing=True); t = os.path.getmtime(path(file))
        if im.get("mtime", t) != t: im.reload()
        im["mtime"] = t; im.colorspace_settings.name = "sRGB" if srgb else "Non-Color"; im.alpha_mode = "CHANNEL_PACKED"
        k = s.n("TexImage", dict(image=im), **({"Vector": uv} if uv else {})); return k
    def mix(s, f, a, b): return s.n("MixShader", None, i0=f, i1=a, i2=b).outputs[0]
def _col(c, a=1.): return (*[float(v) for v in c], a)
def spec(name): return .15 if name.startswith(SOFT) else .5


def make_material(name, d, tint=True, L=None):
    """One material from its line in materials.json. tint: the mesh carries the attribute "tint" (makers' chairs do not)."""
    key = name if tint else name + "|plain"; m = bpy.data.materials.get(key) or bpy.data.materials.new(key); m.use_nodes = True; N = Net(m.node_tree); out = N.n("OutputMaterial"); kind = d.get("kind", "solid"); L = L or look()
    c = lin(d.get("color", "#ff00ff")); uv = N.n("UVMap", dict(uv_map="UV")).outputs[0]; s = [1, 1] if d.get("unit") else d.get("size", [1, 1]); s = s if isinstance(s, list) else [s, s]
    if tuple(s) != (1, 1): uv = N.n("Mapping", None, Vector=uv, Scale=(1 / s[0], 1 / s[1], 1)).outputs[0]
    alpha = None; px = None
    if d.get("map"):
        px = N.img(d["map"], True, uv); a = d.get("map_avg") or [1, 1, 1]; col = N.v("MULTIPLY", px.outputs[0], tuple(c[i] / max(a[i], 1e-4) for i in range(3)))
        if d.get("cut"): alpha = px.outputs[1]
    else: col = N.n("RGB").outputs[0]; col.default_value = _col(c)
    if d.get("alpha_map"): alpha = N.n("SeparateColor", None, Color=N.img(d["alpha_map"], False, uv).outputs[0]).outputs[0]
    if tint: col = N.v("MULTIPLY", col, N.n("Attribute", dict(attribute_name="tint")).outputs[0])
    rough = d.get("rough", .8)
    if d.get("rough_map"): rough = N.m("MULTIPLY", N.n("SeparateColor", None, Color=N.img(d["rough_map"], False, uv).outputs[0]).outputs[1], d.get("rough", .8) / max(d.get("rough_avg") or 1, 1e-3), clamp=True)
    nor = {}
    if d.get("normal"):
        k = d.get("normal_scale", 1.); t = N.img(d["normal"], False, uv).outputs[0]                   # x and y times normal_scale, exactly what three.js does
        t = N.v("ADD", N.v("MULTIPLY", t, (k, k, 1)), (.5 - .5 * k, .5 - .5 * k, 0)); nor = {"Normal": N.n("NormalMap", dict(uv_map="UV"), Strength=1., Color=t).outputs[0]}
    lp = N.n("LightPath")
    if kind == "glow":                                                   # seen by the camera only: the light itself comes from the lamps beside it
        rgb = np.array(c); rgb = rgb / (rgb @ [.2126, .7152, .0722]); st = N.m("MULTIPLY", N.m("MAXIMUM", lp.outputs["Is Camera Ray"], lp.outputs["Is Transmission Ray"]), d.get("nits", 2000) / LM_PER_W)
        sh = N.n("Emission", None, Color=_col(rgb), Strength=st).outputs[0]
    elif kind == "glass":
        back = N.n("NewGeometry").outputs["Backfacing"]; f = N.n("Fresnel", None, IOR=N.m("ADD", 1.5, N.m("MULTIPLY", back, 1 / 1.5 - 1.5)), **nor).outputs[0]; f = N.m("DIVIDE", N.m("MULTIPLY", 2., f), N.m("ADD", 1., f))
        see = N.m("MAXIMUM", lp.outputs["Is Camera Ray"], lp.outputs["Is Glossy Ray"]); f = N.m("MULTIPLY", f, see)
        if d.get("window"): v = N.n("Value"); v.name = "WINDOW"; v.outputs[0].default_value = 1.; f = N.m("MULTIPLY", f, v.outputs[0])        # level of the room's image in window panes, set_state()
        clear = N.n("BsdfTransparent", None, Color=_col([1 - (1 - v) * .5 for v in c])).outputs[0]
        if d.get("alpha", 0) > .3 or alpha:                              # frosted film: scatters, lets light through
            body = N.mix(.5, N.n("BsdfDiffuse", None, Color=_col(c)).outputs[0], N.n("BsdfTranslucent", None, Color=_col(c)).outputs[0]); sh = N.mix(alpha or d["alpha"], clear, body)
            satin = N.mix(.55, body, N.n("BsdfRefraction", None, Color=_col(c), Roughness=.5, IOR=1.2).outputs[0]); sh = N.mix(see, sh, N.mix(.93, clear, satin))      # seen directly: satin film blurs what lies behind; for the light itself nothing changes
        else: sh = clear
        sh = N.mix(f, sh, N.n("BsdfGlossy", dict(distribution="MULTI_GGX"), Color=(1, 1, 1, 1), Roughness=float(d.get("rough", .02)) if d.get("alpha", 0) < .3 else .25).outputs[0])
    else:
        p = dict(Base_Color=col, Roughness=rough, Metallic=float(d.get("metal", 0) or 0), **nor)
        if kind == "screen":                                             # a picture behind glass, about as bright as paper beside it
            p.update(Base_Color=(.012, .012, .013, 1), Emission_Color=col, Emission_Strength=float(d.get("emit", .55)))
            p.pop("Normal", None)
        b = N.n("BsdfPrincipled", None, **p); b.inputs["Specular IOR Level"].default_value = spec(name); sh = b.outputs[0]
        if kind == "leaf": sh = N.mix(.32, sh, N.n("BsdfTranslucent", None, Color=N.v("MULTIPLY", col, (1.5, 1.7, .9)), **nor).outputs[0])
        if d.get("through"): sh = N.mix(d["through"], sh, N.n("BsdfTranslucent", None, Color=col, **nor).outputs[0])   # cloth that glows a little with the daylight behind it
        if alpha: sh = N.mix(N.m("GREATER_THAN", alpha, .5) if d.get("cut") else alpha, N.n("BsdfTransparent").outputs[0], sh)
    N.t.links.new(sh, out.inputs[0]); m.diffuse_color = _col(c); m["made"] = json.dumps(d, sort_keys=True); return m


class Library:
    """Materials by name, made when first used and made again when their line in the file changes."""
    def __init__(s): s.d = materials(); s.missing = set()
    def refresh(s):
        s.d = materials()
        for m in list(bpy.data.materials):
            n = m.name.split("|")[0]
            if "made" in m and n in s.d and m["made"] != json.dumps(s.d[n], sort_keys=True): make_material(n, s.d[n], "|" not in m.name)
    def get(s, name, tint=True):
        k = name if tint else name + "|plain"; m = bpy.data.materials.get(k)
        if m is None or "made" not in m:
            if name not in s.d: s.missing.add(name)
            m = make_material(name, s.d.get(name, {"color": "#ff00ff"}), tint)
        return m


# ---------------------------------------------------------------- geometry
READY = os.path.join(ROOT, "build", "ready"); LIGHT = {"none": 0, "lm": 1, "vx": 2}         # after model/pack.py: with light-map places, zones, cells
def load_module(name, folder=OUT):
    for _ in range(20):                                                  # another process may be writing it at this moment
        try:
            ix = json.load(open(f"{folder}/{name}.json")); z = np.load(f"{folder}/{name}.npz"); a = {k: z[k] for k in z.files}
            if sum(i["n"] for p in ix["parts"] for i in p["items"]) == len(a["P"]): return ix, a
        except (OSError, ValueError, KeyError): pass
        time.sleep(.3)
    raise RuntimeError(f"cannot read module {name}")


def mesh_of(name, items, a, lib, origin=(0, 0, 0)):
    """One Blender mesh from faces of the kit: shared corners, normals per corner, UV, colour factor per face, one material slot per item."""
    q = np.concatenate([np.arange(i["a"], i["a"] + i["n"]) for i in items]); slot = np.concatenate([np.full(i["n"], k) for k, i in enumerate(items)]); p = a["P"][q].astype(np.float64) - np.asarray(origin)
    grid = np.round((a["P"][q].astype(np.float64) + (5, 40, 5)) / 2e-5).astype(np.int64); key = grid[..., 0] << 42 | grid[..., 1] << 21 | grid[..., 2]; use = np.ones(key.shape, bool)
    for c in range(4): use[:, c] = key[:, c] != key[:, c - 1]                                 # drops the double corner of triangles
    use[:, 0] |= use.sum(1) < 3; ok = use.sum(1) >= 3; n = use.sum(1)[ok]; use &= ok[:, None]; _, first, inv = np.unique(key[use], return_index=True, return_inverse=True)
    me = bpy.data.meshes.new(name); me.vertices.add(len(first)); me.vertices.foreach_set("co", p[use][first].astype(np.float32).ravel()); me.loops.add(len(inv)); me.loops.foreach_set("vertex_index", inv.astype(np.int32).ravel())
    me.polygons.add(len(n)); me.polygons.foreach_set("loop_start", np.concatenate([[0], np.cumsum(n)[:-1]]).astype(np.int32)); me.polygons.foreach_set("material_index", slot[ok].astype(np.int32))
    for i in items: me.materials.append(lib.get(i["mat"]))
    me.update(calc_edges=True); uv = me.uv_layers.new(name="UV"); uv.data.foreach_set("uv", a["UV"][q][use].astype(np.float32).ravel())
    t = me.attributes.new("tint", "FLOAT_COLOR", "FACE"); t.data.foreach_set("color", np.concatenate([a["T"][q][ok], np.ones((int(ok.sum()), 1))], 1).astype(np.float32).ravel())
    if "ZONE" in a:                                                      # light map place, zone, cell, light class, piece number: written before validate(), which may drop faces
        lm = me.uv_layers.new(name="LM"); lm.data.foreach_set("uv", a["LM"][q][use].astype(np.float32).ravel()); me.uv_layers.active = uv
        for k, v in dict(zone=a["ZONE"][q], cell=a["CELL"][q], chart=a["CHART"][q], light=np.concatenate([np.full(i["n"], LIGHT[i["light"]]) for i in items])).items(): t = me.attributes.new(k, "INT", "FACE"); t.data.foreach_set("value", v[ok].astype(np.int32))
    if me.validate(verbose=False): print("  repaired mesh", name)
    nn = a["N"][q][use]
    if len(nn) == len(me.loops): me.normals_split_custom_set(nn.astype(np.float32))
    return me, dict(q=q[ok], use=use[ok])


def pose(ob, mv, at=None):
    """Put a moving part to 0 (shut) .. 1 (open)."""
    o = mv["rest"] if at is None else at
    if mv["type"] == "hinge": ob.location = to3(mv["at"]); ob.rotation_mode = "AXIS_ANGLE"; ob.rotation_axis_angle = (math.radians(mv["deg"]) * o, *mv["axis"])
    else: ob.location = to3(mv["by"]) * o


def collection(name, parent=None):
    c = bpy.data.collections.get(name) or bpy.data.collections.new(name); parent = parent or bpy.context.scene.collection
    if c.name not in parent.children: parent.children.link(c)
    return c


def add_parts(module, lib, where, open_=None, skip=("PLANVIEW",), folder=OUT):
    """where(coll name) -> Blender collection. Returns the number of objects."""
    ix, a = load_module(module, folder); n = 0
    for p in ix["parts"]:
        if p["coll"] in skip or not p["items"]: continue
        mv = p["move"]; o = to3(mv["at"]) if mv and mv["type"] == "hinge" else (0, 0, 0); me, _ = mesh_of(p["name"], p["items"], a, lib, o); ob = bpy.data.objects.new(p["name"], me); ob["module"] = module
        if p["id"]: ob["plan_id"] = p["id"]
        if p["stand_in"]: ob["stand_in"] = True
        if p["note"]: ob["note"] = p["note"]
        if mv: ob["move"] = json.dumps(mv); pose(ob, mv, open_)
        where(p["coll"]).objects.link(ob); n += 1
    return n, ix["lamps"]


# ---------------------------------------------------------------- lamps, sky, sun
_ies = {}
def ies_lumens(file):
    if file not in _ies: _ies[file] = _integrate(file)
    return _ies[file]
def _integrate(file):
    """Lumens of an IES file, from its candela table."""
    t = open(file, errors="replace").read(); w = t[t.index("TILT=NONE") + 9:].split(); v = [float(x) for x in w]; mul = v[2]; nv, nh = int(v[3]), int(v[4]); k = 13; va = np.radians(v[k:k + nv]); ha = np.array(v[k + nv:k + nv + nh]); cd = np.array(v[k + nv + nh:k + nv + nh + nv * nh]).reshape(nh, nv) * mul * v[10]
    m = cd[0] if nh == 1 else np.trapezoid(cd, ha, axis=0) / (ha[-1] - ha[0]); return float(2 * math.pi * np.trapezoid(m * np.sin(va), va))


def add_lamp(d, coll, L):
    """d as written by kit.Lamp. The glowing face beside it is a separate part; the lamp itself is not seen by the camera."""
    kind = {"area": "AREA", "spot": "SPOT", "point": "POINT", "ies": "POINT"}[d["kind"]]; li = bpy.data.lights.new(d["name"], kind); rgb = kelvin(d["kelvin"], L); li.color = [float(v) for v in rgb]; W = d["lumen"] / LM_PER_W
    if kind == "AREA": li.shape = "RECTANGLE"; li.size, li.size_y = d["size"][0] / 1000, d["size"][1] / 1000; li.energy = W; li.spread = math.radians(d["spread"] or 180)
    else: li.shadow_soft_size = max(d["radius"], 5) / 1000; li.energy = W
    if kind == "SPOT": a = math.radians(d["cone"]); li.spot_size = a; li.spot_blend = d["blend"]; li.energy = 2 * W / (1 - math.cos(a / 2))
    if d["kind"] == "ies":
        f = path(f"assets/ies/{d['ies']}" + ("" if str(d["ies"]).endswith(".ies") else ".ies")); k = d["lumen"] / ies_lumens(f); li.energy = 12 * W; li.use_nodes = True; N = Net(li.node_tree)   # same light, but told as watts of a beam: with the bare factor Cycles took these lamps for dim and hardly ever sampled them
        N.t.links.new(N.n("Emission", None, Color=(1, 1, 1, 1), Strength=N.m("MULTIPLY", N.n("TexIES", dict(mode="EXTERNAL", filepath=f)).outputs[0], k / (12 * W))).outputs[0], N.n("OutputLight").inputs[0])
    z = -Vector((d["aim"][0], -d["aim"][1], d["aim"][2])).normalized(); x = Vector((d["along"][0], -d["along"][1], d["along"][2])); x = x - z * x.dot(z)
    if x.length < 1e-4: x = Vector((1, 0, 0)) if abs(z.x) < .9 else Vector((0, 1, 0)); x = x - z * x.dot(z)
    x.normalize(); y = z.cross(x); M = Matrix((x, y, z)).transposed().to_4x4(); M.translation = to3(d["at"]); ob = bpy.data.objects.new(d["name"], li); ob.matrix_world = M; ob.visible_camera = False; ob["lumen"] = d["lumen"]; ob["watt"] = li.energy
    coll.objects.link(ob); return ob


def add_sun(coll, L):
    s = L["sun"]; li = bpy.data.lights.new("SUN", "SUN"); li.angle = math.radians(s["angle_deg"]); li.energy = s["w_m2"]; li.color = [float(v) for v in kelvin(s["kelvin"], L)]
    a, e = math.radians(s["azimuth_deg"]), math.radians(s["elevation_deg"]); d = Vector((math.sin(a) * math.cos(e), math.cos(a) * math.cos(e), math.sin(e))); ob = bpy.data.objects.new("SUN", li); ob.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); ob["watt"] = li.energy; coll.objects.link(ob); return ob


def add_slabs(coll):
    """The building's floor slabs above and below the office. Without them daylight falls into hollow walls and shafts. Never seen, never measured, no plan_id."""
    O = [(x / 1000, -y / 1000) for x, y in P["footprint_outline"]]; n = len(O); g = .003; ring = []
    for i in range(n):                                                            # the outline, 3 mm wider (it runs clockwise on the drawing)
        (ax, ay), (bx, by), (cx, cy) = O[i - 1], O[i], O[(i + 1) % n]; a = Vector((bx - ax, by - ay)).normalized(); b = Vector((cx - bx, cy - by)).normalized(); ring.append((bx + g * (-a.y - b.y), by + g * (a.x + b.x)))
    V, F = [], []
    for plate, lip in ((3.30, 2.95), (-.25, .03)):
        k = len(V); V += [(x, y, plate) for x, y in ring] + [(x, y, lip) for x, y in ring]
        if plate > 0: F.append(list(range(k, k + n)))
        else:                                                                     # the stair goes down through the lower slab, into a closed well
            b = np.array(next(r for r in P['rooms'] if r['id'] == 'STAIR')['polygon']) / 1000; x0, x1, y0, y1 = b[:, 0].min() - .04, b[:, 0].max() + .04, -b[:, 1].max() - .04, -b[:, 1].min() + .04; h = len(V); well = [(x0, y0), (x1, y0), (x1, y1), (x0, y1)]; V += [(x, y, z) for z in (plate, -1.75) for x, y in well]
            at = list(range(k, k + n)) + list(range(h, h + 4)); F += [[at[i] for i in t] for t in geometry.tessellate_polygon([[Vector((*q, 0)) for q in ring], [Vector((*q, 0)) for q in well]])]; F += [(h + i, h + (i + 1) % 4, h + 4 + (i + 1) % 4, h + 4 + i) for i in range(4)] + [tuple(range(h + 4, h + 8))]
        F += [(k + i, k + (i + 1) % n, k + n + (i + 1) % n, k + n + i) for i in range(n)]
    me = bpy.data.meshes.new("SLABS"); me.from_pydata(V, [], F); m = bpy.data.materials.get("slab_dark") or bpy.data.materials.new("slab_dark"); m.use_nodes = True; m.node_tree.nodes["Principled BSDF"].inputs["Base Color"].default_value = (.04, .04, .04, 1); me.materials.append(m)
    ob = bpy.data.objects.new("SLABS", me); ob.visible_camera = False; coll.objects.link(ob); return ob


def add_portals(coll):
    """Tell Cycles where the daylight comes in."""
    W = {w["id"]: w for w in P["walls"]}
    for w in P["NOT_ON_DRAWING_assumed"]["windows"]:
        r = W[w["wall"]]["rect"]; m = (w["from"] + w["to"]) / 2; z = (w["sill"] + w["head"]) / 2; li = bpy.data.lights.new("PORTAL_" + w["id"], "AREA"); li.shape = "RECTANGLE"; li.size = (w["to"] - w["from"]) / 1000; li.size_y = (w["head"] - w["sill"]) / 1000; li.cycles.is_portal = True
        cx, cy = 9000, 12000
        if w["axis"] == "x": y = (r[1] + r[3]) / 2; at = (m, y, z); inn = Vector((0, -1 if y < cy else 1, 0))
        else: x = (r[0] + r[2]) / 2; at = (x, m, z); inn = Vector((1 if x < cx else -1, 0, 0))
        ob = bpy.data.objects.new(li.name, li); ob.matrix_world = Matrix.Translation(to3(at)) @ inn.to_track_quat("-Z", "Y").to_matrix().to_4x4(); coll.objects.link(ob)


_sky = {}
def _sky_light(file):
    """Horizontal light of the upper half of a sky picture (RGB, W/m2 at strength 1)."""
    if file not in _sky:
        im = bpy.data.images.load(file, check_existing=True); im.colorspace_settings.name = "Linear Rec.709"; w, h = im.size; a = np.empty(w * h * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(h, w, 4)[..., :3]
        th = (np.arange(h) + .5) / h * math.pi - math.pi / 2; up = th > 0; _sky[file] = (a[up].mean(1) * (np.sin(th[up]) * np.cos(th[up]))[:, None]).sum(0) * 2 * math.pi * math.pi / h
    return _sky[file]


def set_world(L, state="day"):
    """Sky as a light and sky as a picture are two things: the light has its true strength, the picture is shown as a camera that is exposed for the room would like it."""
    S = L["states"][state]; w = bpy.data.worlds.get("SKY") or bpy.data.worlds.new("SKY"); bpy.context.scene.world = w; w.use_nodes = True; N = Net(w.node_tree); k = 2 ** S["ev"]
    own = next((path(f"assets/sky/{S['picture']}{e}") for e in (".hdr", ".exr") if os.path.exists(path(f"assets/sky/{S['picture']}{e}"))), None); f = own or path("assets/hdri/" + {"day": "day_soft_2k.hdr", "sunset": "sunset_low_sun_2k.hdr", "night": "early_night_2k.hdr"}[S["picture"]])
    E = _sky_light(f); want = kelvin(L["sky"]["kelvin"], L) * L["sky"]["lux"] / LM_PER_W * S["sky"]; mean = E @ [.2126, .7152, .0722]; co = N.n("TexCoord").outputs[0]; im = bpy.data.images.load(f, check_existing=True)
    v = N.n("Mapping", None, Vector=co, Rotation=(0, 0, math.radians(L["sky"]["turn_deg"]))).outputs[0]; pic = N.n("TexEnvironment", dict(image=im), Vector=v).outputs[0]; light = N.v("MULTIPLY", pic, tuple(float(want[i] / max(E[i], 1e-6)) for i in range(3)))
    lvl = L["sky"]["seen"] / k * S.get("seen", 1.); seen = N.v("SCALE", pic); seen.node.inputs[3].default_value = float(lvl * math.pi / mean)
    if not own:                                                         # the free sky files show a mirrored sky below the horizon: cover it with haze
        z = N.n("SeparateXYZ", None, Vector=co).outputs[2]; low = N.m("SMOOTH_MIN", 1., N.m("MULTIPLY", N.m("MAXIMUM", N.m("MULTIPLY", z, -1.), 0.), 14.), .05); g = float(mean / math.pi)
        light = N.n("Mix", dict(data_type="RGBA"), i0=low, i6=light, i7=_col([float(want[i] / math.pi * .22) for i in range(3)])).outputs[2]; seen = N.n("Mix", dict(data_type="RGBA"), i0=low, i6=seen, i7=_col([lvl * v for v in (.62, .63, .64)])).outputs[2]
    lp = N.n("LightPath"); gl = N.v("SCALE", seen); gl.node.inputs[3].default_value = L["sky"]["seen_glossy"] / L["sky"]["seen"]
    c = N.n("Mix", dict(data_type="RGBA"), i0=lp.outputs["Is Glossy Ray"], i6=light, i7=gl).outputs[2]; c = N.n("Mix", dict(data_type="RGBA"), i0=lp.outputs["Is Camera Ray"], i6=c, i7=seen).outputs[2]
    N.t.links.new(N.n("Background", None, Color=c, Strength=1.).outputs[0], N.n("OutputWorld").inputs[0]); w.cycles.sampling_method = "MANUAL"; w.cycles.sample_map_resolution = 1024; return f


def set_state(L, state="day"):
    S = L["states"][state]; set_world(L, state); bpy.context.scene.view_settings.exposure = S["ev"]; import outside_blend as out
    if out.ready() and "outside" in S: out.add(sys.modules[__name__]); out.level(state, S["outside"], S["ev"])
    for m in bpy.data.materials:
        if m.node_tree and "WINDOW" in m.node_tree.nodes: m.node_tree.nodes["WINDOW"].outputs[0].default_value = S.get("window", 1.)
    for o in bpy.data.objects:
        if o.type == "LIGHT" and "watt" in o: k = S["sun"] if o.data.type == "SUN" else S["lamps"]; o.data.energy = o["watt"] * k; o.hide_render = k == 0


# ---------------------------------------------------------------- makers' chairs and sofas
def place_table():
    t = ast.parse(open(path("tools/place_furniture.py")).read()); return {a.targets[0].id: ast.literal_eval(a.value) for a in t.body if isinstance(a, ast.Assign) and getattr(a.targets[0], "id", "") in ("USE", "TURN")}


def box_uv(me):
    """Texture coordinates in metres for a maker's mesh: every face is unrolled along the axis it looks to."""
    n = len(me.polygons); ls = np.empty(n, np.int32); lt = np.empty(n, np.int32); me.polygons.foreach_get("loop_start", ls); me.polygons.foreach_get("loop_total", lt); nn = np.empty(n * 3, np.float32); me.polygons.foreach_get("normal", nn); ax = np.abs(nn.reshape(-1, 3)).argmax(1)
    co = np.empty(len(me.vertices) * 3, np.float32); me.vertices.foreach_get("co", co); co = co.reshape(-1, 3); vi = np.empty(len(me.loops), np.int32); me.loops.foreach_get("vertex_index", vi); a = np.repeat(ax, lt); c = co[vi]
    uv = np.where((a == 0)[:, None], c[:, [1, 2]], np.where((a == 1)[:, None], c[:, [0, 2]], c[:, [0, 1]])); l = me.uv_layers.get("UV") or me.uv_layers.new(name="UV"); l.data.foreach_set("uv", uv.astype(np.float32).ravel())


def dress_chairs(lib, web=False):
    """Give every part of the imported models its real material (model/chair_materials.json)."""
    f = path("model/chair_materials.json"); T = json.load(open(f)) if os.path.exists(f) else {}
    for c in bpy.data.collections:
        base = re.sub(r"_WEB$", "", c.name)
        if not any(re.match(base + "$", x) for u in place_table()["USE"] for x in u[1]): continue
        for o in c.objects:
            if o.type != "MESH": continue
            part = re.sub(r"_WEB$", "", o.name); t = T.get(base, {}); mat = t.get(part) or t.get(part[len(base) + 1:]) or ("metal_dark" if "FRAME" in part else "fabric_taupe"); mat = mat.get("mat") if isinstance(mat, dict) else mat
            if "UV" not in o.data.uv_layers or not o.data.get("boxed"): box_uv(o.data); o.data["boxed"] = True
            m = lib.get(mat, tint=False); o.data.materials.clear(); o.data.materials.append(m)


def add_chairs(coll, web=False):
    T = place_table(); w = "_WEB" if web else ""
    with bpy.data.libraries.load(path("build/furniture.blend"), link=False) as (a, b): b.collections = [c for c in a.collections if c.endswith("_WEB") == web]
    have = {c.name: c for c in b.collections}; n = 0
    for f in P["furniture"]:
        if "facing" not in f: continue
        i, at = (f["id"] + "_CHAIR", f["chair_center"]) if "chair_center" in f else (f["id"], f.get("center") or [(f["rect"][0] + f["rect"][2]) / 2, (f["rect"][1] + f["rect"][3]) / 2]); wish = next((m for p, m in T["USE"] if re.fullmatch(p, i)), None); model = next((m for m in wish or [] if m + w in have), None)
        if not model: continue
        e = bpy.data.objects.new(i, None); e.empty_display_size = .1; e.instance_type = "COLLECTION"; e.instance_collection = have[model + w]; e.location = (at[0] / 1000, -at[1] / 1000, 0); e.rotation_euler.z = math.radians(T["TURN"][f["facing"]]); e["plan_id"] = i; e["product"] = model; coll.objects.link(e); n += 1
    return n


# ---------------------------------------------------------------- camera and picture
def setup_render(samples=64, L=None, texture_limit="2048", denoise=True):
    s = bpy.context.scene; use_metal(s); c = s.cycles; L = L or look(); s.render.film_transparent = False
    for k, v in dict(samples=samples, use_adaptive_sampling=True, adaptive_threshold=.02, use_denoising=denoise, denoiser="OPENIMAGEDENOISE", denoising_use_gpu=True, denoising_input_passes="RGB_ALBEDO_NORMAL", denoising_prefilter="ACCURATE", use_light_tree=True,
                     max_bounces=12, diffuse_bounces=8, glossy_bounces=6, transmission_bounces=8, transparent_max_bounces=32, volume_bounces=0, sample_clamp_direct=0, sample_clamp_indirect=4, caustics_reflective=False, caustics_refractive=False, blur_glossy=.6).items():
        try: setattr(c, k, v)
        except (AttributeError, TypeError) as e: print("  setting not taken:", k, e)
    if texture_limit: s.render.use_simplify = True; s.render.simplify_subdivision_render = 6; c.texture_limit_render = texture_limit
    v = s.view_settings; v.view_transform = L["view"]; v.look = L["look"]; v.gamma = 1; v.use_white_balance = True; v.white_balance_temperature = 6150; s.display_settings.display_device = "sRGB"; s.render.image_settings.file_format = "PNG"; s.render.resolution_percentage = 100


def set_camera(eye, look_at, hfov=65, shift=0., size=(1280, 720), level=False):
    """eye and look_at in plan mm. shift: share of the picture width, positive looks lower down (lens shift, verticals stay straight)."""
    s = bpy.context.scene; ob = bpy.data.objects.get("SHOT_CAM") or bpy.data.objects.new("SHOT_CAM", bpy.data.cameras.new("SHOT_CAM"))
    if ob.name not in s.collection.objects: s.collection.objects.link(ob)
    a, b = to3(eye), to3(look_at); d = b - a
    if level: d.z = 0
    c = ob.data; c.type = "PERSP"; c.sensor_fit = "HORIZONTAL"; c.angle = math.radians(hfov); c.shift_x = 0; c.shift_y = -shift; c.clip_start = .03; c.clip_end = 200; ob.location = a; ob.rotation_mode = "QUATERNION"
    ob.rotation_quaternion = d.to_track_quat("-Z", "Y"); s.camera = ob; s.render.resolution_x, s.render.resolution_y = size; return ob


def views(): return {v["id"]: v for v in json.load(open(path("model/views.json")))["views"]}
