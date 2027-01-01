"""White model of the ACE office from plan/ace_plan.json.

  <blender> -b --factory-startup --python-exit-code 1 -P tools/build_shell.py -- plan/ace_plan.json build

Makes build/shell.blend with walls, columns, glass, doors, ceiling, simple stand-ins for the furniture,
and TOUR_CAM, the animated camera that walks through every room and back. Writes build/tour_camera.json
(one pose per frame) for the browser. Every object that stands for a plan item carries the custom property
"plan_id". Keep it when you swap a stand-in for a real model, because tools/measure_scene.py reads it.
Tested on Blender 5.3.1.
"""
import bpy, json, math, os, sys
from mathutils import Matrix, Vector

args = sys.argv[sys.argv.index("--") + 1:] if "--" in sys.argv else ["plan/ace_plan.json", "build"]
P = json.load(open(args[0])); OUT = os.path.abspath(args[1]); os.makedirs(OUT, exist_ok=True)
A = P["NOT_ON_DRAWING_assumed"]; WALL_H = A["wall_build_height_mm"]; CEIL = A["ceiling_height_mm"]["default"]
FPS = 30

bpy.ops.wm.read_factory_settings(use_empty=True)
scene = bpy.context.scene
scene.unit_settings.system = "METRIC"; scene.render.fps = FPS

def coll(name):
    c = bpy.data.collections.new(name); scene.collection.children.link(c); return c
C = {n: coll(n) for n in ("SHELL", "GLASS", "DOORS", "CEILING", "FURNITURE", "PLANTS", "CAMERA", "LIGHTS")}

def mat(name, rgb, rough=0.6, alpha=1.0, metal=0.0):
    m = bpy.data.materials.new(name); m.use_nodes = True
    b = next(n for n in m.node_tree.nodes if n.type == "BSDF_PRINCIPLED")
    b.inputs["Base Color"].default_value = (*rgb, 1); b.inputs["Roughness"].default_value = rough
    b.inputs["Alpha"].default_value = alpha; b.inputs["Metallic"].default_value = metal
    m.diffuse_color = (*rgb, alpha); return m
M = {"existing": mat("wall_existing", (.80, .79, .76)), "new_brick_125": mat("wall_new_brick", (.80, .79, .76)),
     "gypsum_75": mat("wall_gypsum", (.86, .85, .82)), "column": mat("column", (.62, .60, .57)),
     "floor": mat("floor", (.55, .53, .50), .35), "ceiling": mat("ceiling", (.90, .90, .89)),
     "glass": mat("glass", (.75, .88, .90), .02, .16), "frame": mat("frame", (.05, .05, .05), .35, 1, .8),
     "timber": mat("timber", (.36, .22, .13)), "desk": mat("desk", (.72, .60, .46)), "seat": mat("seat", (.12, .28, .30)),
     "soft": mat("soft", (.45, .42, .37)), "store": mat("store", (.50, .47, .43)), "plant": mat("plant", (.10, .30, .10)),
     "white": mat("sanitary", (.9, .9, .9), .15), "dark": mat("dark", (.03, .03, .03), .25)}

def box(name, r, z0, z1, m, c, plan_id=None, origin=None):
    """r = [x0,y0,x1,y1] in plan mm. origin = plan point for the object origin (default: centre on the floor)."""
    x0, y0, x1, y1 = [v / 1000 for v in r]; y0, y1 = -y1, -y0; z0 /= 1000; z1 /= 1000
    ox, oy = (origin[0] / 1000, -origin[1] / 1000) if origin else ((x0 + x1) / 2, (y0 + y1) / 2)
    v = [(x - ox, y - oy, z) for z in (z0, z1) for x, y in ((x0, y0), (x1, y0), (x1, y1), (x0, y1))]
    f = [(3, 2, 1, 0), (4, 5, 6, 7), (0, 1, 5, 4), (1, 2, 6, 5), (2, 3, 7, 6), (3, 0, 4, 7)]
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.materials.append(M[m] if isinstance(m, str) else m)
    o = bpy.data.objects.new(name, me); o.location = (ox, oy, 0); c.objects.link(o)
    if plan_id: o["plan_id"] = plan_id
    return o

