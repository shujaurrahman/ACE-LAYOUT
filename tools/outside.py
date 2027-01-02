"""The near surroundings of the building, as a picture all round: street, lawn, trees, lamps, wall.

Not part of the office model. Everything here is assumed (plan file, NOT_ON_DRAWING_assumed.outside) and only goes
into the picture outside the windows (tools/outside_mix.py lays it in front of the photograph of the town).

  Blender -b build/outside_stock.blend -P tools/outside.py -- day|sunset|night WIDTH SAMPLES OUT.exr [--look=AZ,EL,FOV]

build/outside_stock.blend holds the models (tools/outside_stock.py). Ground is z = 0, the eye stands at the middle of
the office. The picture runs west, north, east, south from left to right, like all sky pictures of this project.
"""
import json, math, os, random, sys
import bpy, bmesh
import numpy as np
from mathutils import Matrix, Vector

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ARGS = sys.argv[sys.argv.index("--") + 1:]
STATE, WIDTH, SAMPLES, OUT = ARGS[0], int(ARGS[1]), int(ARGS[2]), os.path.abspath(ARGS[3])
LOOK = next(([float(v) for v in a[7:].split(",")] for a in ARGS if a.startswith("--look=")), None)
PLAN = json.load(open(ROOT + "/plan/ace_plan.json"))["NOT_ON_DRAWING_assumed"]["outside"]
ASSETS = ROOT + "/assets/outside.nosync"
EYE = PLAN["floor_above_street_mm"] / 1000 + 1.6
TOP, LOW = 14, -46                       # part of the round picture that is drawn, degrees above and below the horizon
HX, HY = 8.85, 12.1                      # half the building
rnd = random.Random(7)
sc = bpy.context.scene
NEW = bpy.data.collections.new("outside"); sc.collection.children.link(NEW)


# ---- surfaces -------------------------------------------------------------------------------------------------------
def mat(name, colour=(.5, .5, .5), rough=.8, tex=None, size=2., tint=(1, 1, 1), bump=1., patch=0., gloss=.3):
    m = bpy.data.materials.new(name); m.use_nodes = True; N, K = m.node_tree.nodes, m.node_tree.links
    b = N["Principled BSDF"]; b.inputs["Roughness"].default_value = rough; b.inputs["Base Color"].default_value = (*colour, 1)
    b.inputs["Specular IOR Level"].default_value = gloss
    if tex:
        g = N.new("ShaderNodeNewGeometry"); s = N.new("ShaderNodeVectorMath"); s.operation = "SCALE"; s.inputs[3].default_value = 1 / size; K.new(g.outputs["Position"], s.inputs[0])
        def pic(kind, data):
            i = N.new("ShaderNodeTexImage"); i.image = bpy.data.images.load(f"{ASSETS}/{tex}/{kind}.jpg", check_existing=True); i.image.colorspace_settings.name = "Non-Color" if data else "sRGB"; K.new(s.outputs[0], i.inputs[0]); return i
        c = N.new("ShaderNodeMix"); c.data_type = "RGBA"; c.blend_type = "MULTIPLY"; c.inputs[0].default_value = 1; K.new(pic("Diffuse", 0).outputs[0], c.inputs[6]); c.inputs[7].default_value = (*tint, 1)
        out = c.outputs[2]
        if patch:                        # large soft patches, so that the texture does not show its repeat
            n = N.new("ShaderNodeTexNoise"); n.inputs["Scale"].default_value = .22; n.inputs["Detail"].default_value = 5; K.new(g.outputs["Position"], n.inputs["Vector"])
            r = N.new("ShaderNodeMapRange"); r.inputs[1].default_value = .3; r.inputs[2].default_value = .7; r.inputs[3].default_value = 1 - patch; r.inputs[4].default_value = 1 + patch; K.new(n.outputs[0], r.inputs[0])
            v = N.new("ShaderNodeVectorMath"); v.operation = "SCALE"; K.new(out, v.inputs[0]); K.new(r.outputs[0], v.inputs[3]); out = v.outputs[0]
        K.new(out, b.inputs["Base Color"])
        if gloss > .1: K.new(pic("Rough", 1).outputs[0], b.inputs["Roughness"])
        nm = N.new("ShaderNodeNormalMap"); nm.inputs[0].default_value = bump; K.new(pic("nor_gl", 1).outputs[0], nm.inputs[1]); K.new(nm.outputs[0], b.inputs["Normal"])
    return m


