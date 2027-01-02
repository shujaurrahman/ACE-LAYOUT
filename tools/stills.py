"""The twelve stills, true Cycles pictures of build/office.blend with the makers' full chair models.
  .venv/bin/python tools/run_blender.py -- -b build/office.blend --python-exit-code 1 -P tools/stills.py -- OUTDIR [--views=01,02] [--size=2560x1440] [--samples=256] [--time=day] [--quick=1]
Cameras: model/views.json, the same as in the browser. Exposure: the one the browser chose for the same view (model/exposures.json, written by web/tests/shoot.mjs --exposures=FILE).
Plan view from above: everything above the cut is invisible to the camera only. Ceilings and lamps stay where they are, so the light is the same as in the rooms. The file itself is never saved."""
import bpy, json, os, sys, time
import numpy as np
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import office_lib as ol
A = sys.argv[sys.argv.index("--") + 1:]; opt = dict((a[2:].split("=", 1) + ["1"])[:2] for a in A if a.startswith("--")); out = os.path.abspath([a for a in A if not a.startswith("--")][0]); os.makedirs(out, exist_ok=True)
MATS = json.load(open(ol.path("model/materials.json"))); CUT, GROUND = 2.695, (.957, .945, .918)                                                    # cut of the plan view as in the browser; its calm background
ol.Library().refresh(); import own_cut; own_cut.scene(); L = ol.look(); S = bpy.context.scene; S.timeline_markers.clear(); state = opt.get("time", "day"); W, H = (int(v) for v in opt.get("size", "2560x1440").split("x")); ol.setup_render(int(opt.get("samples", 256)), L, texture_limit="2048" if opt.get("quick") else None)
S.render.use_simplify = bool(opt.get("quick")); S.render.use_persistent_data = True; S.cycles.adaptive_threshold = .02 if opt.get("quick") else .008; EV = json.load(open(ol.path("model/exposures.json"))) if os.path.exists(ol.path("model/exposures.json")) else {}


def outside(state):                                                                       # the view outside keeps its brightness when the room is exposed differently
    import outside_blend as o
    if "OUTSIDE" in bpy.data.collections: o.level(state, L["states"][state]["outside"], S.view_settings.exposure)


def cut_open():
    """Camera rays pass through everything above the cut; for all other rays (light, mirror images) nothing changes."""
    for m in bpy.data.materials:
        t = m.node_tree; o = t and next((n for n in t.nodes if n.type == "OUTPUT_MATERIAL" and n.is_active_output), None)
        if not o or not o.inputs[0].is_linked: continue
        was = o.inputs[0].links[0].from_socket; new = lambda k, **p: [(n := t.nodes.new("ShaderNode" + k)), [setattr(n, a, v) for a, v in p.items()]][0]
        z = new("SeparateXYZ"); t.links.new(new("NewGeometry").outputs["Position"], z.inputs[0]); up = new("Math", operation="GREATER_THAN"); t.links.new(z.outputs[2], up.inputs[0]); up.inputs[1].default_value = CUT
        both = new("Math", operation="MULTIPLY"); t.links.new(up.outputs[0], both.inputs[0]); t.links.new(new("LightPath").outputs["Is Camera Ray"], both.inputs[1]); mix = new("MixShader")
        t.links.new(both.outputs[0], mix.inputs[0]); t.links.new(was, mix.inputs[1]); t.links.new(new("BsdfTransparent").outputs[0], mix.inputs[2]); t.links.new(mix.outputs[0], o.inputs[0])
    c = bpy.data.collections["PLANVIEW"]; c.hide_render = False; S.cycles.transparent_max_bounces = 96; S.render.film_transparent = True
    for o in c.all_objects:
        for a in ("visible_diffuse", "visible_glossy", "visible_transmission", "visible_shadow"): setattr(o, a, False)
    for k in ("plan_top", "plan_lid"):                                                    # wall tops lie inside the walls and get no light: they glow as bright as in the browser (UNLIT 1.25)
        m = bpy.data.materials.get(k); h = MATS[k]["color"]; t = m.node_tree; e = t.nodes.new("ShaderNodeEmission"); c_ = [int(h[i:i + 2], 16) / 255 for i in (1, 3, 5)]
        e.inputs[0].default_value = [*(v / 12.92 if v <= .04045 else ((v + .055) / 1.055) ** 2.4 for v in c_), 1]; e.inputs[1].default_value = 1.25 / 2 ** S.view_settings.exposure
        t.links.new(e.outputs[0], next(n for n in t.nodes if n.type == "OUTPUT_MATERIAL" and n.is_active_output).inputs[0])
    if "OUTSIDE" in bpy.data.collections: bpy.data.collections["OUTSIDE"].hide_render = True                # from above the floor lies on calm paper
    for o in bpy.data.collections["CEILING"].all_objects: o.visible_camera = False       # also the low ceilings below the cut, as in the browser
    for o in bpy.data.objects:                                                            # the long stone slabs above and below this floor belong to the view through a window
        if o.name.startswith("EXT_STONE_RUN"): o.visible_camera = False


views = [v for v in json.load(open(ol.path("model/views.json")))["views"] if not opt.get("views") or v["id"].split("_")[0] in opt["views"].split(",")]
for v in sorted(views, key=lambda v: bool(v.get("plan"))):
    t = time.time(); ol.set_state(L, state); ev = EV.get(state, {}).get(v["id"]); plan = v.get("plan"); ol.set_camera(v["eye"], v["look"], v["hfov"], v.get("shift", 0), (W, H), level=not plan); S.view_settings.exposure = ev if ev is not None else S.view_settings.exposure; outside(state); f = S.render.image_settings; name = f"{out}/{v['id']}{'' if state == 'day' else '_' + state}.png"
    if plan: cut_open(); f.color_mode = "RGBA"
    else: f.color_mode = "RGB"
    f.file_format = "PNG"; f.color_depth = "16" if plan else "8"; S.render.filepath = name; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(name); a = np.empty(W * H * 4, np.float32); im.colorspace_settings.name = "Non-Color"; im.pixels.foreach_get(a); a = a.reshape(-1, 4)
    if plan:                                                                              # the free ground round the floor
        a[:, :3] = a[:, :3] * a[:, 3:] + np.array(GROUND) * (1 - a[:, 3:]); a[:, 3] = 1; new = bpy.data.images.new("out", W, H, alpha=False); new.colorspace_settings.name = "Non-Color"; new.pixels.foreach_set(a.ravel()); new.filepath_raw = name; new.file_format = "PNG"; new.save(); bpy.data.images.remove(new)
    g = a[:, :3].mean(1); bpy.data.images.remove(im); print(f"STILL {os.path.basename(name)} {W}x{H} exposure {S.view_settings.exposure:.2f} {time.time() - t:.0f} s, mean {g.mean():.2f}, 5 % {np.quantile(g, .05):.2f}, 95 % {np.quantile(g, .95):.2f}", flush=True)