def cyl(name, center, d, z0, z1, m, c, plan_id=None, n=48):
    ox, oy, r = center[0] / 1000, -center[1] / 1000, d / 2000
    ring = [(r * math.cos(2 * math.pi * i / n), r * math.sin(2 * math.pi * i / n)) for i in range(n)]
    v = [(x, y, z0 / 1000) for x, y in ring] + [(x, y, z1 / 1000) for x, y in ring]
    f = [tuple(range(n - 1, -1, -1)), tuple(range(n, 2 * n))] + [(i, (i + 1) % n, n + (i + 1) % n, n + i) for i in range(n)]
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.materials.append(M[m])
    o = bpy.data.objects.new(name, me); o.location = (ox, oy, 0); c.objects.link(o)
    if plan_id: o["plan_id"] = plan_id
    return o

def slab(name, outline, z0, z1, m, c):
    n = len(outline); v = [(x / 1000, -y / 1000, z / 1000) for z in (z0, z1) for x, y in outline]
    f = [tuple(range(n)), tuple(range(2 * n - 1, n - 1, -1))] + [(n + i, n + (i + 1) % n, (i + 1) % n, i) for i in range(n)]
    me = bpy.data.meshes.new(name); me.from_pydata(v, [], f); me.materials.append(M[m]); o = bpy.data.objects.new(name, me); c.objects.link(o); return o

taken = []                     # full-height footprints already built: nothing may overlap them (overlaps turn black in a bake)
def carve(r):
    parts = [r]
    for s in taken:
        rest = []
        for p in parts:
            a, b, c, d = max(p[0], s[0]), max(p[1], s[1]), min(p[2], s[2]), min(p[3], s[3])
            if c - a <= 1 or d - b <= 1: rest.append(p); continue
            rest += [q for q in ([p[0], p[1], a, p[3]], [c, p[1], p[2], p[3]], [a, p[1], c, b], [a, d, c, p[3]]) if q[2] - q[0] > 1 and q[3] - q[1] > 1]
        parts = rest
    return parts

# ---------- floor, ceiling, columns, shafts, walls, windows
slab("FLOOR", P["footprint_outline"], -100, 0, "floor", C["SHELL"])
slab("CEILING", P["footprint_outline"], CEIL, CEIL + 20, "ceiling", C["CEILING"])
for i, r in enumerate(P["columns_600x600"], 1): box(f"COL{i}", r, 0, WALL_H, "column", C["SHELL"], f"COL{i}"); taken.append(r)
for s in P["shafts_closed"]:
    if "outer" in s: box(s["id"], s["outer"], 0, WALL_H, "existing", C["SHELL"], s["id"]); taken.append(s["outer"])
