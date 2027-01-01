"""Everything the modules need to know about the drawing. Reads plan/ace_plan.json, changes nothing. All in plan mm."""
import json, os
from shapely.geometry import Polygon, LineString, Point, box as sbox
from shapely.ops import unary_union

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
P = json.load(open(os.path.join(ROOT, "plan", "ace_plan.json")))
A = P["NOT_ON_DRAWING_assumed"]
H = A["ceiling_height_mm"]
WALL_H = A["wall_build_height_mm"]                          # 3000
HEAD = A["door_head_mm"]                                    # glass 2400, double 2400, timber 2100, fire 2100
WINDOWS = A["windows"]
FURN = {f["id"]: f for f in P["furniture"]}
WALLS = {w["id"]: w["rect"] for w in P["walls"]}
WALL_KIND = {w["id"]: w["kind"] for w in P["walls"]}
GLASS = {g["id"]: g["rect"] for g in P["glass_partitions_75"]}
DOORS = {d["id"]: d for d in P["doors"]}
LIFTS = {d["id"]: d for d in P["lift_doors"]}
COLUMNS = {f"COL{i + 1}": c for i, c in enumerate(P["columns_600x600"])}
SHAFTS = {s["id"]: s for s in P["shafts_closed"]}
STAIR = P["stair"]
ZONES = {z["id"]: z["rect"] for z in P["open_zones"]}
CURVE = P["curved_partition"]                               # centre (12019, 4565), radii 375 and 300, quarter ring from north to east
FILLETS = P["reception_corner_fillets"]
OUTLINE = Polygon(P["footprint_outline"])


def _rooms():
    """Room outlines, with the drawn round corners put back in."""
    from kit import arc
    r = {q["id"]: Polygon(q["polygon"]) for q in P["rooms"]}
    r["CABIN-04"] = Polygon([(9329, 4265), (12019, 4265), *arc(12019, 4565, 300, 270, 360, 12)[1:], (12320, 7163), (9329, 7163)])
    rec = r["RECEPTION"]
    for f in FILLETS:
        (cx, cy), q = f["corner"], f["radius"]; sx = 1 if cx == 7898 else -1
        rec = rec.difference(sbox(*sorted((cx, cx + sx * q)), cy - q, max(cx, cx + sx * q), cy) if False else sbox(min(cx, cx + sx * q), cy - q, max(cx, cx + sx * q), cy).difference(Point(cx + sx * q, cy - q).buffer(q, 48)))
    r["RECEPTION"] = rec
    return r


ROOMS = _rooms()                                            # id -> shapely polygon
ROOM_LABEL = {q["id"]: q["label_on_drawing"] for q in P["rooms"]}
SOLID = unary_union([sbox(*w) for w in WALLS.values()] + [sbox(*c) for c in COLUMNS.values()] + [sbox(*s["outer"]) for s in SHAFTS.values() if "outer" in s] + [sbox(*s["inner"]) for s in SHAFTS.values() if "inner" in s])
CURVED = Polygon([(12019, 4190), *__import__("kit").arc(12019, 4565, 375, 270, 360, 16)[1:], *__import__("kit").arc(12019, 4565, 300, 360, 270, 16)])
OPEN = OUTLINE.difference(unary_union([SOLID.buffer(.5), CURVED, *[sbox(*g).buffer(.5) for g in GLASS.values()], *[sbox(*d["opening"]).buffer(.5) for d in DOORS.values()], *[p.buffer(1) for p in P and _rooms().values()]])).buffer(-20, join_style=2).buffer(20, join_style=2)
OPEN = max(OPEN.geoms, key=lambda g: g.area) if hasattr(OPEN, "geoms") else OPEN    # the one big open floor: passages, aisles, desk zones, collab, waiting
COLLAB_RUG = [13898, 10950, 16257, 15679]                   # corners r300
WAIT_RUG = [9508, 17378, 12395, 18448]                      # south-east corner r300


def materials():
    """All materials: model/materials.json and every model/materials_*.json merged."""
    import glob; m = {}
    for f in sorted(glob.glob(os.path.join(ROOT, "model", "materials*.json"))): m.update(json.load(open(f)))
    return {k: v for k, v in m.items() if not k.startswith("_")}


def furn_rect(f):
    """Drawn footprint of a piece (dict or id) as [x0, y0, x1, y1], or None for seats given by their centre."""
    f = FURN[f] if isinstance(f, str) else f
    if "rect" in f: return f["rect"]
    if "desk" in f: return f["desk"]
    if "diameter" in f: x, y = f["center"]; r = f["diameter"] / 2; return [x - r, y - r, x + r, y + r]


def ceiling(room):
    """Finished ceiling height of a room id or of 'COLLAB' or 'OPEN'."""
    if room in ("FEMALE-TOILET", "MALE-TOILET", "SERVER", "STORE", "BATTERY-UPS", "SERVICE-NW", "SERVICE-SW"): return H["toilets_server_store"]
    return H.get(room, H["default"])


