"""Every floor of the office: limestone, carpet tiles, woven carpets, terrazzo, stone tiles, screed, the two rugs,
bronze strips and thresholds, door stops and the stair. Proposed finishes; the borders between them are the drawn ones."""
import math
import numpy as np
from shapely.geometry import Polygon, LineString, Point, box as sbox
from shapely.ops import unary_union
from shapely.prepared import prep
import kit
from kit import *
import plan as pl

# ---------------------------------------------------------------- borders of the floor finishes
# The dashed grey lines of plan/ace_layout.pdf. Straight parts lie on edges that ace_plan.json knows, the radii do not stand there.
R_NE = 800                                                   # corner of the border between the north passage and the north-east desks
R_SE = 300                                                   # the two west corners of the south-east desks (and of the rugs)
Z = pl.ZONES
X_MAIN = Z["PASSAGE-MAIN"][2]                                # 13894, east edge of the main passage
Y_NW = Z["WS-NW"][3]                                         # 2998
MID_E, MID_S = Z["WS-MID"][2], Z["WS-MID"][3]
BOOTH_S = Z["BOOTHS"][3]
SE_N, SE_S = Z["WS-SE"][1], Z["WS-SE"][3]
FAR = 40                                                     # borders run a little into the walls
STONE_O = (Z["PASSAGE-MAIN"][0] + 150, Y_NW - 4)             # 12545, 2994: joint grid of the passages (CONTRACT)
ENTRY_O = (7898, 11656)                                      # joint grid of lift lobby and reception (CONTRACT)
CAF = pl.ROOMS["CAFETERIA"]
CX0, CY0, CX1, CY1 = CAF.bounds

B_NW = [(-FAR, Y_NW), (pl.SHAFTS["SHAFT-1"]["outer"][0] + 2, Y_NW)]
B_NE = [(pl.SHAFTS["SHAFT-1"]["outer"][2] - 2, Y_NW), *arc(X_MAIN - R_NE, Y_NW + R_NE, R_NE, 270, 360, 24), (X_MAIN, BOOTH_S), (18000, BOOTH_S)]
B_MID = [(MID_E, Z["WS-MID"][1] - FAR), (MID_E, MID_S + 2)]
B_SE = [(18000, SE_N), *arc(X_MAIN + R_SE, SE_N + R_SE, R_SE, 270, 180, 12), *arc(X_MAIN + R_SE, SE_S - R_SE, R_SE, 180, 90, 12), (18000, SE_S)]
ZONE_NW = sbox(-FAR, -FAR, 11000, Y_NW)
ZONE_NE = Polygon([(11400, -FAR), (18000, -FAR), *reversed(B_NE), (11400, Y_NW)])
ZONE_MID = sbox(9400, Z["WS-MID"][1] - FAR, MID_E, MID_S + 2)
ZONE_SE = Polygon(B_SE)

COLLAB = rrect(*pl.COLLAB_RUG, r=300, seg=14)
WAIT = rrect(pl.WAIT_RUG[0] + 3, pl.WAIT_RUG[1] + 3, *pl.WAIT_RUG[2:], r=[0, 0, 300, 0], seg=14)

CARPET_GREYS = [1.0, .86]                                    # the two close greys
WOVEN = dict(CABIN=(.43, .455, .50), HEAD=(.37, .385, .415), MEET=(.44, .485, .545), CONF=(.50, .505, .52))   # rug weave, dyed for the closed rooms


# ---------------------------------------------------------------- helpers
def up(m):
    """Turn a mesh so that it looks up."""
    n, a = kit._flat(m.P); return m if (n[:, 2] * a).sum() >= 0 else m.flip()