LAWN = mat("lawn", rough=1., tex="leafy_grass", size=3.1, tint=(.50, .80, .40), patch=.34, gloss=.05)   # grass shines far less than a flat sheet with its picture would
ROAD = mat("road", tex="asphalt_04", size=4.3, tint=(.52, .52, .54), patch=.16)
PAVE = mat("pave", tex="concrete_pavers_02", size=2.4, tint=(1.05, 1.0, .95), patch=.12)
SLAB = mat("slab", tex="concrete_pavement", size=2.6, tint=(1.1, 1.06, 1.0), patch=.10)
WHITE = mat("white paint", (.62, .61, .57), .7); BLACK = mat("black paint", (.045, .045, .05), .6)
PLASTER = mat("plaster", (.56, .50, .41), .9); COPING = mat("coping", (.42, .40, .37), .9); SOIL = mat("soil", (.10, .065, .04), 1.)


def add(name, mesh, m=None):
    o = bpy.data.objects.new(name, mesh); NEW.objects.link(o)
    if m: mesh.materials.append(m)
    return o


def box(bm, x0, y0, z0, x1, y1, z1, k=0):
    v = [bm.verts.new(p) for p in ((x0, y0, z0), (x1, y0, z0), (x1, y1, z0), (x0, y1, z0), (x0, y0, z1), (x1, y0, z1), (x1, y1, z1), (x0, y1, z1))]
    for f in ((0, 3, 2, 1), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)): bm.faces.new([v[i] for i in f]).material_index = k


def made(name, bm, *mats):
    me = bpy.data.meshes.new(name); bm.to_mesh(me); bm.free(); o = add(name, me)
    for m in mats: me.materials.append(m)
    return o


def ring(name, a, b, z, m):              # flat ring between a and b metres from the facade
    bm = bmesh.new(); X0, Y0, X1, Y1 = HX + a, HY + a, HX + b, HY + b
    for r in ((-X1, Y0, X1, Y1), (-X1, -Y1, X1, -Y0), (-X1, -Y0, -X0, Y0), (X0, -Y0, X1, Y0)):
        bm.faces.new([bm.verts.new(p) for p in ((r[0], r[1], z), (r[2], r[1], z), (r[2], r[3], z), (r[0], r[3], z))])
    return made(name, bm, m)


def along(d):                            # the four sides of the rectangle d metres from the facade: start, direction, length, outward
    X, Y = HX + d, HY + d
    return ((Vector((-X, Y)), Vector((1, 0)), 2 * X, Vector((0, 1))), (Vector((X, Y)), Vector((0, -1)), 2 * Y, Vector((1, 0))), (Vector((X, -Y)), Vector((-1, 0)), 2 * X, Vector((0, -1))), (Vector((-X, -Y)), Vector((0, 1)), 2 * Y, Vector((-1, 0))))


def strip(bm, p, d, n, s0, s1, w0, w1, z0, z1, k=0):
    a, b = p + d * s0 + n * w0, p + d * s1 + n * w1
    box(bm, min(a.x, b.x), min(a.y, b.y), z0, max(a.x, b.x), max(a.y, b.y), z1, k)


# ---- ground ---------------------------------------------------------------------------------------------------------
ring("strip at the house", -.3, 1.8, .10, SLAB); ring("lawn at the house", 1.8, 5., .12, LAWN)
ring("drive", 5., 11.5, 0., ROAD); ring("bays", 11.5, 16.6, .01, PAVE); ring("path", 16.6, 18.8, .12, SLAB)
ring("garden", 18.8, 39.5, .14, LAWN); ring("verge", 39.5, 43.5, .05, SOIL); ring("street", 43.5, 58, 0., ROAD); ring("land", 58, 190, .02, LAWN)
bm = bmesh.new()
for d, painted in ((5., 0), (16.6, 1), (43.5, 1)):      # kerbs; the outer ones black and white, as on streets in Gurugram
    for p, u, L, n in along(d):
        k = 0; s = 0.
        while s < L - .05:
            strip(bm, p, u, n, s + .005, min(s + .6, L) - .005, -.08, .08, -.02, .17, (1 + k % 2) if painted else 0); s += .6; k += 1
