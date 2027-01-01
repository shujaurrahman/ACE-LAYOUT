"""Switch Cycles to the Metal GPU and print the device. Every render or bake script calls this,
because `blender --factory-startup` forgets the GPU setting."""
import bpy


def use_metal(scene=None):
    scene = scene or bpy.context.scene
    scene.render.engine = "CYCLES"
    prefs = bpy.context.preferences.addons["cycles"].preferences
    prefs.compute_device_type = "METAL"
    prefs.get_devices()
    names = []
    for d in prefs.devices:
        d.use = d.type == "METAL"
        if d.use:
            names.append(d.name)
    if not names:
        raise SystemExit("NO METAL DEVICE: refusing to render on the CPU")
    if hasattr(prefs, "metalrt"):
        prefs.metalrt = "AUTO"
    scene.cycles.device = "GPU"
    print("CYCLES DEVICE:", ", ".join(names), flush=True)
    return names
