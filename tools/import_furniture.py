"""Turn the makers' own furniture files into clean, ready-to-place models.

  <blender> -b --factory-startup --python-exit-code 1 -P tools/import_furniture.py -- assets/official build/furniture.blend

Put the downloaded files (zip, fbx, obj, glb or 3ds, untouched) anywhere under assets/official. For every model in PICK
it makes two collections in build/furniture.blend: NAME (full detail, for stills) and NAME_WEB (light, for the browser).
Both are in metres, stand on z = 0, are centred, and local -Y is the way a seated person looks, which is the rule
build_shell.py uses for seats. The raw files come in three different scales, off centre, in up to 181 pieces and with
materials that point to missing pictures. This script evens that out: all legs and base parts become one object
(NAME_FRAME), the upholstered and shell parts stay separate (NAME_PART1, 2 ...), and every part gets a plain grey
material. Give each part its real fabric, mesh, veneer or metal afterwards.
Tested on Blender 5.3.1 with Boss Design's Kruze, Paloma, Orten (FBX) and Trinetic (3DS). Blender 5.3 has no 3DS
import of its own, so a small reader is included. The two Kokuyo lines were only tested with dummy OBJ and GLB files.
"""
import bpy, bmesh, math, os, re, struct, sys, tempfile, zipfile
from mathutils import Matrix, Vector

src, out = sys.argv[sys.argv.index("--") + 1:][:2]
# name, maker's code in the file name, height range in mm, underside of the seat in m, triangles for the browser copy
PICK = [("KRUZE_4LEG", "KRU1", (800, 880), .40, 9000), ("KRUZE_TIMBER", "KRU3", (800, 880), .36, 9000), ("KRUZE_4STAR", "KRU4", (800, 880), .39, 11000),
        ("KRUZE_CASTORS", "KRU5", (800, 900), .39, 11000), ("KRUZE_STOOL", "KRU6", (1030, 1100), .715, 9000), ("PALOMA_4LEG", "PAL1", (760, 820), .35, 10000),
        ("ORTEN_2SEAT", "ORT2", (690, 750), .21, 12000), ("ORTEN_3SEAT", "ORT12", (690, 750), .21, 12000), ("TRINETIC", "TRI1", (940, 1090), .36, 9000),
        ("DUORA2", "[A-Z0-9]*DUORA2?[A-Z0-9]*", (850, 1330), .38, 10000), ("INGCLOUD", "[A-Z0-9]*INGCLOUD[A-Z0-9]*", (1200, 1350), .38, 11000)]
KINDS = (".fbx", ".obj", ".glb", ".3ds"); tmp = tempfile.mkdtemp(); files = {}
def key(name): return re.sub(r"[^A-Z0-9]", "", os.path.basename(name).upper().rsplit(".", 1)[0])
for folder, _, names in os.walk(src):
    for n in names:
        p = os.path.join(folder, n); kind = os.path.splitext(n)[1].lower()
        if kind in KINDS: files[key(n)] = p
        elif kind == ".zip":
            with zipfile.ZipFile(p) as z:
                for i in z.infolist():
                    kind = os.path.splitext(i.filename)[1].lower()
                    if kind in KINDS: q = os.path.join(tmp, key(i.filename) + kind); open(q, "wb").write(z.read(i)); files[key(i.filename)] = q

def read_3ds(path):
    b = open(path, "rb").read(); found = []
    def walk(a, end, ob=None):
        while a + 6 <= end:
            tag, size = struct.unpack_from("<HI", b, a); p = a + 6; e = a + size
            if size < 6: break
            if tag in (0x4D4D, 0x3D3D, 0x4100): walk(p, e, ob)
            elif tag == 0x4000: q = b.index(b"\0", p); ob = {"v": [], "f": []}; found.append(ob); walk(q + 1, e, ob)
            elif tag == 0x4110: ob["v"] = list(struct.iter_unpack("<3f", b[p + 2:p + 2 + 12 * struct.unpack_from("<H", b, p)[0]]))
            elif tag == 0x4120: ob["f"] = [t[:3] for t in struct.iter_unpack("<4H", b[p + 2:p + 2 + 8 * struct.unpack_from("<H", b, p)[0]])]
            a = e
    walk(0, len(b)); size = max(abs(c) for ob in found for v in ob["v"] for c in v)
    for ob in found:
        if not ob["f"]: continue
        me = bpy.data.meshes.new("part"); me.from_pydata(ob["v"], [], ob["f"]); bm = bmesh.new(); bm.from_mesh(me)
        bmesh.ops.remove_doubles(bm, verts=bm.verts, dist=size * 1e-6); bmesh.ops.recalc_face_normals(bm, faces=bm.faces); bm.to_mesh(me); bm.free()
        me.shade_smooth(); me.set_sharp_from_angle(angle=math.radians(35)); scene.collection.objects.link(bpy.data.objects.new("part", me))
def load(path):
    kind = os.path.splitext(path)[1].lower()
    if kind == ".fbx": bpy.ops.wm.fbx_import(filepath=path)
    elif kind == ".obj": bpy.ops.wm.obj_import(filepath=path)
    elif kind == ".glb": bpy.ops.import_scene.gltf(filepath=path)
    else: read_3ds(path)