made("kerbs", bm, COPING, WHITE, BLACK)
bm = bmesh.new()
for p, u, L, n in along(8.25):
    s = 1.
    while s < L - 2: strip(bm, p, u, n, s, s + 2, -.06, .06, .002, .008); s += 5
for p, u, L, n in along(11.5):
    s = 5.6
    while s < L - 5: strip(bm, p, u, n, s - .05, s + .05, 0, 4.9, .01, .018); s += 2.7
for p, u, L, n in along(50.7):
    s = 1.
    while s < L - 3: strip(bm, p, u, n, s, s + 3, -.07, .07, .002, .01); s += 8
made("lines", bm, WHITE)
bm = bmesh.new()
for p, u, L, n in along(39.5):
    strip(bm, p, u, n, -.12, L + .12, -.11, .11, 0, 1.75, 0); strip(bm, p, u, n, -.2, L + .2, -.18, .18, 1.75, 1.86, 1)
    s = 0.
    while s < L: strip(bm, p, u, n, s - .2, s + .2, -.2, .2, 0, 2.0, 0); s += L / round(L / 4.5)
made("wall", bm, PLASTER, COPING)
bm = bmesh.new(); box(bm, -HX, -HY, 0, HX, HY, PLAN["building_height_mm"] / 1000); house = made("house", bm, PLASTER); house.visible_camera = False   # throws its shadow on the garden


# ---- models ---------------------------------------------------------------------------------------------------------
LEAF = {"jacaranda_tree_leaves": (2.1, 2.2, 1.9), "island_tree_02_leaves": (1.5, 1.6, 1.4)}   # the scanned leaves are darker than real ones (about a tenth of the light comes back)


def leafy(m):                            # light shines through leaves
    N, K = m.node_tree.nodes, m.node_tree.links; b = next(n for n in N if n.type == "BSDF_PRINCIPLED"); o = next(n for n in N if n.type == "OUTPUT_MATERIAL")
    c, a = b.inputs["Base Color"], b.inputs["Alpha"]; t = N.new("ShaderNodeBsdfTranslucent"); s = N.new("ShaderNodeMixShader"); s.inputs[0].default_value = .45
    g = N.new("ShaderNodeMix"); g.data_type = "RGBA"; g.blend_type = "MULTIPLY"; g.inputs[0].default_value = 1; g.inputs[7].default_value = (1.5, 1.75, .7, 1)
    if c.is_linked:
        K.new(c.links[0].from_socket, g.inputs[6]); k = N.new("ShaderNodeMix"); k.data_type = "RGBA"; k.blend_type = "MULTIPLY"; k.inputs[0].default_value = 1; k.inputs[7].default_value = (*LEAF.get(m.name, (1.3, 1.3, 1.15)), 1); K.new(c.links[0].from_socket, k.inputs[6]); K.new(k.outputs[2], c)
    K.new(g.outputs[2], t.inputs[0]); K.new(b.outputs[0], s.inputs[1]); K.new(t.outputs[0], s.inputs[2]); out = s.outputs[0]
    if a.is_linked:
        src = a.links[0].from_socket; K.remove(a.links[0]); a.default_value = 1
        tr = N.new("ShaderNodeBsdfTransparent"); mx = N.new("ShaderNodeMixShader"); K.new(src, mx.inputs[0]); K.new(tr.outputs[0], mx.inputs[1]); K.new(out, mx.inputs[2]); out = mx.outputs[0]
    K.new(out, o.inputs["Surface"])


for m in bpy.data.materials:
    if m.name in ("jacaranda_tree_leaves", "island_tree_02_leaves", "searsia_lucida_leaves", "shrub_02"): leafy(m)
PARTS = {c.name[2:]: [o for o in c.objects if o.type == "MESH"] for c in bpy.data.collections if c.name.startswith("S_")}


def put(kind, x, y, z=0., turn=None, size=1., part=None, keep=False):
    M = Matrix.Translation((x, y, z)) @ Matrix.Rotation(rnd.uniform(0, 6.283) if turn is None else turn, 4, "Z") @ Matrix.Scale(size, 4)
    for o in ([PARTS[kind][part]] if part is not None else PARTS[kind]):
        n = bpy.data.objects.new(o.name, o.data); n.matrix_world = M @ (o.matrix_world if keep else Matrix.Identity(4)); NEW.objects.link(n)


