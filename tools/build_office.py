"""Put the finished geometry, materials, lamps, sun and sky into the white model. The makers' models and their materials follow in the same run:
  blender -b build/shell.blend --python-exit-code 1 -P tools/build_office.py -P tools/place_furniture.py -P tools/dress_office.py -- plan/ace_plan.json build/furniture.blend build/office.blend
Reads build/ready (model/make.py, then model/pack.py). A drawn piece whose module is not built yet stays as the white stand-in of build_shell.py, so the layout can be measured at any time."""
import bpy, glob, json, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import office_lib as ol
L = ol.look(); S = bpy.context.scene; lib = ol.Library(); mods = sorted(os.path.basename(f)[:-5] for f in glob.glob(ol.READY + "/[!_]*.json")); done = set()
for m in mods: done |= {p["id"] for p in json.load(open(f"{ol.READY}/{m}.json"))["parts"] if p["id"]}
gone = 0
for o in list(bpy.data.objects):
    if o.type != "MESH": continue
    c = o.users_collection[0].name if o.users_collection else ""; own = o.get("plan_id") or next((p for p in (o.name[:i] for i, k in enumerate(o.name) if k == "_") if p in done), None)
    if own in done or c in ("CEILING", "DOORS", "GLASS", "SHELL", "PLANTS") and "plan_id" not in o or o.name == "COL-CORNER" or o.name.endswith("_SCREEN"): bpy.data.objects.remove(o); gone += 1
white = lib.get("paint_plain", tint=False); left = sorted({(o.get("plan_id") or o.name).split("_")[0] for o in bpy.data.objects if o.type == "MESH"})
for o in bpy.data.objects:
    if o.type == "MESH": o.data.materials.clear(); o.data.materials.append(white); o["stand_in"] = True
bpy.data.orphans_purge(do_recursive=True)
where = lambda c: ol.collection(c); n = 0; lamps = ol.collection("LAMPS"); day = ol.collection("DAYLIGHT")
for m in mods:
    k, la = ol.add_parts(m, lib, where, skip=(), folder=ol.READY); n += k; box = ol.collection("LAMPS_" + m, lamps) if la else None
    for d in la: ol.add_lamp(d, box, L)
    print(f"  {m}: {k} parts, {len(la)} lamps")
ol.add_sun(day, L); ol.add_portals(day); ol.add_slabs(ol.collection("SLABS"))
if "PLANVIEW" in bpy.data.collections: c = bpy.data.collections["PLANVIEW"]; c.hide_render = True; bpy.context.view_layer.layer_collection.children["PLANVIEW"].hide_viewport = True
cams = ol.collection("VIEWS")                                             # the twelve views of the critique, ready to render
for v in ol.views().values():
    ol.set_camera(v["eye"], v["look"], v["hfov"], v.get("shift", 0), level=not v.get("plan")); ob = bpy.data.objects["SHOT_CAM"]; S.collection.objects.unlink(ob); cams.objects.link(ob); ob.name = ob.data.name = "VIEW_" + v["id"]
ol.setup_render(256, L); ol.set_state(L, "day"); S.camera = bpy.data.objects["TOUR_CAM"]; S.render.resolution_x, S.render.resolution_y = 2560, 1440
if lib.missing: raise SystemExit("materials without a line in materials.json: " + ", ".join(sorted(lib.missing)))
print(f"OFFICE BUILT {n} parts from {len(mods)} modules, {gone} white pieces replaced, {sum(o.type == 'LIGHT' for o in bpy.data.objects)} lights, white stand-ins still there: {len(left)} {' '.join(left)[:300]}")