wins = {}
for w in A["windows"]: wins.setdefault(w["wall"], []).append(w)
for w in P["walls"]:
    r = w["rect"]; cuts = sorted(wins.get(w["id"], []), key=lambda k: k["from"])
    if not cuts:
        for j, q in enumerate(carve(r)): box(w["id"] + (f".{j}" if j else ""), q, 0, WALL_H, w["kind"], C["SHELL"], w["id"])
        taken.append(r); continue
    k = 0 if cuts[0]["axis"] == "x" else 1; at = r[k]; part = 0
    def piece(a, b, z0, z1):
        global part
        q = list(r); q[k], q[k + 2] = a, b
        for q in carve(q): part += 1; box(f'{w["id"]}.{part}', q, z0, z1, w["kind"], C["SHELL"], w["id"])
    for n in cuts:
        piece(at, n["from"], 0, WALL_H); piece(n["from"], n["to"], 0, n["sill"]); piece(n["from"], n["to"], n["head"], WALL_H)
        mid = (r[1 - k] + r[3 - k]) / 2; g = [0, 0, 0, 0]; g[k], g[k + 2], g[1 - k], g[3 - k] = n["from"], n["to"], mid - 6, mid + 6
        box(n["id"], g, n["sill"], n["head"], "glass", C["GLASS"])
        bars = max(1, round((n["to"] - n["from"]) / 1250))
        for i in range(bars + 1):
            p = n["from"] + (n["to"] - n["from"]) * i / bars; q = list(g); q[k], q[k + 2], q[1 - k], q[3 - k] = p - 25, p + 25, mid - 35, mid + 35
            box(f'{n["id"]}_bar{i}', q, n["sill"], n["head"], "frame", C["GLASS"])
        at = n["to"]
    piece(at, r[k + 2], 0, WALL_H); taken.append(r)

cv = P["curved_partition"]; n = 16; pts = []
for rad in (cv["outer_radius"], cv["inner_radius"]):
    a = [math.radians(90 - 90 * i / n) for i in range(n + 1)]
    pts.append([((cv["center"][0] + rad * math.cos(t)) / 1000, -(cv["center"][1] - rad * math.sin(t)) / 1000) for t in a])
v = [(x, y, z) for z in (0, WALL_H / 1000) for ring in pts for x, y in ring]; k = n + 1; f = []
for i in range(n):
    f += [(i, i + 1, 2 * k + i + 1, 2 * k + i), (k + i + 1, k + i, 3 * k + i, 3 * k + i + 1), (2 * k + i, 2 * k + i + 1, 3 * k + i + 1, 3 * k + i), (i + 1, i, k + i, k + i + 1)]
me = bpy.data.meshes.new(cv["id"]); me.from_pydata(v, [], f); me.materials.append(M["gypsum_75"])
o = bpy.data.objects.new(cv["id"], me); o["plan_id"] = cv["id"]; C["SHELL"].objects.link(o)

# ---------- glass partitions and doors
for g in P["glass_partitions_75"]:
    x0, y0, x1, y1 = r = g["rect"]; k = 0 if x1 - x0 > y1 - y0 else 1; mid = (r[1 - k] + r[3 - k]) / 2; q = list(r); q[1 - k], q[3 - k] = mid - 6, mid + 6
    box(g["id"], q, 40, CEIL - 40, "glass", C["GLASS"], g["id"]); box(g["id"] + "_sill", r, 0, 40, "frame", C["GLASS"], g["id"]); box(g["id"] + "_head", r, CEIL - 40, CEIL, "frame", C["GLASS"], g["id"])
    m = max(1, round((r[k + 2] - r[k]) / 1100))
    for i in range(m + 1):
        p = min(max(r[k] + (r[k + 2] - r[k]) * i / m, r[k] + 20), r[k + 2] - 20); q = list(r); q[k], q[k + 2] = p - 20, p + 20
        box(f'{g["id"]}_post{i}', q, 40, CEIL - 40, "frame", C["GLASS"], g["id"])
