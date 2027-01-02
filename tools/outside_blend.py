"""The view outside for Blender: the same surfaces with the same pictures as in the browser (web/src/engine/shared.js, OUTSIDE), so that it shifts behind the window frames when the camera moves.
  1. pictures:  /Applications/Blender.app/Contents/Resources/5.3/python/bin/python3.13 -I tools/outside_blend.py [day sunset night]      build/outside/<state>_near.npy, _far.npy -> .exr
  2. office_lib.set_state() calls add() and level(): a wall of trees with the ground before it, 26 and 30 m from the middle of the floor, and the town behind it, 95 m away.
The surfaces shine by themselves, are seen by the camera, in mirror images and through glass, and give no light to the rooms: that comes from assets/sky as before. They are extras without plan_id."""
import math, os, sys
import numpy as np

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); AT = ROOT + "/build/outside/"
MIDDLE, WALL, GROUND, FAR, TOP, PX = (8.7, -12.0, 1.6), (26.4, 29.7), -8.0, 95., 150., 8192 / 360   # as OUTSIDE in shared.js, in Blender's axes (y = minus the y of the plan); PX = rows per degree
FILES = [f"{s}_{k}.exr" for s in ("day", "sunset", "night") for k in ("far", "near")]


def write(states):
    import OpenEXR
    for s in states:
        for k in ("far", "near"):
            a = np.load(f"{AT}{s}_{k}.npy").astype(np.float16); f = f"{AT}{s}_{k}.exr"
            OpenEXR.File({"compression": OpenEXR.DWAA_COMPRESSION, "type": OpenEXR.scanlineimage}, {"RGBA" if a.shape[2] == 4 else "RGB": np.ascontiguousarray(a)}).write(f); print(f, a.shape, f"{os.path.getsize(f) / 1e6:.1f} MB")


def ready(): return all(os.path.exists(AT + f) for f in FILES)


def add(ol):
    """Two meshes and two materials, made once."""
    import bpy
    if "OUTSIDE" in bpy.data.collections: return
    c = bpy.data.collections.new("OUTSIDE"); bpy.context.scene.collection.children.link(c); x, y, z = MIDDLE; a, b = WALL; h = z + 12.
    def mesh(name, v, f, mat):
        me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.materials.append(mat); o = bpy.data.objects.new(name, me); c.objects.link(o); o["extra"] = "view outside, a stand-in"; o.hide_select = True
        for k in ("visible_diffuse", "visible_shadow", "visible_volume_scatter"): setattr(o, k, False)
    def paint(name, kind):
        m = bpy.data.materials.new(name); m.use_nodes = True; N = ol.Net(m.node_tree); m.cycles.emission_sampling = "NONE"; near = kind == "near"
        d = N.n("SeparateXYZ", None, i0=N.v("SUBTRACT", N.n("NewGeometry").outputs["Position"], MIDDLE)).outputs; flat = N.m("SQRT", N.m("ADD", N.m("MULTIPLY", d[0], d[0]), N.m("MULTIPLY", d[1], d[1])))
        el = N.m("MULTIPLY", N.m("ARCTAN2", d[2], flat), 180 / math.pi); rows = 1368. if near else 2184.; v = N.m("DIVIDE", N.m("MULTIPLY", N.m("SUBTRACT", 14. if near else 90., el), PX), rows); v = N.m("SUBTRACT", 1., N.m("MINIMUM", N.m("MAXIMUM", v, .0006), .9994))
        u = N.m("ADD", N.m("DIVIDE", N.m("ARCTAN2", N.m("MULTIPLY", d[1], -1.), d[0]), 2 * math.pi), .5); t = N.n("TexImage", dict(extension="REPEAT", interpolation="Cubic"), Vector=N.n("CombineXYZ", None, i0=u, i1=v).outputs[0]); t.name = "OUTSIDE"
        e = N.n("Emission", None, Color=t.outputs[0], Strength=1.); e.name = "LEVEL"; s = e.outputs[0]
        if near: s = N.mix(t.outputs[1], N.n("BsdfTransparent").outputs[0], s)
        m.node_tree.links.new(s, N.n("OutputMaterial").inputs[0]); return m
    mesh("OUTSIDE_NEAR", [(x + i * a, y + j * b, k) for k in (GROUND, h) for i, j in ((-1, -1), (1, -1), (1, 1), (-1, 1))], [(0, 1, 2, 3), *((i, (i + 1) % 4, (i + 1) % 4 + 4, i + 4) for i in range(4))], paint("outside_near", "near"))
    n = 96; r = [(x + FAR * math.cos(i / n * 2 * math.pi), y + FAR * math.sin(i / n * 2 * math.pi)) for i in range(n)]
    mesh("OUTSIDE_FAR", [(*p, k) for k in (GROUND - 4, z + TOP) for p in r], [*((i, (i + 1) % n, (i + 1) % n + n, i + n) for i in range(n)), tuple(range(n, 2 * n))], paint("outside_far", "far"))


def level(state, value, exposure):
    """Pictures of this time of day, as bright for the eye as in the browser: value = look.json states.<state>.outside, whatever the exposure of the room is."""
    import bpy
    for k in ("near", "far"):
        T = bpy.data.materials["outside_" + k].node_tree.nodes; im = bpy.data.images.get(f"{state}_{k}.exr") or bpy.data.images.load(f"{AT}{state}_{k}.exr"); im.colorspace_settings.name = "Linear Rec.709"; im.alpha_mode = "CHANNEL_PACKED"; T["OUTSIDE"].image = im; T["LEVEL"].inputs[1].default_value = value / 2 ** exposure


if __name__ == "__main__": write([a for a in sys.argv[1:] if a in ("day", "sunset", "night")] or ["day", "sunset", "night"])