def tiled(shape, tile, origin, key, z=0., stone=False, turn=False, tint=0., tints=None, gap=0.):
    """Tiles or slabs that meet corner to corner: neighbours share their points, so no hairline can open between them.
    stone=True: the map holds nine slabs with their joints; every slab takes one of the nine, turned by a quarter at random.
    otherwise every tile takes its own cut of the texture. gap: open joint in mm."""
    (w, d), (ox, oy) = tile, origin; out = []
    for p in polys(shape):
        x0, y0, x1, y1 = p.bounds; inside = prep(p); Q, U, C = [], [], []
        for i in range(math.floor((x0 - ox) / w + 1e-6), math.ceil((x1 - ox) / w - 1e-6)):
            for j in range(math.floor((y0 - oy) / d + 1e-6), math.ceil((y1 - oy) / d - 1e-6)):
                a, b = ox + i * w, oy + j * d; c = sbox(a + gap / 2, b + gap / 2, a + w - gap / 2, b + d - gap / 2)
                if inside.contains(c): f = [np.array([[c.bounds[0], c.bounds[1]], [c.bounds[2], c.bounds[1]], [c.bounds[2], c.bounds[3]], [c.bounds[0], c.bounds[3]]])[None]]
                elif not inside.intersects(c): continue
                else:
                    f = []
                    for g in polys(p.intersection(c).buffer(0)):
                        v, t = kit._earcut_poly([kit._clean(r) for r in kit._rings(g)])
                        if len(t): f.append(v[t][:, [0, 1, 2, 2]])
                    if not f: continue
                f = np.concatenate(f); g = rng(key, i, j); m = np.array([a + w / 2, b + d / 2]); q = f - m
                k = int(g.integers(4)) if stone else int(turn and (i + j) % 2)
                for _ in range(k): q = np.stack([-q[..., 1], q[..., 0]], -1)
                q = (q + m + 1200 * g.integers(0, 3, 2)) * .001 if stone else q * .001 + g.random(2) * 7
                e = 1 + tint * (g.random() * 2 - 1)
                if tints: e *= tints[int(g.integers(len(tints)))]
                Q.append(f); U.append(q); C.append(np.full(len(f), e))
        if not Q: continue
        Q, U, C = np.concatenate(Q), np.concatenate(U), np.concatenate(C); e1, e2 = Q[:, 1] - Q[:, 0], Q[:, 2] - Q[:, 0]; keep = np.abs(e1[:, 0] * e2[:, 1] - e1[:, 1] * e2[:, 0]) > .02; Q, U, C = Q[keep], U[keep], C[keep]
        P = B(np.concatenate([Q, np.full((*Q.shape[:2], 1), z)], 2)); ref = np.tile([0, 0, 1.], (len(P), 1)); o = kit._out(P, ref); LM = (Q - (x0, y0)) * .001
        out.append(Mesh(kit._take(P, o), np.repeat(ref[:, None], 4, 1), kit._take(U, o), kit._take(LM, o), np.zeros(len(P), int), C[:, None] * np.ones(3)))
    return join(out)


def strip(path, w=3., z=.5):
    """A flat metal strip let into the floor along a line."""
    return up(sweep(path, [(-w / 2, z), (w / 2, z)], smooth=0))


def cut(path, w=3.):
    """The place a strip takes away from the floor."""
    return LineString(path).buffer(w / 2, cap_style=2, join_style=2, mitre_limit=8)


def inside(path, region):
    """The pieces of a line that lie on a floor region."""
    q = LineString(path).intersection(region); return [list(g.coords) for g in (q.geoms if hasattr(q, "geoms") else [q]) if g.geom_type == "LineString" and g.length > 5]


def tidy(p):
    return p.buffer(.4, join_style=2, mitre_limit=3).buffer(-.4, join_style=2, mitre_limit=3).simplify(.3)


# ---------------------------------------------------------------- who owns which floor
def door_axis(d):
    x0, y0, x1, y1 = d["opening"]; ax = x1 - x0 > y1 - y0; m = (y0 + y1) / 2 if ax else (x0 + x1) / 2
    return ax, m


def half(d, side, axis=None):
    """The part of a door opening from the room side (0 = north or west, 1 = south or east) up to the door axis."""
    x0, y0, x1, y1 = d["opening"]; ax, m = door_axis(d); m = m if axis is None else axis
    if ax: return sbox(x0 - 2, y0 - 2, x1 + 2, m) if side == 0 else sbox(x0 - 2, m, x1 + 2, y1 + 2)
    return sbox(x0 - 2, y0 - 2, m, y1 + 2) if side == 0 else sbox(m, y0 - 2, x1 + 2, y1 + 2)


def beside(d):
    """Room on the north or west side and on the south or east side of a door."""
    x0, y0, x1, y1 = d["opening"]; cx, cy = (x0 + x1) / 2, (y0 + y1) / 2; return (pl.room_at(cx, y0 - 60), pl.room_at(cx, y1 + 60)) if x1 - x0 > y1 - y0 else (pl.room_at(x0 - 60, cy), pl.room_at(x1 + 60, cy))


