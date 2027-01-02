"""Writes deliver/office.blend: the model with every picture packed inside, so that the one file is enough.
Command: .venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/deliver_blend.py -- [OUT=deliver/office.blend]"""
import os, sys
import bpy

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else []
out = os.path.join(ROOT, args[0] if args else "deliver/office.blend")
os.makedirs(os.path.dirname(out), exist_ok=True)
sys.path.insert(0, os.path.join(ROOT, "tools")); import office_lib as ol; ol.Library().refresh(); import own_cut; own_cut.scene(); ol.set_state(ol.look(), "day")   # lines of model/materials.json that changed since the scene was packed
lost = [i.filepath for i in bpy.data.images if i.source == "FILE" and not i.packed_file and not os.path.exists(bpy.path.abspath(i.filepath))]
if lost:
    sys.exit("pictures not found: " + ", ".join(lost[:8]))
bpy.ops.file.pack_all()
loose = [i.name for i in bpy.data.images if i.source == "FILE" and not i.packed_file]
if loose:
    sys.exit("not packed: " + ", ".join(loose[:8]))
for view in bpy.data.cameras:                                       # opens with the camera of the tour, ready for the space bar
    view.show_passepartout = True
bpy.ops.wm.save_as_mainfile(filepath=out, copy=True, compress=True)
print(f"DELIVER {out}: {os.path.getsize(out) / 1e6:.0f} MB, {len(bpy.data.images)} pictures packed, {len(bpy.data.objects)} objects, camera {bpy.context.scene.camera.name}")
