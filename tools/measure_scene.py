"""Measure any .blend against the plan ids.

  <blender> -b build/office.blend --python-exit-code 1 -P tools/measure_scene.py -- build/placed.json

For every object (or collection instance) that carries "plan_id", itself or through a parent, it stores the real
size on the floor in plan millimetres and the direction it faces (local -Y = the way a seated person looks).
"""
import bpy, json, math, sys
from mathutils import Vector
out = sys.argv[sys.argv.index("--") + 1]; dg = bpy.context.evaluated_depsgraph_get(); R = {}
def owner(o):
    while o is not None:
        if "plan_id" in o: return o
        o = o.parent
for inst in dg.object_instances:
    ob = inst.object; base = owner(inst.parent.original if inst.is_instance else ob.original)
    if base is None: continue
    e = R.setdefault(base["plan_id"], {"rect": [1e9, 1e9, -1e9, -1e9], "z": [1e9, -1e9], "origin": None, "yaw": None, "parts": []})
    if ob.type == "MESH":
        w = [inst.matrix_world @ Vector(c) for c in ob.bound_box]; xs = [p.x * 1000 for p in w]; ys = [-p.y * 1000 for p in w]; zs = [p.z * 1000 for p in w]; r = e["rect"]
        q = [min(xs), min(ys), max(xs), max(ys)]; e["parts"].append([round(v, 1) for v in q])
        e["rect"] = [min(r[0], q[0]), min(r[1], q[1]), max(r[2], q[2]), max(r[3], q[3])]; e["z"] = [min(e["z"][0], *zs), max(e["z"][1], *zs)]
    if e["origin"] is None:
        m = base.matrix_world; d = (m.to_3x3() @ Vector((0, -1, 0))).normalized(); e["origin"] = [round(m.translation.x * 1000, 1), round(-m.translation.y * 1000, 1)]
        e["yaw"] = round(math.degrees(math.atan2(-d.y, d.x)) % 360, 1)      # plan degrees: 0 = E, 90 = S, 180 = W, 270 = N
for e in R.values(): e["rect"] = [round(v, 1) for v in e["rect"]]; e["z"] = [round(v, 1) for v in e["z"]]
json.dump(R, open(out, "w"), indent=0); print(f"MEASURED {len(R)} plan ids")
