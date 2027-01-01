"""Pictures of every maker's model with each part in its own flat colour, so that materials can be chosen part by part.
1.  blender -b --factory-startup --python-exit-code 1 -P tools/chair_parts.py      pictures and build/chairs/parts.json
2.  .venv/bin/python tools/chair_parts.py                                          puts the legend beside them: build/chairs/<MODEL>.png, then READY"""
import json, math, os, sys
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); OUT = os.path.join(ROOT, "build", "chairs"); RAW = os.path.join(OUT, "raw")
COL = ["#e6194b", "#3cb44b", "#ffe119", "#4363d8", "#f58231", "#911eb4", "#46f0f0", "#f032e6", "#9a6324", "#808000", "#ffffff", "#000075"]
VIEWS = {"front": (-1.0, -1.7, .95), "back": (1.1, 1.6, .95), "low": (-1.3, -1.5, -.35)}
try: import bpy
except ImportError: bpy = None

if bpy:
    sys.path.insert(0, os.path.join(ROOT, "tools")); from metal_gpu import use_metal; from mathutils import Vector; import numpy as np
    os.makedirs(RAW, exist_ok=True); bpy.ops.wm.read_factory_settings(use_empty=True); s = bpy.context.scene; use_metal(s); s.cycles.samples = 24; s.cycles.use_denoising = True
    s.view_settings.view_transform = "Standard"; s.render.resolution_x, s.render.resolution_y = 720, 860; w = bpy.data.worlds.new("w"); s.world = w; w.use_nodes = True; w.node_tree.nodes["Background"].inputs[0].default_value = (.8, .8, .8, 1)
    li = bpy.data.objects.new("sun", bpy.data.lights.new("sun", "SUN")); li.data.energy = 1.2; li.rotation_euler = (.7, .2, -.5); s.collection.objects.link(li)
    cam = bpy.data.objects.new("cam", bpy.data.cameras.new("cam")); cam.data.lens = 60; s.collection.objects.link(cam); s.camera = cam
    with bpy.data.libraries.load(os.path.join(ROOT, "build", "furniture.blend"), link=False) as (a, b): b.collections = [c for c in a.collections if not c.endswith("_WEB")]
    mats = []
    for h in COL:
        m = bpy.data.materials.new(h); m.use_nodes = True; c = [(lambda v: v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4)(int(h[i:i + 2], 16) / 255) for i in (1, 3, 5)]; p = m.node_tree.nodes["Principled BSDF"]; p.inputs["Base Color"].default_value = (*c, 1); p.inputs["Roughness"].default_value = 1; mats.append(m)
    table = {}
    for c in b.collections:
        obs = sorted((o for o in c.all_objects if o.type == "MESH"), key=lambda o: o.name)
        if not obs: continue
        s.collection.children.link(c); bpy.context.view_layer.update(); lo, hi = np.full(3, 1e9), np.full(3, -1e9); rows = []
        for k, o in enumerate(obs):
            o.data.materials.clear(); o.data.materials.append(mats[k % len(mats)]); o.data.polygons.foreach_set("material_index", np.zeros(len(o.data.polygons), np.int32)); co = np.array([o.matrix_world @ Vector(v) for v in o.bound_box]); lo = np.minimum(lo, co.min(0)); hi = np.maximum(hi, co.max(0))
            rows.append(dict(part=o.name, colour=COL[k % len(COL)], size_mm=[round(float(v) * 1000) for v in co.max(0) - co.min(0)], z_mm=[round(float(co.min(0)[2]) * 1000), round(float(co.max(0)[2]) * 1000)], y_mm=[round(float(co.min(0)[1]) * 1000), round(float(co.max(0)[1]) * 1000)], triangles=sum(len(p.vertices) - 2 for p in o.data.polygons)))
        mid = Vector((lo + hi) / 2); size = float(np.linalg.norm(hi - lo))
        for n, d in VIEWS.items():
            cam.location = mid + Vector(d).normalized() * size * 1.95; cam.rotation_mode = "QUATERNION"; cam.rotation_quaternion = (mid - cam.location).to_track_quat("-Z", "Y"); s.render.filepath = f"{RAW}/{c.name}_{n}.png"; bpy.ops.render.render(write_still=True)
        table[c.name] = rows; s.collection.children.unlink(c); print("PARTS", c.name, len(rows), flush=True)
    json.dump(table, open(OUT + "/parts.json", "w"), indent=1); print("CHAIR PARTS OK", len(table))
else:
    from PIL import Image, ImageDraw, ImageFont
    T = json.load(open(OUT + "/parts.json")); f = ImageFont.truetype(os.path.join(ROOT, "assets/fonts/letters.ttf"), 25); g = ImageFont.truetype(os.path.join(ROOT, "assets/fonts/letters.ttf"), 19)
    for m, rows in T.items():
        im = Image.new("RGB", (720 * 3 + 520, 860), "white"); d = ImageDraw.Draw(im)
        for i, n in enumerate(VIEWS): im.paste(Image.open(f"{RAW}/{m}_{n}.png").convert("RGB"), (720 * i, 0)); d.text((720 * i + 14, 12), n, fill="black", font=f)
        x = 720 * 3 + 16; d.text((x, 14), m, fill="black", font=f)
        for k, r in enumerate(rows):
            y = 64 + k * 78; d.rectangle((x, y, x + 34, y + 34), fill=r["colour"], outline="black"); d.text((x + 46, y - 2), r["part"], fill="black", font=f); d.text((x + 46, y + 30), "%d x %d x %d mm, height %d to %d, %d tri" % (*r["size_mm"], *r["z_mm"], r["triangles"]), fill="#333", font=g)
        im.save(f"{OUT}/{m}.png")
    open(OUT + "/READY", "w").write("ok"); print("LEGENDS OK", len(T))