for d, step, lo, hi, gap in ((17.7, 10.4, 6.8, 10.2, .45), (23, 11.5, 8.4, 13.6, .2), (31, 12.5, 9.4, 15.2, .15), (61, 11., 11., 16., .05), (70, 11., 12., 17., .05), (84, 13., 12., 19., .05)):
    for p, u, L, n in along(d):
        k = round(L / step)
        for i in range(k):
            if rnd.random() < gap: continue
            q = p + u * ((i + .5) * L / k + rnd.uniform(-2.2, 2.2)) + n * rnd.uniform(-1.8, 1.8) * (d > 20); h = rnd.uniform(lo, hi)
            if rnd.random() < .78: put("jacaranda_tree", q.x, q.y, .1, size=h / 19.4)
            else: put("island_tree_02", q.x, q.y, .1, size=h * .78 / 3.4)
for p, u, L, n in along(37.9):           # hedge in front of the wall
    for i in range(round(L / 1.15)):
        q = p + u * (i + .5) * 1.15 + n * rnd.uniform(-.25, .25); put("searsia_lucida", q.x, q.y, .1, size=rnd.uniform(.85, 1.25), part=rnd.randrange(0, 4))
for p, u, L, n in along(3.5):            # shrubs at the house
    for i in range(round(L / 2.1)):
        if rnd.random() < .25: continue
        q = p + u * (i + .5) * 2.1 + n * rnd.uniform(-.5, .5)
        if rnd.random() < .6: put("shrub_02", q.x, q.y, .1, size=rnd.uniform(.55, .85), part=rnd.randrange(0, 4))
        else: put("searsia_lucida", q.x, q.y, .1, size=rnd.uniform(.7, 1.), part=rnd.randrange(0, 5))
for p, u, L, n in along(20.5):           # loose shrubs in the garden
    for i in range(round(L / 4.5)):
        if rnd.random() < .45: continue
        q = p + u * (i + rnd.random()) * 4.5 + n * rnd.uniform(-.3, 12); put("searsia_lucida", q.x, q.y, .1, size=rnd.uniform(.8, 1.3), part=rnd.randrange(0, 5))
LAMPS = []; STEEL = mat("steel", (.20, .21, .22), .45); HEAD = mat("lamp glass", (.8, .8, .78), .3); HEAD.node_tree.nodes["Principled BSDF"].inputs["Emission Color"].default_value = (1., .80, .56, 1); HEAD.node_tree.nodes["Principled BSDF"].inputs["Emission Strength"].default_value = 0. if STATE == "day" else 14.
for p, u, L, n in along(17.1):           # plain street lamps: pole, arm over the drive, flat head
    k = round(L / 15)
    for i in range(k):
        q = p + u * (i + .5) * L / k; bm = bmesh.new(); bmesh.ops.create_cone(bm, segments=14, radius1=.065, radius2=.04, depth=5.6, matrix=Matrix.Translation((q.x, q.y, 2.9))); e = q - n * 1.15; a = q - n * .05
        box(bm, min(a.x, e.x) - .02, min(a.y, e.y) - .02, 5.62, max(a.x, e.x) + .02, max(a.y, e.y) + .02, 5.67); g = q - n * 1.45; h = .12
        box(bm, min(e.x, g.x) - abs(u.x) * h, min(e.y, g.y) - abs(u.y) * h, 5.6, max(e.x, g.x) + abs(u.x) * h, max(e.y, g.y) + abs(u.y) * h, 5.69); box(bm, min(e.x, g.x) - abs(u.x) * .09, min(e.y, g.y) - abs(u.y) * .09, 5.585, max(e.x, g.x) + abs(u.x) * .09, max(e.y, g.y) + abs(u.y) * .09, 5.6, 1)
        made("lamp post", bm, STEEL, HEAD); LAMPS.append(((e.x + g.x) / 2, (e.y + g.y) / 2))
