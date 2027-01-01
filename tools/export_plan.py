"""Plan data for the browser: rooms, solids, doors, lifts, the camera route and the drawing as a map picture.
Command: .venv/bin/python tools/export_plan.py [OUT=web/data]     (reads plan/, build/placed.json, build/tour_camera.json)

plan.json is in metres with the axes of three.js: x = east, z = south, y = up. Angles: yaw 0 looks east, counter-clockwise seen from above
(as in build/tour_camera.json); looking direction = (cos yaw, 0, -sin yaw). Everything comes from plan/ace_plan.json; the only sizes from
elsewhere are the seats' (the makers' models, measured in build/placed.json). Format: web/ENGINE.md."""
import json, math, os, re, sys
import numpy as np
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__))); sys.path.insert(0, os.path.join(ROOT, "model"))
import plan as pl
from shapely.geometry import LineString, Point, Polygon, box
from shapely.ops import unary_union
from shapely.strtree import STRtree

OUT = sys.argv[1] if len(sys.argv) > 1 else os.path.join(ROOT, "web/data"); os.makedirs(OUT, exist_ok=True)
P = pl.P; m = lambda v: round(v / 1000, 4)
ring = lambda g: [[m(x), m(y)] for x, y in list(g.exterior.coords)[:-1]]
placed = json.load(open(os.path.join(ROOT, "build/placed.json"))); tour = json.load(open(os.path.join(ROOT, "build/tour_camera.json")))

# ---- names. Rooms carry the name from the drawing. Rooms and zones without one get a plain name, marked "unnamed".
AREAS = dict([("COLLAB", "Collab area"), ("BOOTHS", "Booths"), ("REPRO", "Repro"), ("WAITING", "Waiting lounge"), ("TOILET-LOBBY", "Toilet lobby"), ("CAFE-ENTRY", "Way to the cafeteria"), ("VESTIBULE", "Meeting vestibule"), ("RECEPTION-EXIT", "Reception, south exit"),
              ("WS-NW", "North-west team"), ("WS-N-WALL", "North window team"), ("WS-NE", "North-east team"), ("WS-MID", "Quiet team of 4"), ("WS-SE", "South-east team"), ("PASSAGE-MAIN", "Main passage"), ("PASSAGE-N", "North passage"), ("PASSAGE-S", "South passage"),
              ("AISLE-EAST", "Collab area"), ("AISLE-NE", "North-east bay"), ("AISLE-SE", "Way to the head cabins")])
STOP = {"Lift lobby": "LIFT-LOBBY", "Reception": "RECEPTION", "Collab area": "COLLAB", "Conference room": "CONFERENCE", "Booths": "BOOTHS", "North-east team": "WS-NE", "North window team": "WS-N-WALL", "Repro": "REPRO", "North-west team": "WS-NW", "Cabin 04": "CABIN-04",
        "Cabin 03": "CABIN-03", "Cabin 02": "CABIN-02", "Cabin 01": "CABIN-01", "Quiet team of 4": "WS-MID", "Store": "STORE", "Waiting lounge": "WAITING", "South-east team": "WS-SE", "Head cabin 02": "HEAD-CABIN-02", "Head cabin 01": "HEAD-CABIN-01", "Meeting room 02": "MEETING-02",
        "Meeting room 01": "MEETING-01", "Cafeteria": "CAFETERIA", "Pantry": "CAFETERIA", "Female toilet": "FEMALE-TOILET", "Male toilet": "MALE-TOILET", "Reception again": "RECEPTION", "Lift lobby again": "LIFT-LOBBY"}


def nice(label):
    if label.startswith("(no name)"): t = label[9:].strip(); return t[0].upper() + t[1:], True
    return re.sub(r"\s*\([^)]*\)|\s+12 \(pax\)", "", label).replace(" 12 + PANTRY COUNTER", " + PANTRY COUNTER").strip(), False


# ---- solids: what a body cannot pass. y0..y1 = height range
solids = []
def solid(id, kind, shape, z0, z1):
    for g in getattr(shape, "geoms", [shape]):
        if g.area > 1: solids.append(dict(id=id, kind=kind, ring=ring(g), y0=m(z0), y1=m(z1)))

def body(id, r=60):
    """A seat as the maker's model measures it, corners taken off a little."""
    x0, y0, x1, y1 = placed[id]["rect"]; r = min(r, (x1 - x0) / 3, (y1 - y0) / 3); return box(x0 + r, y0 + r, x1 - r, y1 - r).buffer(r, quad_segs=2)

