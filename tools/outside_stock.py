"""Loads the free models for the surroundings (assets/SOURCES.md) into build/outside_stock.blend, one collection each.

  Blender -b --factory-startup -P tools/outside_stock.py
"""
import os, time
import bpy
from mathutils import Vector

R = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); O = R + "/assets/outside.nosync"
bpy.ops.wm.read_factory_settings(use_empty=True)
for n in ("jacaranda_tree", "island_tree_02", "shrub_02", "searsia_lucida", "street_lamp_01", "covered_car"):
    t = time.time(); had = set(bpy.data.objects); bpy.ops.import_scene.gltf(filepath=f"{O}/{n}/{n}.gltf"); new = [o for o in bpy.data.objects if o not in had]
    c = bpy.data.collections.new("S_" + n); 
    for o in new:
        for k in list(o.users_collection): k.objects.unlink(o)
        c.objects.link(o)
    bpy.context.view_layer.update(); print("MODEL", n, round(time.time() - t, 1), "s")
    for o in new:
        if o.type == "MESH":
            P = [o.matrix_world @ Vector(v) for v in o.bound_box]; lo = [min(p[i] for p in P) for i in range(3)]; hi = [max(p[i] for p in P) for i in range(3)]
            print("  ", o.name[:34], len(o.data.polygons), "lo", [round(v, 2) for v in lo], "hi", [round(v, 2) for v in hi], [m.name[:22] for m in o.data.materials])
    c.use_fake_user = True
bpy.ops.wm.save_as_mainfile(filepath=R + "/build/outside_stock.blend", compress=False); print("SAVED", os.path.getsize(R + "/build/outside_stock.blend"))