def room_at(x, y):
    """Room id at a plan point, 'COLLAB' over the collab rug, 'OPEN' elsewhere on the floor, None in walls."""
    q = Point(x, y)
    for k, r in ROOMS.items():
        if r.contains(q): return k
    if COLLAB_RUG[0] < x < COLLAB_RUG[2] and COLLAB_RUG[1] < y < COLLAB_RUG[3]: return "COLLAB"
    return "OPEN" if OPEN.contains(q) else None


def tour_line():
    """The camera route as one line. Nothing below 2 m may come closer than 260 mm to it."""
    return LineString(P["tour"]["path_xy"])


JOINTS = {"COL-CORNER": [15518, 14444, 15622, 14644],        # build_shell.py: closes the joint between the two sofa backs
          "BOOTH-FIN-E": [17004, 9187, 17035, 9872]}          # the fourth drawn fin panel, between booth 3 and the storage
CHAIR_BODY = 330                                            # half size of a seat for clearances

# ------------------------------------------------------------------ agreed between the modules (finishes are proposals, not drawn)
WALL_FINISH = {"FEMALE-TOILET": "tile_wall", "MALE-TOILET": "tile_wall", **{k: "paint_plain" for k in ("SERVER", "BATTERY-UPS", "STORE", "SERVICE-NW", "SERVICE-SW", "STAIR")}}   # every other room: plaster; outside: paint_plain

# Wall surfaces an area module covers completely: (owner, p0, p1, z0, z1). The room lies on the right when walking from p0 to p1, as in kit.wall().
CLAD = [
    ("reception", (11792, 12756), (11792, 15022), 0, 3000),   # brand wall
    ("reception", (9394, 12756), (11792, 12756), 0, 3000),    # alcove, north side
    ("reception", (11792, 16021), (9394, 16021), 0, 3000),    # alcove, south side
    ("conference", (17331, 9947), (20633, 9947), 0, 2850),    # the one teal wall
    ("conference", (20633, 17263), (17852, 17263), 0, 2850),  # behind the TV niche, never seen
    ("cabins", (3137, 7163), (114, 7163), 0, 2700), ("cabins", (6196, 7163), (3212, 7163), 0, 2700), ("cabins", (9254, 7163), (6271, 7163), 0, 2700), ("cabins", (12320, 7163), (9329, 7163), 0, 2700),
    ("cabins", (15225, 20636), (15225, 24144), 0, 2700), ("cabins", (15300, 24144), (15300, 20636), 0, 2700),
    ("meeting", (8719, 22428), (8719, 20026), 0, 2700), ("meeting", (8719, 25144), (8719, 22503), 0, 2700),
    ("cafe", (4493, 25144), (4493, 22831), 0, 1500),          # splashback behind the pantry counter
]

JAMB = dict(glass=50, double=50, timber=35, fire=35)          # width of the frame posts inside the drawn opening
LEAF = dict(glass=40, double=40, timber=44, fire=50)          # thickness of a leaf
_OUT = {"N": (0, -1), "S": (0, 1), "E": (1, 0), "W": (-1, 0)}


def door_leaves(id):
    """The leaves of a door D1..D20: [dict(name, hinge=(x, y), side, swing, w, t, h, rest)].
    hinge = turning axis on the plan; it lies in the frame face on the side the door swings to, and the leaf face lies in the same plane.
    side = direction of the leaf from the hinge when shut; swing = direction it opens to; w, t, h = leaf size; rest = 1 open at rest, 0 shut."""
    d = DOORS[id]; x0, y0, x1, y1 = d["opening"]; k = d["kind"]; j = JAMB[k]; along_x = x1 - x0 > y1 - y0; n = d["leaves"]; full = (x1 - x0 if along_x else y1 - y0) - 2 * j; w = full - 8 if n == 1 else full / 2 - 6; out = []
    for s in d["hinge_side"].split("+"):
        a = {"W": x0 + j + 4, "E": x1 - j - 4, "N": y0 + j + 4, "S": y1 - j - 4}[s]; f = {"N": y0, "S": y1, "W": x0, "E": x1}[d["swings_into"]]
        out.append(dict(name=f"{id}_LEAF_{s}", hinge=(a, f) if along_x else (f, a), side={"W": "E", "E": "W", "N": "S", "S": "N"}[s], swing=d["swings_into"], w=w, t=LEAF[k], h=HEAD[k] - (50 if k in ("glass", "double") else 35) - 4, rest=0 if d["at_rest"] == "shut" else 1))
    return out


def leaf_rect(l, open=None):
    """Footprint of a leaf from door_leaves(), shut (0) or fully open (1)."""
    (x, y), a, b = l["hinge"], _OUT[l["side"]], _OUT[l["swing"]]; o = l["rest"] if open is None else open
    p, q = ((b, a) if o else (a, (-b[0], -b[1])))                # open: the leaf points along swing and its thickness lies towards side
    c = [(x, y), (x + p[0] * l["w"] + q[0] * l["t"], y + p[1] * l["w"] + q[1] * l["t"])]
    return [min(c[0][0], c[1][0]), min(c[0][1], c[1][1]), max(c[0][0], c[1][0]), max(c[0][1], c[1][1])]