H = pl.WALL_H
for w in P["walls"]: solid(w["id"], "wall", box(*w["rect"]), 0, H)
for k, r in pl.COLUMNS.items(): solid(k, "column", box(*r), 0, H)
shut = pl.SOLID.buffer(0)
for g in getattr(shut, "geoms", [shut]):                     # rooms without a door are closed: fill the holes nobody can enter
    for h in g.interiors:
        q = Polygon(h)
        if any(q.contains(r.representative_point()) for r in pl.ROOMS.values()) or q.contains(Point(13000, 10000)): continue
        solid("CLOSED", "shaft", q.buffer(5), 0, H)
for s in P["shafts_closed"]:
    if "outer" in s: solid(s["id"], "shaft", box(*s["outer"]), 0, H)
    elif "inner" in s: solid(s["id"], "shaft", box(*s["inner"]).buffer(20, join_style=2), 0, H)
solid("GY-CURVE", "wall", pl.CURVED, 0, H)
for g in P["glass_partitions_75"]: solid(g["id"], "glass", box(*g["rect"]), 0, H)
st = P["stair"]; solid("STAIR", "stair", box(*[min(st["flight_down"][0], st["flight_up"][0]), st["flight_down"][1], max(st["flight_down"][2], st["flight_up"][2]), st["flight_up"][3]]), 0, 1.1e3)
FLAT = ("CONF-TABLE-SLOT", "PANTRY-SINK", "M-URINALS")
for f in P["furniture"]:
    i = f["id"]
    if i in FLAT: continue
    if "desk" in f:                                          # workstation: desk + chair
        z = placed.get(i + "_DESK", {}).get("z", [0, 740]); solid(i, "furniture", box(*f["desk"]), 0, max(z[1], 740)); solid(i, "seat", body(i + "_CHAIR"), 0, placed[i + "_CHAIR"]["z"][1])
    elif "center" in f and "facing" in f: solid(i, "seat", body(i), 0, placed[i]["z"][1])
    elif "diameter" in f: solid(i, "furniture", Point(f["center"]).buffer(f["diameter"] / 2, quad_segs=6), 0, placed[i]["z"][1])
    elif i in ("REC-SOFA", "WAIT-SOFA"): solid(i, "furniture", body(i), 0, placed[i]["z"][1])
    elif "rect" in f: solid(i, "furniture", box(*f["rect"]), 0, placed.get(i, {}).get("z", [0, 750])[1])
solid("COL-CORNER", "furniture", box(*pl.JOINTS["COL-CORNER"]), 0, 780)
for u in next(f for f in P["furniture"] if f["id"] == "M-URINALS")["centers"]: solid("M-URINALS", "furniture", box(u[0] - 190, 21875, u[0] + 190, 22250), 300, 1000)
no = [w for w in P["walls"] if w["id"].startswith("LOBBY-S")]

# ---- doors and lifts
D = {"N": (0, -1), "S": (0, 1), "E": (1, 0), "W": (-1, 0)}
def beside(rect, d=350):
    """Room ids on both sides of an opening."""
    x0, y0, x1, y1 = rect; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; ax = x1 - x0 > y1 - y0
    pts = [(cx, y0 - d), (cx, y1 + d)] if ax else [(x0 - d, cy), (x1 + d, cy)]
    return [where(*q) for q in pts]
def where(x, y):
    r = pl.room_at(x, y)
    if r not in (None, "OPEN"): return r
    for z in sorted(P["open_zones"], key=lambda z: (z["rect"][2] - z["rect"][0]) * (z["rect"][3] - z["rect"][1])):
        a = z["rect"]
        if a[0] <= x <= a[2] and a[1] <= y <= a[3]: return z["id"]
    return None

doors = []
for d in P["doors"]:
    ls = [dict(name=l["name"], hinge=[m(l["hinge"][0]), m(l["hinge"][1])], shut=list(D[l["side"]]), open=list(D[l["swing"]]), w=m(l["w"]), t=m(l["t"]), h=m(l["h"])) for l in pl.door_leaves(d["id"])]
    doors.append(dict(id=d["id"], kind=d["kind"], leads=d["leads"], opening=[m(v) for v in d["opening"]], rest=0 if d["at_rest"] == "shut" else 1, rooms=beside(d["opening"]), leaves=ls))