STEP = {"N": (0, -1), "S": (0, 1), "E": (1, 0), "W": (-1, 0)}
for d in P["doors"]:
    r = d["opening"]; k = 0 if r[2] - r[0] > r[3] - r[1] else 1; L = r[k + 2] - r[k]; mid = (r[1 - k] + r[3 - k]) / 2
    head = A["door_head_mm"][d["kind"]]; glass = d["kind"] in ("glass", "double"); t = 6 if glass else 22
    box(d["id"] + "_head", r, head, WALL_H, "gypsum_75" if d["kind"] == "glass" else "existing", C["SHELL"], d["id"])
    sides = ["W", "E"] if k == 0 else ["N", "S"]; hinges = sides if d["leaves"] == 2 else [d["hinge_side"]]
    for hs in hinges:
        lo = hs in ("W", "N"); w = (L / 2 if d["leaves"] == 2 else L) - 40; hp = r[k] + 30 if lo else r[k + 2] - 30
        q = [0, 0, 0, 0]; q[k], q[k + 2] = (hp, hp + w) if lo else (hp - w, hp); q[1 - k], q[3 - k] = mid - t, mid + t
        org = [0, 0]; org[k], org[1 - k] = hp, mid
        o = box(f'{d["id"]}_LEAF_{hs}', q, 8, head - 8, "glass" if glass else "timber", C["DOORS"], None, org)
        ax = (1, 0) if k == 0 else (0, 1); a = Vector((ax[0], -ax[1])) * (1 if lo else -1); b = Vector((STEP[d["swings_into"]][0], -STEP[d["swings_into"]][1]))
        ang = math.atan2(a.x * b.y - a.y * b.x, a.dot(b)); o["open_angle"] = ang; o.rotation_euler.z = 0 if d["at_rest"] == "shut" else ang   # origin sits on the hinge
for l in P["lift_doors"]:
    q = list(l["opening"]); q[1] += 30; q[3] -= 30; box(l["id"], q, 0, 2100, "frame", C["DOORS"], l["id"]); box(l["id"] + "_head", l["opening"], 2100, WALL_H, "existing", C["SHELL"], l["id"])

# ---------- furniture stand-ins. Seats: origin at the seat centre, local -Y is the way the person looks.
TURN = {"S": 0, "E": 90, "N": 180, "W": 270}
def seat(name, center, facing, size=560, z=450, back=850, m="seat"):
    s = size / 2; cx, cy = center; o = box(name, [cx - s, cy - s, cx + s, cy + s], z - 60, z, m, C["FURNITURE"], name, center)
    b = box(name + "_back", [cx - s, cy - s, cx + s, cy - s + 60], z, back, m, C["FURNITURE"], None, center); b.parent = o; b.location = (0, 0, 0)
    p = cyl(name + "_leg", center, 60, 0, z - 60, "frame", C["FURNITURE"], None, 12); p.parent = o; p.location = (0, 0, 0)
    o.rotation_euler.z = math.radians(TURN[facing]); return o
def table(name, r, z=750, m="desk"):
    box(name, r, z - 30, z, m, C["FURNITURE"], name); x0, y0, x1, y1 = r
    for i, (x, y) in enumerate(((x0 + 60, y0 + 60), (x1 - 60, y0 + 60), (x1 - 60, y1 - 60), (x0 + 60, y1 - 60))): box(f"{name}_leg{i}", [x - 25, y - 25, x + 25, y + 25], 0, z - 30, "frame", C["FURNITURE"], name)