TINTS = ((3.4, 3.4, 3.5), (1.3, 1.9, 3.2), (3.1, 2.8, 2.2), (1.5, 1.5, 1.6))
for j, (side, bay) in enumerate(((0, 3), (0, 9), (1, 4), (1, 5), (1, 13), (2, 6), (2, 11), (3, 8))):
    p, u, L, n = along(11.5)[side]; q = p + u * (5.6 + (bay + .5) * 2.7) + n * 2.6
    had = set(NEW.objects); put("covered_car", q.x, q.y, .02, turn=math.atan2(n.y, n.x) + math.pi / 2 + rnd.uniform(-.03, .03), size=.98, keep=True)
    for o in set(NEW.objects) - had:     # cloths of different colours
        o.data = o.data.copy()
        for k, m in enumerate(o.data.materials):
            m = m.copy(); o.data.materials[k] = m; T = m.node_tree; b = next(v for v in T.nodes if v.type == "BSDF_PRINCIPLED").inputs["Base Color"]
            if b.is_linked:
                v = T.nodes.new("ShaderNodeVectorMath"); v.operation = "MULTIPLY"; v.inputs[1].default_value = TINTS[j % 4]; T.links.new(b.links[0].from_socket, v.inputs[0]); T.links.new(v.outputs[0], b)

# ---- light ----------------------------------------------------------------------------------------------------------
# Level 1 = a sky whose mean brightness is 1. Evening: the sky picture after sunset, its glow turned to the west south-west (compass 245); night: almost nothing but lamps and windows.
LIGHT = {"day": dict(file="sky_day_4k.hdr", sky=None, turn=0., tint=(1, 1, 1), sun=6.2, sun_rgb=(1., .86, .68), lamps=0., rooms=0.), "sunset": dict(file="sky_dusk_4k.hdr", sky=1., turn=125., tint=(1, 1, 1), sun=0., sun_rgb=(1, 1, 1), lamps=170., rooms=1.5),
         "night": dict(file="sky_dusk_4k.hdr", sky=.022, turn=125., tint=(.55, .72, 1.25), sun=0., sun_rgb=(1, 1, 1), lamps=480., rooms=1.5)}[STATE]