lifts = [dict(id=l["id"], kind="lift", opening=[m(v) for v in l["opening"]], car=[m(v) for v in l["car"]], rest=0) for l in P["lift_doors"]]

# ---- rooms and open areas
stops = [dict(name=s["name"], frame=s["frame"], room=STOP[s["name"]], look=[m(q["look_at_xy"][0]), m(q["look_at_height_mm"]), m(q["look_at_xy"][1])], hold=q["hold_seconds"]) for s, q in zip(tour["stops"], P["tour"]["stops"])]
enter = {}
for s in stops:
    x, y, yaw, pitch = tour["poses"][min(s["frame"], len(tour["poses"])) - 1]; enter.setdefault(s["room"], [round(x, 3), round(-y, 3), round(math.remainder(yaw, 2 * math.pi), 4)])
allsolid = unary_union([Polygon([(x * 1000, y * 1000) for x, y in s["ring"]]) for s in solids if s["y1"] > .02 and s["y0"] < 2])
def stand(shape, near=None, look=None):
    """A free place to stand in a room (at least 330 mm from everything): near its door, else the roomiest point. Looks at the middle of the room."""
    free = shape.buffer(-330).difference(allsolid.buffer(330))
    if free.is_empty: free = shape.buffer(-240).difference(allsolid.buffer(240))
    if free.is_empty: return None
    parts = [g for g in getattr(free, "geoms", [free]) if g.area > 4e4] or list(getattr(free, "geoms", [free])); big = max(parts, key=lambda g: g.area) if near is None else min(parts, key=near.distance)
    from shapely.ops import nearest_points
    p = nearest_points(big, near)[0] if near is not None else big.representative_point(); c = Point(look) if look else shape.centroid
    if p.distance(c) < 400: c = max((Point(q) for q in shape.exterior.coords), key=p.distance)
    return [m(p.x), m(p.y), round(math.atan2(-(c.y - p.y), c.x - p.x), 4)]

rooms = []
for r in P["rooms"]:
    g = pl.ROOMS[r["id"]]; name, un = nice(r["label_on_drawing"]); at = enter.get(r["id"])
    if not at:
        d = [d for d in doors if r["id"] in d["rooms"]]; q = [((o["opening"][0] + o["opening"][2]) * 500, (o["opening"][1] + o["opening"][3]) * 500) for o in d]
        at = stand(g, Point(q[-1 if r["id"] == "STAIR" else 0]) if q else None)
    lab = g.representative_point() if not g.contains(g.centroid) else g.centroid
    rooms.append(dict(id=r["id"], name=name, unnamed=un, drawn=r["label_on_drawing"], ring=ring(g), ceil=m(pl.ceiling(r["id"])), label=[m(lab.x), m(lab.y)], enter=at, doors=[d["id"] for d in doors if r["id"] in d["rooms"]]))
areas, taken = [], unary_union(list(pl.ROOMS.values()))
for z in sorted(P["open_zones"], key=lambda z: (z["rect"][2] - z["rect"][0]) * (z["rect"][3] - z["rect"][1])):
    a = z["rect"]; g = box(*a); g = pl.box_round(*a) if hasattr(pl, "box_round") else g; ctr = [(a[0] + a[2]) / 2, (a[1] + a[3]) / 2]
    areas.append(dict(id=z["id"], name=AREAS[z["id"]], drawn=z["what"], rect=[m(v) for v in a], ceil=m(pl.ceiling("COLLAB" if z["id"] == "COLLAB" else "OPEN")), label=[m(v) for v in ctr], enter=enter.get(z["id"]) or stand(g.intersection(pl.OPEN) if not g.intersection(pl.OPEN).geom_type.startswith("Multi") else max(g.intersection(pl.OPEN).geoms, key=lambda q: q.area))))

poses = np.array(tour["poses"], np.float64); flat = np.stack([poses[:, 0], -poses[:, 1], poses[:, 2], poses[:, 3]], 1).astype("<f4"); flat.tofile(os.path.join(OUT, "tour.bin"))