for f in P["furniture"]:
    i, t = f["id"], f["item"]
    if "desk" in f and "chair_center" in f:
        table(i + "_DESK", f["desk"]); bpy.data.objects[i + "_DESK"]["plan_id"] = i + "_DESK"
        for o in C["FURNITURE"].objects:
            if o.name.startswith(i + "_DESK_leg"): o["plan_id"] = i + "_DESK"
        x0, y0, x1, y1 = f["desk"]; dx, dy = STEP[f["facing"]]; mx, my = (x0 + x1) / 2 + dx * 170, (y0 + y1) / 2 + dy * 170; hw, hd = (300, 15) if dx == 0 else (15, 300)
        box(i + "_SCREEN", [mx - hw, my - hd, mx + hw, my + hd], 870, 1220, "dark", C["FURNITURE"]); seat(i + "_CHAIR", f["chair_center"], f["facing"], back=1000)
    elif "center" in f and "facing" in f: seat(i, f["center"], f["facing"], 540, 750 if "high stool" in t else 450, 1050 if "high stool" in t else 860)
    elif "diameter" in f: cyl(i, f["center"], f["diameter"], 0, 740 if i == "M1-TABLE" else 330 if i == "REC-TABLE-S" else 420, "desk", C["FURNITURE"], i)
    elif "rect" in f:
        r = f["rect"]; key = t.lower()
        if t.startswith("slot"): box(i, r, 750, 752, "dark", C["FURNITURE"], i)
        elif "planter" in key: box(i, r, 0, 700, "store", C["PLANTS"], i); q = [r[0] + 40, r[1] + 40, r[2] - 40, r[3] - 40]; box(i + "_green", q, 700, 1250, "plant", C["PLANTS"])
        elif "spine" in key or "sofa back" in key: box(i, r, 0, 1050, "soft", C["FURNITURE"], i)
        elif "sofa" in key or "pouf" in key: box(i, r, 0, 430, "soft", C["FURNITURE"], i)
        elif "booth" in key:
            box(i, [r[0] + 35, r[1] + 90, r[2] - 35, r[3]], 0, 430, "soft", C["FURNITURE"], i); box(i + "_back", [r[0], r[1], r[2], r[1] + 90], 0, 1500, "soft", C["FURNITURE"], i)
            for e, q in enumerate(([r[0], r[1] + 90, r[0] + 35, r[3]], [r[2] - 35, r[1] + 90, r[2], r[3]])): box(f"{i}_side{e}", q, 0, 1500, "soft", C["FURNITURE"], i)
        elif "tv" in key: box(i, r, 900, 1650, "dark", C["FURNITURE"], i)
        elif key == "double sink": box(i, r, 880, 902, "white", C["FURNITURE"], i)
        elif "cubicle" in key:
            x0, y0, x1, y1 = r
            for e, q in enumerate(([x0, y0, x0 + 20, y1], [x1 - 20, y0, x1, y1], [x0, y0, x0 + 215, y0 + 20], [x1 - 175, y0, x1, y0 + 20], [x0, y1 - 20, x1, y1])): box(f"{i}_{e}", q, 100, 2050, "store", C["FURNITURE"], i)
            x, y = f["wc_center"]; box(i + "_wc", [x - 180, y - 290, x + 180, y + 290], 0, 420, "white", C["FURNITURE"])
        elif "vanity" in key or "pantry" in key: box(i, r, 0, 880, "store", C["FURNITURE"], i)
        elif "high table" in key: table(i, r, 1050)
        elif "reception desk" in key: box(i, r, 0, 1050, "desk", C["FURNITURE"], i)
        elif "table" in key or "desk" in key or "counter" in key or "ledge" in key: table(i, r)
        else: box(i, r, 0, 1800 if "refrig" in key else 1100 if "copier" in key else CEIL if "closed" in key else 2100 if i in ("REC-STORAGE", "REC-STORAGE-S") else 750 if "HEAD" in i or "return" in key else 1200, "store", C["FURNITURE"], i)
    elif "centers" in f:
        for e, (x, y) in enumerate(f["centers"]): box(f"{i}_{e}", [x - 170, y - 130, x + 170, y + 130], 450, 1050, "white", C["FURNITURE"])

box("COL-CORNER", [15518, 14444, 15622, 14644], 0, 1050, "soft", C["FURNITURE"])        # closes the joint between the two sofa backs

# ---------- the walking camera: entrance > every room > back
T = P["tour"]; xy = [Vector((x / 1000, -y / 1000)) for x, y in T["path_xy"]]; v = T["walk_speed_m_per_s"]
s = [0.0]
for a, b in zip(xy, xy[1:]): s.append(s[-1] + (b - a).length)
stops = T["stops"]; poses = []
def at(d):
    lo, hi = 0, len(s) - 1
    while hi - lo > 1:
        m = (lo + hi) // 2; lo, hi = (m, hi) if s[m] <= d else (lo, m)
    return xy[lo].lerp(xy[hi], (d - s[lo]) / max(1e-9, s[hi] - s[lo]))