def regions():
    """Room id (and OPEN) -> floor with its half of every door opening, 3 mm under the walls."""
    r = {k: p.difference(pl.SOLID).difference(pl.CURVED) for k, p in pl.ROOMS.items()}; r["OPEN"] = pl.OPEN; out = {}
    for k, p in r.items():
        q = p.buffer(3.5 if k == "OPEN" else 3, join_style=2, mitre_limit=2); g = [q]
        for id, d in pl.DOORS.items():
            for s, room in enumerate(beside(d)):
                if room == k or (room == "COLLAB" and k == "OPEN"): g.append(half(d, s, pl.DOORS["D20"]["opening"][2] if id == "D20" else None))
        out[k] = unary_union(g)
    out["OPEN"] = out["OPEN"].difference(CAF); out["CAFETERIA"] = out["CAFETERIA"].difference(out["OPEN"])
    out["RECEPTION"] = out["RECEPTION"].difference(sbox(7700, 11600, pl.DOORS["D20"]["opening"][2], 14100))
    return {k: tidy(p) for k, p in out.items()}


# ---------------------------------------------------------------- pieces
def rug(name, outline, mat, edge, holes=None):
    """10 mm thick, rolled edge, a 34 mm sewn border with its seam, then the field."""
    p = Part(name, coll="SHELL"); s = 34
    prof = [(0, 0), (.2, 4.6), (1.3, 7.4), (3.4, 9.2), (6.5, 9.9), (s - 3, 9.9), (s - 1.2, 8.6), (s, 8.2), (s + 1.2, 8.6), (s + 3, 10)]
    p.add(mat, up(sweep(outline, prof, closed=True, smooth=60)).tint(edge), light="vx")
    at = lambda d: Polygon(outline).buffer(-d, join_style=2); line = list(at(190).exterior.coords)[:-1]; line = line if Polygon(outline).exterior.is_ccw == at(190).exterior.is_ccw else line[::-1]          # one carved line that follows the edge
    p.add(mat, up(sweep(line, [(-6, 10), (-4, 7.2), (0, 6.2), (4, 7.2), (6, 10)], closed=True, smooth=60)).tint(.9), light="vx")
    p.add(mat, flat(at(s + 3).difference(at(184)), 10), flat(at(196), 10), light="lm"); return p


def rug_hole(outline): return Polygon(outline).buffer(-2, join_style=2)


def threshold(d, w=46, h=3):
    """Flat bronze plate under a timber door, edges filed down to the floor."""
    x0, y0, x1, y1 = d["opening"]; ax, m = door_axis(d); a, b = ((x0, m), (x1, m)) if ax else ((m, y0), (m, y1))
    return up(sweep([a, b], [(-w / 2, 0), (-w / 2 + 4, h), (w / 2 - 4, h), (w / 2, 0)], smooth=0)), LineString([a, b]).buffer(w / 2 - .5, cap_style=2)


def door_stop(id, i, l):
    """Half dome with a rubber buffer beside the open leaf; where no wall is near, a flat floor catch that nobody trips over."""
    r = pl.leaf_rect(l, 1); (hx, hy), sw = l["hinge"], l["swing"]; sx, sy = {"N": (0, -1), "S": (0, 1), "E": (1, 0), "W": (-1, 0)}[sw]; bx, by = {"N": (0, 1), "S": (0, -1), "E": (-1, 0), "W": (1, 0)}[l["side"]]      # b: away from the opening, towards the wall behind the leaf
    along = l["w"] - 95; ax, ay = hx + sx * along, hy + sy * along; p = Part(f"FLOOR_STOP_{id}_{i}", coll="SHELL")
    q = LineString([(ax + bx * 2, ay + by * 2), (ax + bx * 400, ay + by * 400)]).intersection(pl.SOLID); gap = 999 if q.is_empty else Point(ax, ay).distance(q)
    clad = any(LineString([a, b]).distance(Point(ax + bx * gap, ay + by * gap)) < 5 for _, a, b, *_ in pl.CLAD) if gap < 999 else False
    if 34 < gap < 60 and not clad:
        k = min(20, gap / 2 - 4); cx, cy = ax + bx * (gap - k - 6), ay + by * (gap - k - 6)
        p.add("bronze_brushed", lathe(cx, cy, [(k, 0), (k, 3), (k * .985, 7), (k * .9, 13), (k * .72, 19), (k * .45, 23.2), (k * .2, 24.8), (.0, 25)], 28), light="vx")
        p.add("rubber", tube(circle_path(cx, cy, k + .4, 9, 28), 1.8, 6, closed=True), light="vx")
    else:
        cx, cy = ax + bx * 20, ay + by * 20; p.add("bronze_brushed", lathe(cx, cy, [(17, 0), (17, 9), (15.5, 11), (11, 11.6), (10.2, 11), (0, 11)], 28), light="vx")
    return p