# ---- the drawing as a picture: rendered from the PDF, laid on the plan by its walls, cut to the plan (title block and schedule stay out)
import pypdfium2 as pdfium
from PIL import Image, ImageDraw
from scipy.signal import fftconvolve
PT = 29.74183; MARGIN = 350; x1, y1 = [max(q[i] for q in P["footprint_outline"]) for i in (0, 1)]
page = pdfium.PdfDocument(os.path.join(ROOT, "plan/ace_layout.pdf"))[0]
def sheet(mm): return np.asarray(page.render(scale=PT / mm).to_pil().convert("L"), np.float32) / 255
def edges(mm, dx=0, dy=0, pad=0):
    im = Image.new("L", (int(x1 / mm) + 2 * pad, int(y1 / mm) + 2 * pad)); d = ImageDraw.Draw(im)
    for w in P["walls"]: a = w["rect"]; d.rectangle([a[0] / mm + pad, a[1] / mm + pad, a[2] / mm + pad, a[3] / mm + pad], outline=255)
    for a in pl.COLUMNS.values(): d.rectangle([a[0] / mm + pad, a[1] / mm + pad, a[2] / mm + pad, a[3] / mm + pad], outline=255)
    return np.asarray(im, np.float32) / 255
ink = 1 - sheet(20); c = fftconvolve(ink, edges(20)[::-1, ::-1], mode="valid"); oy, ox = np.unravel_index(np.argmax(c), c.shape)
ink5 = 1 - sheet(5); e5 = edges(5); best = max(((float((ink5[oy * 4 + j:oy * 4 + j + e5.shape[0], ox * 4 + i:ox * 4 + i + e5.shape[1]] * e5).sum()), i, j) for i in range(-6, 7) for j in range(-6, 7)))
ox, oy = (ox * 4 + best[1]) * 5, (oy * 4 + best[2]) * 5       # plan origin on the sheet, mm
hit = best[0] / e5.sum()
MM = (y1 + 2 * MARGIN) / 4096; big = page.render(scale=PT / MM).to_pil().convert("RGB")
cut = [int(round((ox - MARGIN) / MM)), int(round((oy - MARGIN) / MM))]; size = (int(round((x1 + 2 * MARGIN) / MM)), 4096); im = Image.new("RGB", size, "white"); im.paste(big, (-cut[0], -cut[1]))
keep = Image.new("L", size); ImageDraw.Draw(keep).polygon([((x + MARGIN) / MM, (y + MARGIN) / MM) for x, y in Polygon(P["footprint_outline"]).buffer(140, join_style=2).exterior.coords], fill=255); im = Image.composite(im, Image.new("RGB", size, "white"), keep)
im.save(os.path.join(OUT, "plan.webp"), quality=82, method=6); im.resize((size[0] // 4, 1024), Image.LANCZOS).save(os.path.join(OUT, "plan_small.webp"), quality=86, method=6)

out = dict(version=1, units="metres; x east, y up, z south; yaw 0 east, counter-clockwise from above", project="ACE INSURANCE", floor="2nd floor office", eye=1.6, speed=1.35, radius=.225, fov=84, note="3D concept. Finishes, lighting, ceiling heights and windows are proposals.",
           bounds=[0, 0, m(x1), m(y1)], outline=[[m(a), m(b)] for a, b in P["footprint_outline"]], start=enter["LIFT-LOBBY"], rooms=rooms, areas=areas, solids=solids, doors=doors, lifts=lifts, windows=[dict(id=w["id"], wall=w["wall"], axis=w["axis"], **{"from": m(w["from"]), "to": m(w["to"])}) for w in P["NOT_ON_DRAWING_assumed"]["windows"]],
           tour=dict(file="tour.bin", fps=tour["fps"], frames=len(poses), stops=stops), map=dict(file="plan.webp", small="plan_small.webp", width=size[0], height=size[1], rect=[m(-MARGIN), m(-MARGIN), m(-MARGIN + size[0] * MM), m(-MARGIN + 4096 * MM)]))
json.dump(out, open(os.path.join(OUT, "plan.json"), "w"), separators=(",", ":"))
print(f"PLAN {len(rooms)} rooms, {len(areas)} areas, {len(solids)} solids, {len(doors)} doors, tour {len(poses)} frames; drawing found at {ox:.0f}, {oy:.0f} mm on the sheet, {hit:.0%} of the wall lines on ink; map {size[0]} x {size[1]}, {os.path.getsize(os.path.join(OUT, 'plan.webp')) // 1024} KB")
for r in rooms + areas:
    if not r["enter"]: print("  no place to stand:", r["id"])