w = bpy.data.worlds.new("outside"); sc.world = w; w.use_nodes = True; N, K = w.node_tree.nodes, w.node_tree.links; bg = N["Background"]
img = N.new("ShaderNodeTexEnvironment"); img.image = bpy.data.images.load(ASSETS + "/" + LIGHT["file"]); co = N.new("ShaderNodeTexCoord"); mp = N.new("ShaderNodeMapping"); mp.inputs["Rotation"].default_value = (0, 0, math.radians(LIGHT["turn"])); K.new(co.outputs["Generated"], mp.inputs[0]); K.new(mp.outputs[0], img.inputs[0])
cl = N.new("ShaderNodeVectorMath"); cl.operation = "MINIMUM"; cl.inputs[1].default_value = (3. if LIGHT["sky"] is None else 1e3,) * 3; K.new(img.outputs[0], cl.inputs[0])   # without the sun of the picture: the sun is a lamp of its own
tn = N.new("ShaderNodeVectorMath"); tn.operation = "MULTIPLY"; tn.inputs[1].default_value = LIGHT["tint"]; K.new(cl.outputs[0], tn.inputs[0]); K.new(tn.outputs[0], bg.inputs[0]); level = 1.
if LIGHT["sky"] is not None:
    iw, ih = img.image.size; a = np.empty(iw * ih * 4, np.float32); img.image.pixels.foreach_get(a); a = a.reshape(ih, iw, 4)[ih // 2:, :, :3] @ np.array([.2126, .7152, .0722], np.float32); th = (np.arange(len(a)) + .5) / ih * math.pi
    level = LIGHT["sky"] / float((a.mean(1) * np.sin(th) * np.cos(th)).sum() * 2 * math.pi / ih)
bg.inputs[1].default_value = level; print("SKY LEVEL", round(level, 5))
if LIGHT["sun"]:
    look = json.load(open(ROOT + "/model/look.json"))["sun"]; az, el = math.radians(look["azimuth_deg"]), math.radians(look["elevation_deg"])
    d = Vector((math.sin(az) * math.cos(el), math.cos(az) * math.cos(el), math.sin(el))); s = bpy.data.lights.new("sun", "SUN"); s.energy = LIGHT["sun"]; s.angle = math.radians(.9); s.color = LIGHT["sun_rgb"]
    o = bpy.data.objects.new("sun", s); o.rotation_euler = d.to_track_quat("Z", "Y").to_euler(); NEW.objects.link(o)
if LIGHT["lamps"]:
    for x, y in LAMPS:
        s = bpy.data.lights.new("lamp", "POINT"); s.energy = LIGHT["lamps"]; s.color = (1., .78, .52); s.shadow_soft_size = .18; o = bpy.data.objects.new("lamp", s); o.location = (x, y, 5.5); NEW.objects.link(o)

if LIGHT["rooms"]:                       # the lit windows of this house throw light on the lawn (not seen themselves)
    bm = bmesh.new(); GLOW = bpy.data.materials.new("lit rooms"); GLOW.use_nodes = True; T = GLOW.node_tree; e = T.nodes.new("ShaderNodeEmission"); e.inputs[0].default_value = (1., .84, .64, 1); e.inputs[1].default_value = LIGHT["rooms"]; T.links.new(e.outputs[0], T.nodes["Material Output"].inputs["Surface"])
    for p, u, L, n in along(0):
        for z in (1., 4.9, 8.9):
            k = round(L / 4.2)
            for i in range(k):
                if rnd.random() < .2: continue
                c = p + u * (i + .5) * L / k + n * .03; v = [bm.verts.new((*(c + u * t * 1.45), z + h)) for t, h in ((-1, 0), (1, 0), (1, 1.55), (-1, 1.55))]; bm.faces.new(v)
    o = made("rooms", bm, GLOW); o.visible_camera = False
# ---- picture --------------------------------------------------------------------------------------------------------
cam = bpy.data.cameras.new("eye"); eye = bpy.data.objects.new("eye", cam); NEW.objects.link(eye); sc.camera = eye; eye.location = (0, 0, EYE); cam.clip_end = 900; cam.clip_start = .1
if LOOK:                                 # a normal picture, for looking at the scene: direction like the round picture
    a, e = math.radians(LOOK[0]), math.radians(LOOK[1]); eye.rotation_euler = Vector((-math.cos(a) * math.cos(e), math.sin(a) * math.cos(e), math.sin(e))).to_track_quat("-Z", "Y").to_euler(); cam.angle = math.radians(LOOK[2])
    sc.render.resolution_x, sc.render.resolution_y = WIDTH, round(WIDTH * .6)
else:
    eye.rotation_euler = (math.pi / 2, 0, -math.pi / 2); cam.type = "PANO"; c = cam if hasattr(cam, "panorama_type") else cam.cycles
    c.panorama_type = "EQUIRECTANGULAR"; c.latitude_min, c.latitude_max = math.radians(LOW), math.radians(TOP); c.longitude_min, c.longitude_max = -math.pi, math.pi
    sc.render.resolution_x, sc.render.resolution_y = WIDTH, round(WIDTH / 360 * (TOP - LOW))
sc.render.resolution_percentage = 100; sc.render.engine = "CYCLES"; y = sc.cycles
p = bpy.context.preferences.addons["cycles"].preferences; p.compute_device_type = "METAL"; p.get_devices()
for v in p.devices: v.use = v.type == "METAL"
y.device = "GPU"; y.samples = SAMPLES; y.use_adaptive_sampling = True; y.adaptive_threshold = .012; y.use_denoising = True; y.denoiser = "OPENIMAGEDENOISE"; y.denoising_prefilter = "ACCURATE"
y.max_bounces = 7; y.diffuse_bounces = 3; y.glossy_bounces = 2; y.transmission_bounces = 4; y.transparent_max_bounces = 48; y.sample_clamp_indirect = 6; y.caustics_reflective = y.caustics_refractive = False
sc.render.film_transparent = True; sc.render.use_persistent_data = False
i = sc.render.image_settings; i.file_format = "OPEN_EXR"; i.color_mode = "RGBA"; i.color_depth = "16"; i.exr_codec = "ZIP"; sc.render.filepath = OUT
for c in bpy.data.collections:
    if c.name.startswith("S_") and c.name in sc.collection.children: sc.collection.children.unlink(c)
bpy.ops.render.render(write_still=True); print("OUTSIDE", STATE, sc.render.resolution_x, sc.render.resolution_y, "objects", len(NEW.objects))