def circle_path(cx, cy, r, z, seg): return [(x, y, z) for x, y in circle(cx, cy, r, seg)]


# ---------------------------------------------------------------- stair
RISE = 150


def stair():
    s = pl.STAIR; xs = s["treads_x"]; out = []; room = pl.ROOMS["STAIR"].bounds
    dn, dv, uf = s["flight_down"], s["divider"], s["flight_up"]; x0, x1 = xs[0], xs[-1]; n = len(xs)
    p = Part("FLOOR_STAIR", coll="SHELL"); nose = Part("FLOOR_STAIR_NOSING", coll="SHELL")
    for flight, sgn in ((uf, 1), (dn, -1)):
        y0, y1 = flight[1], flight[3]; y0 -= 3 if y0 == room[1] else 0; y1 += 3 if y1 == room[3] else 0
        for k in range(n):                                                # riser k stands at xs[-1 - k]; behind it (west) the next tread
            x = xs[n - 1 - k]; za, zb = (k * RISE, (k + 1) * RISE) if sgn > 0 else (-(k + 1) * RISE, -k * RISE)
            face = wall((x, y1), (x, y0), za, zb) if sgn > 0 else wall((x, y0), (x, y1), za, zb)     # up: seen from the east; down: seen from the west
            p.add("screed", face)
            z = (k + 1) * RISE * sgn; xw = xs[n - 2 - k] if k < n - 1 else room[0] - 3
            if k < n - 1: p.add("screed", flat([xw, y0, x, y1], z)); nose.add("bronze", box(x - 42 if sgn > 0 else xw + 2, y0 + 40, z + .5, x - 2 if sgn > 0 else xw + 42, y1 - 40, z + 3, bevel=1, skip="B"), light="vx")
    top = n * RISE; ry0, ry1 = room[1] - 3, room[3] + 3
    p.add("screed", flat([room[0] - 3, ry0, x0, ry1], top), flat([room[0] - 3, ry0, x0, ry1], -top))
    p.add("paint_plain", wall((x0, dn[1]), (x0, dv[3]), top - 180, top), flat([room[0] - 3, ry0, x0, dv[3]], top - 180, up=False))              # front and underside of the upper half landing
    p.add("paint_plain", wall((room[0], ry0), (room[0], ry1), -top, 0).flip(), wall((room[0], room[1]), (x1, room[1]), -top, 0), wall((x0, dv[1]), (room[0], dv[1]), -top, 0))
    # drawn divider between the flights: a low wall that follows the up flight, with a plain rail
    hx = [x0, x1]; prof = [(x1, -top), (x1, 900), (x0, top + 900), (x0, -top)]
    for yy, look in ((dv[1], -1), (dv[3], 1)):
        q = np.array([[[x1, yy, -top if look < 0 else 0], [x0, yy, -top if look < 0 else 0], [x0, yy, top + 900], [x1, yy, 900]]], float); m = Mesh(B(q)); m.UV = q[..., [0, 2]] * .001; m.LM = m.UV - m.UV.min((0, 1)); m.CH[:] = 0; nn = kit._flat(m.P)[0][0]
        if nn[1] * -look < 0: m.flip()
        m.N = np.repeat(kit._flat(m.P)[0][:, None], 4, 1); p.add("paint_plain", m)
    q = np.array([[[x1, dv[1], 900], [x1, dv[3], 900], [x0, dv[3], top + 900], [x0, dv[1], top + 900]]], float); m = Mesh(B(q)); m.UV = q[..., [0, 1]] * .001; m.LM = m.UV - m.UV.min((0, 1)); m.CH[:] = 0; p.add("paint_plain", up(m))
    p.add("paint_plain", wall((x1, dv[3]), (x1, dv[1]), 0, 900))
    rail = Part("FLOOR_STAIR_RAIL", coll="SHELL"); yy = uf[3] - 62; rail.add("metal_dark", tube(bend([(x1 + 300, yy, 900), (x1, yy, 900), (x0, yy, top + 900), (x0 - 300, yy, top + 900)], 60), 20, 12), light="vx")
    for k in range(4):
        t = (k + .5) / 4; x = x1 + (x0 - x1) * t; z = 900 + top * t; rail.add("metal_dark", tube(bend([(x, uf[3] - 1, z - 70), (x, yy, z - 70), (x, yy, z - 18)], 25), 6, 8), light="vx")
    return [p, nose, rail]


