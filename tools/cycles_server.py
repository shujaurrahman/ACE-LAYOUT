"""The one Blender that makes pictures on this Mac. It stays open and works through the orders in build/queue/, oldest first.
Start:  blender -b --factory-startup --python-exit-code 1 -P tools/cycles_server.py
Order:  .venv/bin/python tools/cycles.py OUT.png --eye=x,y,z --look=x,y,z      (see there)
Stop:   touch build/queue/STOP
Every module in build/model is loaded, a module is loaded again when it was built again."""
import bpy, glob, importlib, json, math, os, sys, time, traceback, subprocess
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import office_lib as ol
import numpy as np
Q = ol.path("build/queue"); os.makedirs(Q, exist_ok=True); have = {}; lamps_of = {}; state = {}


def fresh():
    bpy.ops.wm.read_factory_settings(use_empty=True); L = ol.look(); ol.setup_render(64, L); bpy.context.scene.render.use_persistent_data = True; c = ol.collection("FIXED"); ol.add_sun(c, L); ol.add_portals(c); state.update(code=os.path.getmtime(ol.__file__), lib=ol.Library(), look=L, chairs=ol.add_chairs(ol.collection("CHAIRS"))); ol.dress_chairs(state["lib"])


def drop(mod):
    c = bpy.data.collections.get("M_" + mod)
    if not c: return
    for o in list(c.objects):
        d = o.data; bpy.data.objects.remove(o)
        if d is not None and d.users == 0: (bpy.data.meshes if isinstance(d, bpy.types.Mesh) else bpy.data.lights).remove(d)


def sync(want):
    if os.path.getmtime(ol.__file__) > state["code"]: importlib.reload(ol); have.clear(); state.clear(); fresh()
    files = {os.path.basename(f)[:-4]: os.path.getmtime(f) for f in glob.glob(ol.OUT + "/*.npz")}; files = {k: t for k, t in files.items() if k in want or not k.startswith("_")}; msg = []; t = max(os.path.getmtime(f) for f in glob.glob(ol.path("model/materials*.json")) + glob.glob(ol.path("model/chair_materials.json")) + [ol.path("model/look.json")])
    if state.get("mats") != t:
        state["lib"].refresh(); L = ol.look()
        if L != state["look"]: state["look"] = L; [bpy.data.objects.remove(o) for o in list(bpy.data.objects) if o.name.startswith("SUN")]; ol.add_sun(ol.collection("FIXED"), L); [drop(m) for m in list(have)]; have.clear()
        ol.dress_chairs(state["lib"]); state["mats"] = t
    for m, t in files.items():
        if have.get(m) == t: continue
        drop(m); c = ol.collection("M_" + m); n, lamps = ol.add_parts(m, state["lib"], lambda _: c)
        for d in lamps: ol.add_lamp(d, c, state["look"])
        have[m] = t; msg.append(f"{m} {n} parts {len(lamps)} lamps")
    for m in list(have):
        c = bpy.data.collections.get("M_" + m)
        if c: c.hide_render = m not in files or (bool(want) and m not in want) or (m.startswith("_") and m not in want)
    ch = bpy.data.collections["CHAIRS"]; ch.hide_render = bool(want) and "chairs" not in want and not ({"shell", "floors"} & set(want)); return msg


def shoot(r):
    t = time.time(); s = bpy.context.scene; want = [m for m in (r.get("mods") or "").split(",") if m]; msg = sync(want); s = bpy.context.scene; ol.set_state(state["look"], r.get("time", "day")); v = ol.views()[r["view"]] if r.get("view") else {}
    eye = r.get("eye") or v["eye"]; look = r.get("look") or v["look"]; ol.set_camera(eye, look, float(r.get("fov") or v.get("hfov") or 65), float(r.get("shift") or v.get("shift") or 0), r.get("size") or (1280, 720), level=bool(v) and not v.get("plan") or bool(r.get("level")))
    for o in s.objects:
        if o.type == "LIGHT" and o.data.type == "SUN": o.data.energy *= float(r.get("sun") or 1)
    s.cycles.samples = int(r.get("samples") or 64); s.view_settings.exposure += float(r.get("ev") or 0)
    for o in bpy.data.objects:
        if "move" in o: ol.pose(o, json.loads(o["move"]), float(r["open"]) if r.get("open") not in (None, "") else None)
        if "module" in o and r.get("only"): o.hide_render = r["only"] not in o.name
        elif "module" in o and o.hide_render: o.hide_render = False
    f = s.render.image_settings; exr = r["out"].endswith(".exr"); f.file_format = "OPEN_EXR" if exr else "JPEG" if r["out"].endswith(".jpg") else "PNG"; f.color_mode = "RGB"
    if exr: f.color_depth = "16"; f.exr_codec = "DWAA"                                    # linear light without exposure and view, for tools/grade.py
    elif f.file_format == "JPEG": f.quality = 94
    s.render.filepath = r["out"]; bpy.ops.render.render(write_still=True); im = bpy.data.images.load(r["out"]); a = np.empty(im.size[0] * im.size[1] * 4, np.float32); im.pixels.foreach_get(a); a = a.reshape(-1, 4)[:, :3]; g = a.mean(1); bpy.data.images.remove(im)
    miss = sorted(state["lib"].missing); return f"{time.time() - t:.1f} s; picture mean {g.mean():.2f}, darkest 5 % {np.quantile(g, .05):.2f}, brightest 5 % {np.quantile(g, .95):.2f}" + (f"; loaded {', '.join(msg)}" if msg else "") + (f"; UNKNOWN MATERIALS {miss}" if miss else "")


fresh()
for f in glob.glob(Q + "/*.busy"): open(f[:-5] + ".err", "w").write("Blender stopped while it worked on this order"); os.remove(f)
open(Q + "/READY", "w").write(str(os.getpid())); print("SERVER READY", flush=True); idle = time.time()
while not os.path.exists(Q + "/STOP"):
    todo = sorted(glob.glob(Q + "/*.req"), key=os.path.getmtime)
    if not todo: time.sleep(.4); continue
    b = todo[0][:-4]
    try: os.replace(b + ".req", b + ".busy"); r = json.load(open(b + ".busy"))
    except OSError: continue
    try:
        if r.get("run"): p = subprocess.run([bpy.app.binary_path] + r["run"], cwd=ol.ROOT, stdout=subprocess.PIPE, stderr=subprocess.STDOUT, text=True); res, ok = p.stdout[-6000:], p.returncode == 0
        elif r.get("fresh"): have.clear(); state.clear(); fresh(); res, ok = "scene made anew", True
        else: res, ok = shoot(r), True
    except Exception: res, ok = traceback.format_exc()[-1500:], False
    tmp = b + ".tmp"; open(tmp, "w").write(res); os.replace(tmp, b + (".ok" if ok else ".err")); os.path.exists(b + ".busy") and os.remove(b + ".busy"); print(os.path.basename(b), "OK" if ok else "ERR", res[-300:], flush=True)
os.remove(Q + "/READY"); os.remove(Q + "/STOP"); print("SERVER STOPPED")
