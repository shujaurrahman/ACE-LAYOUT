"""Last step of the run described in build_office.py: every part of the makers' models gets its real fabric, mesh, veneer or metal (model/chair_materials.json)."""
import bpy, os, sys
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import office_lib as ol
lib = ol.Library(); ol.dress_chairs(lib, web=False); bpy.data.orphans_purge(do_recursive=True); S = bpy.context.scene; S.camera = bpy.data.objects["TOUR_CAM"]; S.frame_set(1)
if lib.missing: raise SystemExit("materials missing: " + ", ".join(sorted(lib.missing)))
bpy.ops.file.make_paths_relative(); bpy.ops.wm.save_as_mainfile(filepath=bpy.data.filepath)
print(f"OFFICE SAVED {bpy.data.filepath}: {len(bpy.data.objects)} objects, {len(bpy.data.materials)} materials, {len(bpy.data.images)} pictures, camera {S.camera.name}, {S.frame_end} frames")