# ---------------------------------------------------------------- everything together
def build():
    out = []; R = regions(); taken = []; metal = Part("FLOOR_STRIPS", coll="SHELL"); plates = Part("FLOOR_THRESHOLDS", coll="SHELL")
    # strips on the open floor
    for path in (B_NW, B_NE, B_MID, B_SE):
        for q in inside(path, R["OPEN"].buffer(1)): metal.add("bronze", strip(q), light="vx")
        taken.append(cut(path))
    edge = [(CX0, CY0 + 6000), (CX0, CY0), (CX0 + 6000, CY0)]             # where terrazzo meets the stone of the passage
    for q in inside(edge, R["OPEN"].buffer(3)): metal.add("bronze", strip(q), light="vx"); taken.append(cut(q))
    # door axes
    for id, d in pl.DOORS.items():
        if id == "D20": continue                                              # the same stone runs through; the pieces meet on a joint
        x0, y0, x1, y1 = d["opening"]; ax, m = door_axis(d)
        if d["kind"] in ("timber", "fire"): a, c = threshold(d); plates.add("bronze_brushed", a, light="vx"); taken.append(c)
        else: q = [(x0, m), (x1, m)] if ax else [(m, y0), (m, y1)]; metal.add("bronze", strip(q), light="vx"); taken.append(cut([(q[0][0] - (5 if ax else 0), q[0][1] - (0 if ax else 5)), (q[1][0] + (5 if ax else 0), q[1][1] + (0 if ax else 5))]))
    taken = unary_union(taken); free = lambda p: tidy(p.difference(taken))
    rugs = unary_union([rug_hole(COLLAB), rug_hole(WAIT)])
    # stone of the open floor, cut on joint lines
    carpets = unary_union([ZONE_NW, ZONE_NE, ZONE_MID, ZONE_SE]); stone = R["OPEN"].difference(carpets).difference(rugs).difference(taken)
    gx = lambda k: STONE_O[0] + 1200 * k; gy = lambda k: STONE_O[1] + 1200 * k; W, E, N, S = -500, 18500, -500, 26000
    cuts = {"NORTH_W": (W, gy(0) - 900, gx(-5), gy(1)), "NORTH_E": (gx(-5), gy(0) - 900, gx(0), gy(1)), "MAIN_N": (gx(0), gy(0) - 900, E, gy(5)), "MAIN_N2": (W, gy(1), gx(0), gy(5)),
            "MAIN_M": (W, gy(5), E, gy(11)), "MAIN_S": (gx(-3), gy(11), E, S), "SOUTH_W": (W, gy(11), gx(-3), S)}
    for k, c in cuts.items():
        q = tidy(stone.intersection(sbox(*c)))
        if q.area > 100: out.append(Part("FLOOR_STONE_" + k, coll="SHELL").add("limestone", tiled(q, (1200, 1200), STONE_O, "stone", stone=True, tint=.012), light="lm"))
    # carpet tiles at the desks
    for k, z, o in (("NW", ZONE_NW, Z["WS-NW"][:2]), ("NE", ZONE_NE, (X_MAIN, Y_NW)), ("MID", ZONE_MID, Z["WS-MID"][:2]), ("SE", ZONE_SE, (X_MAIN, SE_N))):
        q = R["OPEN"].intersection(z).difference(taken); out.append(Part("FLOOR_CARPET_" + k, coll="SHELL").add("carpet", tiled(tidy(q), (500, 500), o, "carpet" + k, turn=True, tint=.03, tints=CARPET_GREYS), light="lm"))
    # rugs
    out += [rug("FLOOR_RUG_COLLAB", COLLAB, "rug_collab", .80), rug("FLOOR_RUG_WAIT", WAIT, "rug_wait", .74)]
    # rooms
    entry = lambda k: tiled(free(R[k]), (1200, 1200), ENTRY_O, "entry", stone=True, tint=.012)
    out.append(Part("FLOOR_LIFT-LOBBY", coll="SHELL").add("limestone_entry", entry("LIFT-LOBBY"), light="lm")); out.append(Part("FLOOR_RECEPTION", coll="SHELL").add("limestone_entry", entry("RECEPTION"), light="lm"))
    out.append(Part("FLOOR_WEST-COMMON", coll="SHELL").add("limestone", tiled(free(R["WEST-COMMON"]), (1200, 1200), STONE_O, "west", stone=True, tint=.012), light="lm"))
    for k, dye, grain in (("CABIN-01", "CABIN", "x"), ("CABIN-02", "CABIN", "x"), ("CABIN-03", "CABIN", "x"), ("CABIN-04", "CABIN", "x"), ("HEAD-CABIN-01", "HEAD", "x"), ("HEAD-CABIN-02", "HEAD", "x"), ("MEETING-01", "MEET", "y"), ("MEETING-02", "MEET", "y"), ("CONFERENCE", "CONF", "y")):
        out.append(Part("FLOOR_" + k, coll="SHELL").add("rug_collab", flat(free(R[k]), 0, grain=grain).shift_uv(k).tint(WOVEN[dye]), light="lm"))
    # terrazzo slabs 1200 x 600 (size of the proposed product), a thin bronze strip round every pair of slabs, a plain joint between the two
    c = free(R["CAFETERIA"]); o = (CX0, CY0); out.append(Part("FLOOR_CAFETERIA", coll="SHELL").add("terrazzo", tiled(c, (1200, 600), o, "terrazzo", tint=.015, gap=2), light="lm"))
    j = []; x0, y0, x1, y1 = c.bounds; plain = [[(x0 - 10, o[1] + 600 + 1200 * i), (x1 + 10, o[1] + 600 + 1200 * i)] for i in range(12) if y0 < o[1] + 600 + 1200 * i < y1]
    for i in range(1, 12):
        if x0 < o[0] + 1200 * i < x1: j.append([(o[0] + 1200 * i, y0 - 10), (o[0] + 1200 * i, y1 + 10)])
        if y0 < o[1] + 1200 * i < y1: j.append([(x0 - 10, o[1] + 1200 * i), (x1 + 10, o[1] + 1200 * i)])
    out += [joints("FLOOR_CAFETERIA_JOINTS", j, c, "bronze_brushed", 2, .15), joints("FLOOR_CAFETERIA_JOINTS_2", plain, c, "terrazzo", 2, -.4, tint=.55)]
    # toilets: stone tiles 600 x 1200 with a real joint
    for k in ("FEMALE-TOILET", "MALE-TOILET"):
        c = free(R[k]); b = pl.ROOMS[k].bounds; o = ((b[0] + b[2]) / 2, b[1]); out.append(Part("FLOOR_" + k, coll="SHELL").add("tile_stone", tiled(c, (600, 1200), o, k, tint=.03, gap=2), light="lm")); j = []; x0, y0, x1, y1 = c.bounds
        for i in range(-6, 7):
            if x0 < o[0] + 600 * i < x1: j.append([(o[0] + 600 * i, y0 - 10), (o[0] + 600 * i, y1 + 10)])
            if y0 < o[1] + 1200 * i < y1: j.append([(x0 - 10, o[1] + 1200 * i), (x1 + 10, o[1] + 1200 * i)])
        out.append(joints("FLOOR_" + k + "_JOINTS", j, c, "tile_stone", 2, -.4, tint=.42))
    # plain rooms
    for k in ("SERVER", "BATTERY-UPS", "STORE", "SERVICE-NW", "SERVICE-SW"): out.append(Part("FLOOR_" + k, coll="SHELL").add("screed", flat(free(R[k]), 0).shift_uv(k), light="lm"))
    out.append(Part("FLOOR_STAIR_LANDING", coll="SHELL").add("screed", flat(free(R["STAIR"].intersection(unary_union([sbox(pl.STAIR["treads_x"][-1], 0, 12000, 30000)]))), 0), light="lm"))
    out += [metal, plates] + stair()
    for id, d in pl.DOORS.items():
        if d["at_rest"] != "shut": out += [door_stop(id, i, l) for i, l in enumerate(pl.door_leaves(id))]
    return out


def joints(name, lines, region, mat, w, z, tint=1.):
    """Strips along the joint lines of a tiled floor, each crossing built once."""
    p = Part(name, coll="SHELL"); vert = [q for q in lines if q[0][0] == q[1][0]]; hor = [q for q in lines if q[0][0] != q[1][0]]; xs = sorted(q[0][0] for q in vert); inner = region.buffer(-.5, join_style=2)
    for q in vert:
        for r in inside(q, inner): p.add(mat, strip(r, w, z).tint(tint), light="vx")
    for q in hor:
        (a, y), (b, _) = q; e = [a] + [v for x in xs for v in (x - w / 2, x + w / 2)] + [b]
        for u, v in zip(e[::2], e[1::2]):
            for r in inside([(u, y), (v, y)], inner): p.add(mat, strip(r, w, z).tint(tint), light="vx")
    return p