def heading(a, b): return math.atan2((b - a).y, (b - a).x)
def near(a, ref): return ref + (a - ref + math.pi) % (2 * math.pi) - math.pi
look = [Vector((q["look_at_xy"][0] / 1000, -q["look_at_xy"][1] / 1000)) for q in stops]; sd = [s[q["path_index"]] for q in stops]
eye = T["eye_height_mm"] / 1000; aim = [math.atan2(q["look_at_height_mm"] / 1000 - eye, (look[i] - at(sd[i])).length) for i, q in enumerate(stops)]
aim = [max(math.radians(-13), min(0, a)) for a in aim]                  # look down a little at the furniture, never more than 13 degrees
yaw = heading(at(sd[0]), look[0]); pitch = aim[0]; spin = 0.0
def turn(goal, tilt=math.radians(-3), top=math.radians(75), acc=math.radians(170)):
    """Turn like a person: never faster than 75 degrees a second, with a soft start and stop. Returns what is left to turn."""
    global yaw, spin, pitch
    pitch += max(-math.radians(12) / FPS, min(math.radians(12) / FPS, (tilt - pitch) * 2.5 / FPS))
    left = near(goal, yaw) - yaw; want = max(-top, min(top, left * 3)); spin += max(-acc / FPS, min(acc / FPS, want - spin)); yaw += spin / FPS
    return abs(near(goal, yaw) - yaw)
stop_frames = []
for i, q in enumerate(stops):
    p = at(sd[i]); held = 0
    while held < q["hold_seconds"] * FPS:                               # stand still; the clock starts once the view has settled
        held += turn(heading(p, look[i]), aim[i]) < math.radians(4); poses.append((p.x, p.y, yaw, pitch))
    stop_frames.append({"name": q["name"], "frame": len(poses)})
    if i + 1 == len(stops): break
    L = sd[i + 1] - sd[i]; ramp = min(0.9, L / 2); d = 0.0; back_out = "backwards" in q["note"]
    while d < L:
        speed = v * max(0.12, min(1, d / ramp, (L - d) / ramp)); d = min(L, d + speed / FPS); p = at(sd[i] + d)
        if back_out and d < 1.6: turn(heading(p, look[i]), aim[i])              # leave small rooms walking backwards
        elif L - d < 1.5: turn(heading(p, look[i + 1]), aim[i + 1])
        else: turn(heading(p, at(min(s[-1], sd[i] + d + 1.3))))
        poses.append((p.x, p.y, yaw, pitch))
cam = bpy.data.cameras.new("TOUR_CAM"); cam.lens = 20; cam.clip_start = 0.05; co = bpy.data.objects.new("TOUR_CAM", cam); C["CAMERA"].objects.link(co); scene.camera = co
scene.frame_start = 1; scene.frame_end = len(poses)
for n, (x, y, a, tilt) in enumerate(poses, 1):
    if (n - 1) % 5 and n != len(poses): continue
    co.location = (x, y, eye); co.rotation_euler = (math.pi / 2 + tilt, 0, a - math.pi / 2); co.keyframe_insert("location", frame=n); co.keyframe_insert("rotation_euler", frame=n)
for q in stop_frames: scene.timeline_markers.new(q["name"], frame=q["frame"])
json.dump({"fps": FPS, "eye_height_m": eye, "horizontal_view_deg": 84, "axes": "each pose is [x, y, yaw, pitch]: Blender metres; radians; yaw 0 = +X, counter-clockwise; pitch below 0 looks down", "stops": stop_frames, "poses": [[round(c, 4) for c in q] for q in poses]}, open(os.path.join(OUT, "tour_camera.json"), "w"))
bpy.ops.wm.save_as_mainfile(filepath=os.path.join(OUT, "shell.blend"))
print(f"SHELL OK: {len(bpy.data.objects)} objects, tour {len(poses)} frames = {len(poses) / FPS:.0f} s, {len(stops)} stops")