def plain(n, rgb, rough, metal=0.0):
    m = bpy.data.materials.new(n); m.use_nodes = True; b = next(k for k in m.node_tree.nodes if k.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough; b.inputs["Metallic"].default_value = metal; m.diffuse_color = (*rgb, 1); return m

bpy.ops.wm.read_factory_settings(use_empty=True); scene = bpy.context.scene; done = []; missing = []
SOFT, FRAME = plain("placeholder_upholstery", (.36, .37, .36), .8), plain("placeholder_frame", (.05, .05, .05), .4, .6)
for name, code, height, under, budget in PICK:
    path = next((p for k, p in sorted(files.items()) if re.search(code + r"(BOSS|$)", k)), None)
    if not path: missing.append(name); continue
    before = set(bpy.data.objects); load(path); new = [o for o in bpy.data.objects if o not in before]
    bpy.context.view_layer.update(); meshes = [o for o in new if o.type == "MESH" and len(o.data.polygons)]
    for o in meshes:
        if o.data.users > 1: o.data = o.data.copy()
        o.data.transform(o.matrix_world); o.parent = None; o.matrix_world = Matrix.Identity(4)
    pts = [v.co for o in meshes for v in o.data.vertices]
    lo = Vector([min(p[k] for p in pts) for k in range(3)]); hi = Vector([max(p[k] for p in pts) for k in range(3)])
    unit = next((u for u in (1, .1, .01, .001, .0254) if height[0] - 5 <= (hi.z - lo.z) * u * 1000 <= height[1] + 5), None)       # m, dm, cm, mm or inch
    if not unit: raise SystemExit(f"{name}: height {hi.z - lo.z:.3f} in the file fits no unit, the maker says {height[0]} to {height[1]} mm. Wrong file, or not standing upright?")
    top = [p for p in pts if p.z > lo.z + .88 * (hi.z - lo.z)]; cx, cy = (lo.x + hi.x) / 2, (lo.y + hi.y) / 2
    dx = sum(p.x for p in top) / len(top) - cx; dy = sum(p.y for p in top) / len(top) - cy        # the backrest is the highest part
    spin = -math.pi / 2 - math.atan2(-dy, -dx); spin = round(spin / (math.pi / 2)) * math.pi / 2
    fix = Matrix.Rotation(spin, 4, "Z") @ Matrix.Diagonal((unit, unit, unit, 1)) @ Matrix.Translation((-cx, -cy, -lo.z))
    for o in [o for o in new if o not in meshes]: bpy.data.objects.remove(o)
    c = bpy.data.collections.new(name); scene.collection.children.link(c); legs = []; soft = []
    for o in meshes:
        o.data.transform(fix); o.data.materials.clear()
        for col in list(o.users_collection): col.objects.unlink(o)
        c.objects.link(o); zs = [v.co.z for v in o.data.vertices]; leg = min(zs) < .05 or max(zs) < under
        o.data.materials.append(FRAME if leg else SOFT); (legs if leg else soft).append(o)
    bpy.context.view_layer.update()
    if len(legs) > 1:
        with bpy.context.temp_override(active_object=legs[0], object=legs[0], selected_objects=legs, selected_editable_objects=legs): bpy.ops.object.join()
    if len(soft) > 8:                                                   # many small pieces (levers, screws): keep the 7 biggest apart, join the rest
        soft.sort(key=lambda o: -max(o.dimensions)); rest = soft[7:]; soft = soft[:8]
        with bpy.context.temp_override(active_object=rest[0], object=rest[0], selected_objects=rest, selected_editable_objects=rest): bpy.ops.object.join()
    parts = legs[:1] + sorted(soft, key=lambda o: -len(o.data.vertices)); full = 0
    for k, o in enumerate(parts): o.name = name + ("_FRAME" if o in legs[:1] else f"_PART{k if legs else k + 1}"); o.data.calc_loop_triangles(); full += len(o.data.loop_triangles)
    w = bpy.data.collections.new(name + "_WEB"); scene.collection.children.link(w); web = 0
    for o in parts:
        q = o.copy(); q.data = o.data.copy(); q.name = o.name + "_WEB"; w.objects.link(q)
        if full > budget and len(o.data.loop_triangles) > 60: m = q.modifiers.new("light", "DECIMATE"); m.ratio = max(.05, budget / full); m.use_collapse_triangulate = True
    dg = bpy.context.evaluated_depsgraph_get()
    for q in w.objects: e = q.evaluated_get(dg).to_mesh(); e.calc_loop_triangles(); web += len(e.loop_triangles)
    v = [p.co for o in parts for p in o.data.vertices]; size = [round((max(p[k] for p in v) - min(p[k] for p in v)) * 1000) for k in range(3)]
    done.append(name); print(f"MODEL {name}: {size[0]} x {size[1]} x {size[2]} mm, {len(meshes)} pieces -> {len(parts)}, {full} triangles, browser copy {web}")
bpy.ops.outliner.orphans_purge(do_recursive=True)
bpy.ops.wm.save_as_mainfile(filepath=os.path.abspath(out))
print(f"FURNITURE OK: {len(done)} models ready" + (f". No file yet for {', '.join(missing)}" if missing else ""))
