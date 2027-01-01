"""The cafeteria: a pantry wall in smoked oak and stone, a solid oak table under three small domes, a wall counter, a high table at the window.
Every drawn place comes from the drawing (pl.FURN, pl.CLAD). The chairs and stools are the maker's files and are not built here.

    counter()   drawn pantry counter: thin stone top, oak fronts with a grip channel. Drawers, dishwasher, sink door and waste open, each with its inside
    sink()      drawn double sink under the stone, black tap
    machine()   plain bean-to-cup machine and a rack with cups, on the drawn place at the north end
    splash()    stone slabs on the wall (pl.CLAD), sockets, one long shelf with a line of light under it
    fridge()    drawn refrigerator, built in behind oak fronts, lit inside
    bar()       drawn wall counter with a veneered back panel, clock
    table()     drawn centre table: staves of solid oak on two crossing trestles
    high()      drawn high table on slim steel frames with a foot rail
    pendants()  three domes on the axis of the table
    panels()    smoked oak veneer on the east wall, its cross joint runs on from the head of the window
    art()       one quiet picture on these panels"""
import math
import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import LineString, Point, Polygon, box as sbox
from shapely.ops import unary_union
from kit import *
from kit import _flat, _inset, _rings
import plan as pl
from gltf import put

P = pl.furn_rect("PANTRY-COUNTER"); S = pl.furn_rect("PANTRY-SINK"); F = pl.furn_rect("FRIDGE")
N = pl.furn_rect("CAFE-COUNTER-N"); T = pl.furn_rect("CAFE-TABLE"); H = pl.furn_rect("CAFE-HIGH")
CH = pl.ceiling("CAFETERIA")                                 # 2700
TOP = 900; XF = P[2] - 13                                    # stone top of the pantry; plane of its fronts
SLAB = 12                                                    # thickness of the stone on the wall
VENEER = 22                                                  # front of the oak panels, measured from the wall
OILED = (.80, .74, .67)                                      # oak_light with a coat of oil: the three tops and the trestles, a shade deeper than the desk tops


# ------------------------------------------------------------------ helpers
def skin(rows, closed=True, smooth=40, turn=False, ref=None, key=None):
    """Surface through rows of points, turned so that it looks away from its own middle (or along ref, plan axes)."""
    m = grid(np.array(rows, float), closed_u=closed, smooth=0, uv_turn=turn, key=key); n, a = _flat(m.P); c = m.P.mean(1)
    r = c - c.mean(0) if ref is None else np.array(ref, float) * [1, -1, 1]
    if ((n * r).sum(1) * a).sum() < 0: m.flip()
    return m.smooth(smooth) if smooth else Mesh(m.P, None, m.UV, m.LM, m.CH, m.T)


def curve(pts, n):
    """n points along a smooth line through the given profile points (radius, height)."""
    p = np.array(pts, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; t = np.linspace(0, s[-1], n)
    return [(float(a), float(b)) for a, b in zip(PchipInterpolator(s, p[:, 0])(t), PchipInterpolator(s, p[:, 1])(t))]


def disc(x, y, r, z, seg=16): return flat(circle(x, y, r, seg), z, uv="local")


def dish(x, y, prof, seg=20, smooth=40, ref=(0, 0, 1)):
    """Turned surface seen from above (or along ref): profile [(radius, height), ...]."""
    t = np.linspace(0, 2 * math.pi, seg, endpoint=False); return skin([[(x + r * math.cos(a), y + r * math.sin(a), z) for a in t] for r, z in prof], True, smooth, ref=ref, key=(x, y))


def spin(ms, deg, x, y): return [m.turn(deg, (x, y)) for m in ms]


def board(ring, z0, z1, under=0, lip=22, stave=0, key=None, tint=.06):
    """Solid timber top: staves glued side by side, soft edge; below the lip the underside runs back by under. Returns [meshes]."""
    r = _rings(poly(ring))[0]; lo, hi = r.min(0), r.max(0); row = lambda d, z: [(*q, z) for q in (_inset(r, d) if d else r)]
    low = [row(under, z0), row(.9, z1 - lip), row(0, z1 - lip + 1.4)] if under else [row(1.2, z0), row(0, z0 + 1.2)]
    rim = skin([*low, row(0, z1 - 2.6), row(.8, z1 - .8), row(2.6, z1)], True, 50, key=(key, "rim")); e = np.abs(_flat(rim.P)[0][:, 0]) > .8; rim.T[e] *= .86       # end grain is darker
    return [rim.tint(OILED), flat(_inset(r, 2.6), z1, tile=(hi[0] - lo[0] + 400, stave or hi[1] - lo[1] + 400), origin=(lo[0] - 90, lo[1]), tile_tint=tint, key=(key, "top")).tint(OILED)]


def inside(x0, y0, z0, x1, y1, z1):
    """The four inner faces of a cupboard that is open to the east."""
    return [wall((x0, y0), (x1, y0), z0, z1, uv="local"), wall((x1, y1), (x0, y1), z0, z1, uv="local"), wall((x0, y1), (x0, y0), z0, z1, uv="local"), flat([x0, y0, x1, y1], z0, uv="local")]


def front(y0, y1, z0, z1, key, x=XF, t=19):
    """Veneered front that looks east, grain upright. Fronts with the same key are cut from one leaf of veneer."""
    return box(x - t, y0, z0, x, y1, z1, bevel=1.5, grain="z", uv="world").shift_uv("front", key).vary(.03, "front", key)


def cup(p, x, y, z, turn=0, saucer=True, drink="bronze", seg=18, spoon=False, k=1.0):
    """White coffee cup, handle to the east before it is turned."""
    s = z + (6.5 if saucer else 0); q = lambda r, h: (r * k, s + h * k)
    inner = [q(40, 60.4), q(38.8, 50)] if drink else [q(40, 60.4), q(38.5, 46), q(31, 20), q(18, 7), q(0, 6)]
    c = [lathe(x, y, [q(20, .8), q(22.5, 3), q(33, 22), q(39.5, 42), q(41.6, 59.5), q(41, 61), *inner], seg, 50)]
    c.append(tube([(x + a * k, y, s + b * k) for a, b in curve([(38.5, 49), (52, 51.5), (61, 43), (57.5, 30.5), (45, 23.5), (32, 21)], 11)], 3.4 * k, seg=6, caps=False))
    if saucer: c += [dish(x, y, [(72, z + 10.5), (70.4, z + 11.6), (54, z + 7.4), (34, z + 5.4), (20, z + 5.4)], 24), dish(x, y, [(42, z + .6), (60, z + 4.4), (72, z + 10.5)], 24, ref=(0, 0, -1))]
    p.add("ceramic", *spin(c, turn, x, y), light="vx")
    if drink: p.add(drink, disc(x, y, 38.9 * k, s + 50 * k, seg))
    if spoon: p.add("steel", teaspoon(x + 6, y + 54, z + 12.4).turn(turn + 8, (x, y)))
    return p


def teaspoon(x, y, z, L=128):
    """Lies along x, bowl to the west; longer ones are larger in all directions."""
    k = L / 128; n = Polygon([(2, -2), (60, -1.8), (L / k - 30, -4), (L / k - 24, -2.6), (L / k - 24, 2.6), (L / k - 30, 4), (60, 1.8), (2, 2)]); e = Polygon([(15 * math.cos(a) * (1 if math.cos(a) < 0 else 1.15) - 8, 10 * math.sin(a)) for a in np.linspace(0, 2 * math.pi, 14, endpoint=False)])
    return prism([(x + (a - 42) * k, y + b * k) for a, b in np.array(unary_union([n, e]).exterior.coords)[:-1]], z, z + 1.8, bevel=.6)


def tumbler(x, y, z, full=0, k=1.0, seg=20):
    """Water glass: every wall is one skin only."""
    q = lambda r, h: (r * k, z + h * k); m = [lathe(x, y, [q(0, .8), q(27, .8), q(30, 2.4), q(31, 6), q(36, 88), q(35.4, 89.2), q(34.6, 88.2)], seg, 50, key=(x, y)), disc(x, y, 30 * k, z + 10 * k, seg)]
    return m + ([disc(x, y, (30.4 + full * .06) * k, z + (11 + full) * k, seg)] if full else [])


def stem(x, y, z, key, to, n, L):
    """A cut branch: thin bent wood, n single leaves in loose pairs, the largest L long. Returns (bark, leaves)."""
    g = rng("stem", key); t = np.linspace(0, 1, 14); dx, dy, dz = to; path = np.c_[x + dx * t ** 1.6 - 9 * np.sin(t * 5), y + dy * t ** 1.5 + 8 * np.sin(t * 6), z + dz * (1.25 * t - .25 * t ** 2.2)]; bark = tube(path, 2.1, seg=5, key=key); leaves = []
    for k in range(n):
        f = .26 + .74 * (k + .35 * g.random()) / n; i = min(int(f * 13), 12); p = path[i] + (path[i + 1] - path[i]) * (f * 13 - i); w = path[i + 1] - path[i]; w /= np.linalg.norm(w); a = math.pi * (k % 2) + .8 * (k // 2) + g.normal(0, .35)
        u = np.cross(w, [0, 1, 0.]); u /= np.linalg.norm(u); v = np.cross(w, u); d = (u * math.cos(a) + v * math.sin(a)) * .82 + w * (.5 + .35 * g.random()); d[2] -= .12; d /= np.linalg.norm(d); l = L * (1.12 - .5 * f) * (.78 + .44 * g.random()); W = l * (.17 + .05 * g.random())
        q = np.cross([0, 0, 1.], d); q /= np.linalg.norm(q) + 1e-9; m = np.cross(d, q); tw = g.normal(0, .5); q, m = q * math.cos(tw) + m * math.sin(tw), m * math.cos(tw) - q * math.sin(tw); rows = []
        for h, e in ((0, .08), (.2, .74), (.52, 1), (.8, .6), (1, .03)): c = p + d * (6 + l * h) - m * (l * .3 * h ** 2); rows.append([c + q * W * e * o + m * (abs(o) * W * e * .3) for o in (-1, 0, 1)])
        leaves.append(skin(rows, False, 70, ref=(0, 0, 1), key=(key, k)).vary(.28, key, k))
    return bark, leaves


def socket(p, x, y, z, side=1, both=True):
    """Flush double socket in bronze on a wall. side 1: looks east, -1: looks west."""
    a, b = (x, x + 3.2 * side) if side > 0 else (x - 3.2, x); p.add("bronze", box(a, y - 74, z - 38, b, y + 74, z + 38, bevel=1.4, skip="W" if side > 0 else "E")); o = x + 3.2 * side
    for d in (-35, 35) if both else (0,):
        e0, e1 = ((o, y + d), (o, y + d - 1)) if side > 0 else ((o, y + d), (o, y + d + 1))
        p.add("plastic_black", upright(circle(0, 0, 25, 24), e0, e1, z, 1.2, bevel=.4))
        for h, v, r in ((0, 10, 3.6), (-9.5, -8, 2.8), (9.5, -8, 2.8)): p.add("gap_dark", upright(circle(h, v, r, 8), e0, e1, z, 1.7, 0, skip="BR"))
    return p


# ------------------------------------------------------------------ the pantry wall
def units():
    """The five fronts from north to south: (name, y0, y1)."""
    y0 = P[1] + 22; w = 388; d = 598; e = (P[3] - 22 - y0 - 2 * w - d - 4 * 4) / 2; out = []
    for n, b in (("A", w), ("B", w), ("DISH", d), ("SINK", e), ("WASTE", e)): out.append((n, y0, y0 + b)); y0 += b + 4
    return out


def counter():
    p = Part("CAFE_PANTRY_COUNTER", id="PANTRY-COUNTER", coll="FURNITURE", note="pantry counter, built to measure"); out = [p]; U = units(); xb = XF - 20; ye = P[3] - 1.5
    holes = unary_union([poly(rrect(S[0] + 4, a + 4, S[2] - 4, b - 4, 21, 4)) for a, b in bowls()])
    p.add("stone_top", prism(sbox(P[0], P[1], P[2], ye).difference(holes), TOP - 20, TOP, bevel=2.5, grain="y", uv="world"))
    p.add("oak_smoked", box(P[0] + 1, P[1], 0, XF, P[1] + 18, TOP - 20, bevel=1.5, skip="BTW", grain="z"), box(XF - 19, P[3] - 18, 0, XF, ye, TOP - 20, bevel=1.5, skip="BTSW", grain="z"))
    p.add("bronze", wall((XF - 62, P[3]), (XF - 62, P[1] + 18), 0, 104, uv="local"))                                                     # plinth, set back
    p.add("bronze", skin([[(xb + 1, y, 818), (xb - 16, y, 818), (xb - 16, y, TOP - 20)] for y in np.linspace(P[1] + 18, P[3] - 18, 10)], False, 0, ref=(1, 0, .2)))       # grip channel
    for (n, a, b), (_, c, _) in zip(U, U[1:]): p.add("oak_smoked", wall((xb, c - 2 + 9), (xb, c - 2 - 9), 104, 818, uv="local"))         # front edges of the partitions
    for n, a, b in U:
        y0, y1 = a + 7, b - 7
        if n == "DISH": p.add("steel", *inside(P[0] + 60, y0, 128, xb, y1, 816), light="vx")
        else: p.add("paint_plain", *inside(P[0] + 40, y0, 122, xb, y1, 816), light="vx")
        p.add("oak_smoked", wall((xb, y1), (xb, y0), 104, 122 if n != "DISH" else 128, uv="local"))
    for n, a, b in U[:2]:
        p.add("oak_smoked", *[box(xb - 18, a + 7, z - 9, xb - .6, b - 7, z + 9, bevel=0, skip="NS", grain="y") for z in (393, 684)]); out += drawers(n, a, b)
    return out + dishwasher(*U[2][1:]) + under_sink(*U[3][1:]) + waste(*U[4][1:])


def drawers(n, a, b):
    """Three drawers, boxes of light oak. The top one holds small things, the lower ones plates, cups, cloths."""
    out = []; x1 = XF - 20; x0 = x1 - 470; y0, y1 = a + 20, b - 20
    for i, (z0, z1, h) in enumerate(((686, 846, 92), (395, 682, 150), (104, 391, 170))):
        p = Part(f"CAFE_DRAWER_{n}{i + 1}", coll="FURNITURE", move=slide(dx=400, name="Drawer")); out.append(p); z = z0 + 22; f = z + 10
        p.add("oak_smoked", front(a, b, z0, z1, n)); p.add("oak_light", prism(sbox(x0, y0, x1, y1).difference(sbox(x0 + 13, y0 + 13, x1 + 1, y1 - 13)), z, z + h, bevel=1, key=(n, i)), flat([x0 + 13, y0 + 13, x1, y1 - 13], f, uv="local"))
        g = rng("drawer", n, i); X0, X1, Y0, Y1 = x0 + 13, x1, y0 + 13, y1 - 13
        if (n, i) == ("A", 0):
            for k in (1, 2): yy = Y0 + (Y1 - Y0) * k / 3; p.add("oak_light", box(X0, yy - 4, f, X1, yy + 4, f + 52, bevel=1, skip="BWE"))
            for k in range(3):
                for j in range(3): p.add("steel", teaspoon(X0 + 150 + 9 * j, Y0 + (Y1 - Y0) * (k + .5) / 3 + (j - 1) * 24, f + .6 + 1.2 * j, L=(205, 205, 140)[k]).turn(float(g.normal(0, 3)), (X0 + 150, Y0 + (Y1 - Y0) * (k + .5) / 3)))
        elif (n, i) == ("B", 0):
            for k in range(8): r, c = divmod(k, 4); xx = X1 - 62 - c * 74; yy = Y0 + 64 + r * 148; p.add(("paint_plain", "oak_light", "felt_grey", "paper")[(k * 3 + r) % 4], box(xx - 34, yy - 58, f + .5, xx + 34, yy + 58, f + 60, bevel=1.2, skip="B").turn(float(g.normal(0, 1)), (xx, yy)))
        elif (n, i) == ("A", 1):
            for xx, yy, m, r in ((X1 - 128, Y0 + 132, 5, 110), (X1 - 330, Y0 + 176, 6, 82)): plates(p, xx, yy, f + .5, m, r)
        elif (n, i) == ("B", 1):
            for k in range(6): r, c = divmod(k, 3); upturned(p, X1 - 60 - c * 104 + float(g.normal(0, 3)), Y0 + 84 + r * 150, f + .5, 90 + float(g.normal(0, 14)), 10)
        else:
            for k in range(3 if n == "A" else 2): xx = X1 - 96 - k * 128; p.add(("felt_light", "felt_grey")[k % 2], box(xx - 56, Y0 + 30, f + .5, xx + 56, Y1 - 34, f + 84 - 18 * k, bevel=9, skip="B").turn(float(g.normal(0, 1.5)), (xx, Y0 + 150)))
    return out


def plates(p, x, y, z, n, r, seg=20):
    """A stack of n white plates."""
    pr = [(r * .58, z)]
    for k in range(n): h = z + k * 9; pr += [(r - 1, h + 11), (r, h + 13.5)] + ([(r - 5, h + 14)] if k < n - 1 else [])
    h = z + (n - 1) * 9; p.add("ceramic", lathe(x, y, pr + [(r - 3, h + 14.4), (r * .66, h + 6), (0, h + 5)], seg, 50), light="vx")


def upturned(p, x, y, z, turn=0, seg=14):
    """A coffee cup that stands on its rim, handle to the east before it is turned."""
    c = [lathe(x, y, [(40.4, z + .3), (41.6, z + 1.5), (39.5, z + 19), (33, z + 39), (23, z + 57.5), (20.5, z + 61), (18, z + 60.4), (17, z + 57.4), (0, z + 57)], seg, 50), tube([(x + a, y, z + h) for a, h in curve([(38.5, 12), (53, 10), (61, 18.5), (57, 31), (45, 37.5), (33, 40)], 10)], 3.5, seg=5, caps=False)]
    p.add("ceramic", *spin(c, turn, x, y), light="vx")


def dishwasher(a, b):
    """Integrated dishwasher: the front tips down, behind it a steel door and one pulled-in basket."""
    d = Part("CAFE_DISHWASHER_DOOR", coll="FURNITURE", move=flap((XF - 10, a, 112), (0, 1, 0), 90, name="Dishwasher")); y0, y1 = a + 9, b - 9; x = XF - 19.5
    d.add("oak_smoked", front(a, b, 104, 846, "DISH")); d.add("steel", box(x - 26, y0, 126, x, y1, 814, bevel=3, skip="E", grain="z")); d.add("metal_dark", box(x - 30, y0 + 70, 560, x - 26.5, y0 + 250, 660, bevel=1, skip="E"))
    r = Part("CAFE_DISHWASHER_INSIDE", stand_in=True, note="built-in dishwasher, 600 wide, behind an oak front"); X0, X1 = P[0] + 90, XF - 60; y0 += 22; y1 -= 22
    for z, h in ((196, 60), (486, 60)):
        for zz in (z, z + h): r.add("metal_white", *[box(X1 - 4, y0, zz - 2, X1, y1, zz + 2, bevel=0, skip="NS"), *[box(X0, y, zz - 2, X1 - 4, y + 4, zz + 2, bevel=0, skip="WEB") for y in (y0, y1 - 4)]])
        for k in range(1, 9): y = y0 + (y1 - y0) * k / 9; r.add("metal_white", tube([(X0, y, z), (X1 - 5, y, z)], 1.6, seg=4, caps=False), tube([(X1 - 2, y, z + 2), (X1 - 2, y, z + h - 2)], 1.6, seg=4, caps=False))
    for k in range(4): x = X1 - 70 - k * 46; r.add("ceramic", lathe(0, 0, [(52, 0), (104, 12), (106, 14), (60, 5), (0, 4)], 18).tilt(-82, "y", (0, 0, 0)).move(x, y0 + 150, 304))
    for k in range(4): r.add("glass", *tumbler(X1 - 60 - 84 * (k % 2), y1 - 70 - 90 * (k // 2), 492), light="none")
    return [d, r]


def under_sink(a, b):
    """Door under the north basin: trap and pipes, a few bottles."""
    p = Part("CAFE_SINK_DOOR", coll="FURNITURE", move=hinge(XF - 19, a, "S", "E", open=0, name="Cupboard")); p.add("oak_smoked", front(a, b, 104, 846, "SINK"))
    q = Part("CAFE_UNDER_SINK"); (c0, c1), _ = bowls(); yc = (c0 + c1) / 2; xc = (S[0] + S[2]) / 2; q.add("metal_white", box(S[0], c0 - 2, 694, S[2], min(c1, b - 8), 816, bevel=3, skip="TW"))
    q.add("plastic_white", tube(bend([(xc, yc, 693), (xc, yc, 470), (xc - 130, yc, 470), (xc - 130, yc, 560), (P[0] + 42, yc, 560)], 46, 5), 20, seg=10, caps=False), cyl(xc, yc, 31, 640, 672, bevel=3, seg=14, skip="")); g = rng("bottles")
    for k, (dx, dy, h, m) in enumerate(((60, 90, 205, "plastic_white"), (82, 186, 168, "plastic_black"), (150, 130, 190, "paint_plain"))): bottle(q, XF - 60 - dx, a + 30 + dy, 122.6, 34, h, m)
    return [p, q]


def bottle(p, x, y, z, r, h, mat, cap="plastic_black", seg=14, neck=.36, light="auto"):
    """A plain bottle without a label."""
    p.add(mat, lathe(x, y, [(r - 3, z), (r, z + 3), (r, z + h * .64), (r * .88, z + h * .74), (r * neck + 2, z + h * .84), (r * neck, z + h * .9)], seg, 50), light=light); p.add(cap, cyl(x, y, r * neck + 2.4, z + h * .9, z + h, bevel=1.5, seg=seg))


def waste(a, b):
    """Two bins on a pull-out behind the south front."""
    p = Part("CAFE_WASTE", coll="FURNITURE", move=slide(dx=430, name="Waste")); p.add("oak_smoked", front(a, b, 104, 846, "SINK")); x1 = XF - 24; y0, y1 = a + 40, b - 40
    p.add("metal_dark", box(x1 - 440, y0 - 14, 132, x1, y1 + 14, 142, bevel=1.5, skip="B"))
    for k, c in enumerate(("plastic_black", "paint_plain")):
        q0 = x1 - 10 - 208 * (k + 1); o = rrect(q0, y0, q0 + 200, y1, 22, 3); i = rrect(q0 + 5, y0 + 5, q0 + 195, y1 - 5, 18, 3); z1 = 560
        p.add(c, prism(poly(o).difference(poly(i)), 143, z1, bevel=1.5, skip="B"), flat(i, 380 if k else 250, uv="local")); p.add("paper", flat(rrect(q0 + 5.4, y0 + 5.4, q0 + 194.6, y1 - 5.4, 18, 3), 381 if k else 251, uv="local"))
    return [p]


# ------------------------------------------------------------------ sink and tap
def bowls():
    """The two equal basins of the drawn double sink (y0, y1)."""
    m = (S[1] + S[3]) / 2; return [(S[1], m - 15), (m + 15, S[3])]


def sink():
    p = Part("CAFE_PANTRY_SINK", id="PANTRY-SINK", coll="FURNITURE", stand_in=True, note="under-mount steel sink, two bowls")
    for a, b in bowls():
        R = lambda d, r: rrect(S[0] + d, a + d, S[2] - d, b - d, r, 4); rows = [[(x, y, z) for x, y in R(d, r)] for d, z, r in ((0, 880, 25), (1.5, 738, 25), (4, 717, 27), (11, 705, 32), (24, 700, 40))]
        xc, yc = (S[0] + S[2]) / 2, (a + b) / 2; p.add("steel", skin(rows, True, 60).flip(), flat(poly(R(24, 40)).difference(poly(circle(xc, yc, 57, 20))), 700, uv="local"))
        p.add("steel", dish(xc, yc, [(57, 700), (54, 701), (47, 699.5), (43, 690), (40, 688), (0, 688)], 20), cyl(xc, yc, 7, 688, 697, bevel=2, seg=10)); p.add("gap_dark", *[disc(xc + r * math.cos(t), yc + r * math.sin(t), 2.8, 688.4, 6) for r, n in ((18, 6), (30, 10)) for t in np.linspace(0, 2 * math.pi, n, endpoint=False)])
    t = Part("CAFE_TAP", stand_in=True, note="single-lever kitchen mixer, spout 212"); x, y = (P[0] + SLAB + S[0]) / 2 + 2, (S[1] + S[3]) / 2; z = TOP; path = bend([(x, y, z + 96), (x, y, z + 210), (x + 212, y, z + 210), (x + 212, y, z + 168)], 30, 6)
    t.add("metal_dark", cyl(x, y, 25, z, z + 5, bevel=1.5, seg=24), cyl(x, y, 18, z + 5, z + 98, bevel=2, seg=24, skip="B"), tube(path, 10.5, seg=12), cyl(x + 212, y, 12.2, z + 156, z + 170, bevel=1.2, seg=14, skip=""))
    t.add("metal_dark", tube([(x, y + 16, z + 70), (x, y + 44, z + 70)], 11.5, seg=14), tube([(x + 2, y + 36, z + 76), (x + 12, y + 40, z + 150)], 3.6, seg=8)); t.add("gap_dark", flat(circle(x + 212, y, 8, 10), z + 155.8, up=False, uv="local"))
    bx, by = x + 6, y - 196; t.add("metal_dark", lathe(bx, by, [(30, z), (32, z + 2), (32, z + 118), (29, z + 124), (10, z + 126), (10, z + 138), (0, z + 138)], 20, 40), tube(bend([(bx, by, z + 136), (bx, by, z + 158), (bx + 46, by + 12, z + 158), (bx + 46, by + 12, z + 150)], 7, 3), 4.4, seg=8))         # soap
    w = Part("CAFE_WORKTOP_THINGS"); b = prism(poly(rrect(-150, -430, 150, 0, 22, 4)).difference(poly(circle(0, -388, 15, 16))), 0, 18, bevel=2.5, skip="", grain="y", key="board"); R = np.array([[0, 0, 1], [1, 0, 0], [0, 1, 0.]])
    w.add("oak_table", b._rot(R, np.zeros(3)).tilt(-9, "y", (0, 0, 0)).move(P[0] + SLAB + 71, 23811, z + .4))
    w.add("felt_grey", box(4982, 24098, z + .4, 5062, 24214, z + 9, bevel=4, skip="B").turn(-3, (5020, 24150)), box(4984, 24101, z + 9.2, 5060, 24212, z + 17, bevel=4, skip="B").turn(-4, (5020, 24150)))
    return [p, t, w]


# ------------------------------------------------------------------ coffee
def machine():
    """Bean-to-cup machine, 320 wide, 386 deep, 560 high, its front looks east. South of it nothing, north of it the cups."""
    p = Part("CAFE_COFFEE_MACHINE", stand_in=True, note="bean-to-cup coffee machine, plain, 320 x 386 x 560"); x0 = 4552; y1 = 23431 - 12; y0 = y1 - 320; z = TOP; D = 386; yc = (y0 + y1) / 2; q = lambda u: x0 + u
    s = unary_union([sbox(0, 14, D, 74), sbox(0, 14, 232, 412), sbox(0, 262, 374, 412)]).buffer(-7, quad_segs=3).buffer(15, quad_segs=3).buffer(-8, quad_segs=3); W, E = (q(0), y0), (q(D), y0)
    p.add("metal_dark", upright(s, W, E, z, 11, bevel=2.5, skip="T"), upright(s, W, E, z, 11, bevel=2.5, skip="B", back=309)); p.add("plastic_black", upright(s.buffer(-1.2), W, E, z, 298, 0, skip="TB", back=11))
    p.add("rubber", *[cyl(q(u), v, 16, z, z + 14, bevel=0, seg=12, skip="TB") for u in (40, D - 40) for v in (y0 + 40, y1 - 40)])
    p.add("steel", box(q(232), y0 + 30, z + 84, q(235), y1 - 30, z + 250, bevel=1, skip="W", grain="y"))                                 # splash plate behind the spout
    p.add("glass_black", box(q(373), y0 + 14, z + 276, q(377), y1 - 14, z + 404, bevel=1.5, skip="W")); p.add("screen_desk", picture((q(377.6), yc + 74), (q(377.6), yc - 74), z + 300, z + 383), light="none")
    p.add("glow_35", box(q(340), y0 + 60, z + 259, q(346), y1 - 60, z + 261.6, bevel=0, skip="T"), light="none")
    p.add("plastic_black", box(q(262), yc - 31, z + 196, q(336), yc + 31, z + 263, bevel=5, skip="T")); p.add("steel", *[cyl(q(305), yc + d, 5.5, z + 182, z + 197, bevel=1, seg=10, skip="T") for d in (-13, 13)], tube(bend([(q(300), yc + 96, z + 262), (q(300), yc + 96, z + 170), (q(318), yc + 92, z + 132)], 20, 3), 4.5, seg=8))
    p.add("gap_dark", flat([q(246), y0 + 22, q(D - 10), y1 - 22], z + 74.6, uv="local")); p.add("steel", prism(sbox(q(242), y0 + 18, q(D - 7), y1 - 18).difference(sbox(q(249), y0 + 25, q(D - 14), y1 - 25)), z + 75, z + 79, bevel=.8), *[box(q(249), v - 3.2, z + 75.5, q(D - 14), v + 3.2, z + 78.5, bevel=0, skip="BWE", grain="x") for v in np.linspace(y0 + 36, y1 - 36, 19)])
    p.add("plastic_black", box(q(D - .8), y0 + 24, z + 26, q(D + 2.4), y1 - 24, z + 64, bevel=1.2, skip="W"))
    for d in (-74, 74):
        r = lambda e, c: rrect(q(38) + e, yc + d - 66 + e, q(234) - e, yc + d + 66 - e, c, 3); p.add("glass", prism(r(0, 20), z + 413, z + 544, 0, skip="BT"), light="none"); p.add("fabric_sand", prism(r(3, 17), z + 413, z + (492 if d < 0 else 468), 4, skip="B").tint(BEANS)); p.add("plastic_black", prism(r(-3, 23), z + 544, z + 560, 3, skip=""))
    cup(p, q(305), yc, z + 79, 52, saucer=False, drink=None, k=.92)
    c = Part("CAFE_MACHINE_CABLE"); c.add("plastic_black", tube(bend([(x0 + 1, y1 - 40, z + 60), (x0 - 20, y1 - 30, z + 20), (x0 - 24, y1 + 60, z + 6), (x0 - 22, SOCK[0] - 42, z + 6), (4493 + SLAB + 24, SOCK[0] - 35, z + 110), (4493 + SLAB + 24, SOCK[0] - 35, z + 150)], 16, 4), 3.6, seg=7), cyl(0, 0, 21, 0, 34, bevel=4, seg=16).tilt(90, "y").move(4493 + SLAB + 5, SOCK[0] - 35, z + 160))
    return [p, c] + rack(z)


def rack(z):
    """Cups beside the machine: three shelves of thin dark steel."""
    p = Part("CAFE_CUP_RACK"); y0, y1, x0, x1 = 22933, 23073, 4606, 4918; g = rng("rack")
    for x in (x0 + 5, x1 - 5):
        for y in (y0 + 5, y1 - 5): p.add("bronze", box(x - 5, y - 5, z, x + 5, y + 5, z + 398, bevel=1, skip="B"))
    for k, h in enumerate((26, 148, 270, 392)):
        p.add("bronze", box(x0 + 10.5, y0 + 1, z + h - 5, x1 - 10.5, y1 - 1, z + h, bevel=1))
        for i in range(3 if k < 3 else 2): upturned(p, x1 - 60 - i * 92 + float(g.normal(0, 2)), (y0 + y1) / 2 - 8 + float(g.normal(0, 3)), z + h + .3, 300 + float(g.normal(0, 9)))
    return [p]


SOCK = (23552, 24070)                                        # the two sockets in the stone


def splash():
    """Stone on the wall, a thin shelf of smoked oak with light under it, and what stands on the shelf."""
    p = Part("CAFE_SPLASHBACK"); x = P[0]; m = (P[1] + P[3]) / 2; ye = P[3]; z0 = TOP + .8
    for a, b in ((P[1], m - 1.5), (m + 1.5, ye - SLAB - 1)): p.add("stone_brand", box(x, a, z0, x + SLAB, b, 1500, bevel=1.2, skip="WB", uv="world", grain="y").vary(.015, "splash", a))
    p.add("stone_brand", box(x + 1, ye - SLAB, z0, P[2], ye - .6, 1500, bevel=1.2, skip="WBS", uv="world", grain="x")); p.add("gap_dark", wall((x + 2, m + 8), (x + 2, m - 8), z0, 1499, uv="local"))
    for y in SOCK: socket(p, x + SLAB, y, TOP + 160)
    s = Part("CAFE_SHELF"); z = 1540; s.add("oak_smoked", box(x, P[1], z, x + 236, ye - 1, z + 35, bevel=1.5, skip="W", grain="y")); s.add("bronze", box(x + 30, P[1] + 40, z - 7, x + 52, ye - 41, z, bevel=1, skip="T")); s.add("glow_30", flat([x + 35, P[1] + 44, x + 47, ye - 45], z - 7.4, up=False, uv="local"), light="none")
    out = [p, s, *[Lamp(f"CAFE_SHELF_LIGHT_{k + 1}", "area", (x + 41, P[1] + 44 + (ye - P[1] - 89) * (k + .5) / 2, z - 12), 270, 3000, size=((ye - P[1] - 89) / 2, 12), along=(0, 1, 0)) for k in range(2)]]
    q = Part("CAFE_SHELF_THINGS"); z += 35.4; c = x + 118
    plates(q, c + 4, 23010, z, 6, 104); plates(q, c - 6, 23212, z, 4, 76)
    for y, r, h, fill, f in ((23706, 56, 172, "beans", .74), (23838, 56, 142, "oak_light", .6), (23951, 46, 116, "paper", .7)): jar(q, c + (y % 7) * 3 - 12, y, z, r, h, fill, f)
    for i, (dx, y) in enumerate(((-44, 24330), (38, 24336), (-40, 24420), (43, 24424), (-2, 24512))): q.add("glass", *tumbler(c + dx, y, z, seg=16), light="none")
    put(q, "haworthia_desk", c + 2, 24905, z, turn=35)
    return out + [q]


BEANS = (.11, .066, .045)                                    # boucle weave tinted dark brown reads as roasted beans


def jar(p, x, y, z, r, h, fill, f):
    """Glass jar with a wooden lid."""
    p.add("glass", lathe(x, y, [(0, z + .6), (r - 5, z + .6), (r, z + 5), (r, z + h - 10), (r - 5, z + h)], 20, 50), light="none"); m = lathe(x, y, [(r - 4, z + 5), (r - 3, z + 9), (r - 3, z + h * f), (r - 20, z + h * f + 4), (0, z + h * f + 5)], 16, 40); p.add("fabric_sand" if fill == "beans" else fill, m.tint(BEANS) if fill == "beans" else m, light="vx"); p.add("oak_light", cyl(x, y, r - 3, z + h + .4, z + h + 20, bevel=3, seg=20, skip=""))


# ------------------------------------------------------------------ refrigerator
def fridge():
    p = Part("CAFE_FRIDGE", id="FRIDGE", coll="FURNITURE", stand_in=True, note="built-in refrigerator behind oak fronts, 561 x 482 x 2100"); x0, y0, x1, y1 = F; z1 = 2100; a, b = y0 + 20, y1 - 20; xd = x1 - 24
    p.add("oak_smoked", box(x0, y0, 0, x1, a, z1, bevel=1.5, skip="BWS", grain="z", key="fr1"), box(x0, b, 0, x1, y1, z1, bevel=1.5, skip="BWN", grain="z", key="fr2"), wall((xd - 40, a), (x1, a), 0, z1 - 20, uv="local"), wall((x1, b), (xd - 40, b), 0, z1 - 20, uv="local"), box(x0, a, z1 - 20, x1, b, z1, bevel=1.5, skip="WNS", grain="y"))
    p.add("bronze", wall((x1 - 60, b), (x1 - 60, a), 0, 97, uv="local")); p.add("gap_dark", *[wall((x1 - 59, b - 60), (x1 - 59, a + 60), h, h + 5, uv="local") for h in (34, 48, 62)])
    L = (x0 + 46, a + 30, 142, xd - 2, b - 30, 1452); ring = lambda o, i: sbox(*o).difference(sbox(*i)); w = b - a
    p.add("plastic_white", *inside(L[0], L[1], L[2], L[3], L[4], L[5]), flat([L[0], L[1], L[3], L[4]], L[5], up=False, uv="local"), light="vx")
    p.add("plastic_white", upright(ring((0, 97, w, 1498), (30, 142, w - 30, 1452)), (xd - 2, b), (xd - 2, a), 0, 1, 0, skip="BR"))
    p.add("gap_dark", upright(ring((.6, 97.5, w - .6, 1497.5), (13, 112, w - 13, 1483)), (xd - 1, b), (xd - 1, a), 0, 4.2, 0, skip="B"), upright(ring((.6, 1499, w - .6, 2079.4), (11, 1514, w - 11, 2066)), (xd + .6, b), (xd + .6, a), 0, 2.6, 0, skip="B"))
    p.add("paint_plain", *inside(x0 + 40, a, 1516, xd - 40, b, 2080), light="vx"); p.add("oak_smoked", box(xd - 40, a, 1498, xd, b, 1516, bevel=1, skip="WNSB", grain="y"), box(x0 + 41, a, 1790, xd - 30, b, 1808, bevel=1, skip="WNSB", grain="y"))
    p.add("glow_40", flat([L[0] + 60, L[1] + 60, L[3] - 60, L[4] - 60], L[5] - 2, up=False, uv="local"), wall((L[0] + 2, L[4] - 150), (L[0] + 2, L[1] + 150), 420, 1240, uv="local"), light="none")
    out = [p, Lamp("CAFE_FRIDGE_LIGHT_TOP", "area", ((L[0] + L[3]) / 2, (L[1] + L[4]) / 2, L[5] - 8), 170, 4000, size=(220, 300)), Lamp("CAFE_FRIDGE_LIGHT_BACK", "area", (L[0] + 8, (L[1] + L[4]) / 2, 830), 260, 4000, aim=(1, 0, 0), size=(160, 820), along=(0, 1, 0))]
    i = Part("CAFE_FRIDGE_INSIDE"); X0, X1 = L[0] + 22, L[3] - 60; g = rng("fridge")
    for z in (470, 720, 960, 1200): i.add("glass", flat([X0, L[1] + 3, X1, L[4] - 3], z, uv="local"), light="none"); i.add("steel", box(X1, L[1] + 3, z - 9, X1 + 7, L[4] - 3, z + 3, bevel=1, skip="NS", grain="y"))
    i.add("plastic_white", box(X0, L[1] + 8, 150, X1 + 6, L[4] - 8, 330, bevel=6, skip="BW")); ys = L[1] + 62
    for z, row in ((470.6, (("g", 0), ("g", 84), ("w", 190), ("w", 278), ("d", 352))), (720.6, (("b", 60), ("b", 222))), (960.6, (("w", 0), ("d", 92), ("d", 168), ("g", 290), ("g", 362))), (1200.6, (("b", 110), ("c", 300)))):
        for k, d in row:
            x, y = X1 - 62 + float(g.normal(0, 7)), ys + d
            if k == "g": bottle(i, x, y, z, 33, 196, "glass", "bronze", light="none", seg=12)
            elif k == "w": bottle(i, x, y, z, 35, 186, "paint_plain", "plastic_white", seg=12)
            elif k == "d": bottle(i, x, y, z, 31, 200, "metal_dark", "bronze", seg=12)
            elif k == "b": i.add("paint_plain", box(x - 90, y - 62, z, x + 30, y + 62, z + 62, bevel=7, skip="B")); i.add("oak_light", box(x - 93, y - 65, z + 62.6, x + 33, y + 65, z + 72, bevel=3, skip="B"))
            else: plates(i, x - 40, y, z, 1, 92, 18)
    d = Part("CAFE_FRIDGE_DOOR", coll="FURNITURE", move=hinge(x1, b - 3.5, "N", "E", open=0, angle=105, name="Fridge")); A, B_ = a + 3.5, b - 3.5; d.add("oak_smoked", front(A, B_, 101, 1496, "FRIDGE", x=x1, t=20)); xx = x1 - 20.5
    d.add("plastic_white", box(xx - 16, A + 46, 180, xx, B_ - 46, 1418, bevel=6, skip="E"))
    for z in (300, 860): d.add("plastic_white", box(xx - 92, A + 52, z, xx - 17, B_ - 52, z + 8, bevel=2, skip="E")); d.add("glass", wall((xx - 92, A + 54), (xx - 92, B_ - 54), z + 8, z + 74, uv="local"), light="none")
    handle(d, x1, A + 46, 560, 1260); bottle(d, xx - 54, B_ - 110, 308.6, 32, 236, "glass", "bronze", light="none", seg=12); bottle(d, xx - 54, B_ - 196, 308.6, 32, 214, "metal_dark", "bronze", seg=12)
    u = Part("CAFE_FRIDGE_CUPBOARD_DOOR", coll="FURNITURE", move=hinge(x1, b - 3.5, "N", "E", open=0, angle=105, name="Cupboard")); u.add("oak_smoked", front(A, B_, 1499.5, 2076.5, "FRIDGE", x=x1, t=20)); handle(u, x1, A + 46, 1560, 1760)
    for y, h, m in ((a + 120, 150, "felt_grey"), (a + 330, 120, "oak_light")): i.add(m, box(xd - 300, y - 82, 1516.6, xd - 60, y + 82, 1516 + h, bevel=4, skip="B"))
    # the wall behind: a slim oak panel closes the gaps between planter, refrigerator and counter
    k = Part("CAFE_FRIDGE_BACK_PANEL"); w0 = pl.furn_rect("PL10")[3] if "PL10" in pl.FURN else 22096
    k.add("oak_smoked", box(P[0], w0 + 2, 63, P[0] + 48, y0 - .6, z1, bevel=1.5, skip="WB", grain="z"), box(P[0], y1 + .6, 63, P[0] + 48, P[1] - .6, z1, bevel=1.5, skip="WB", grain="z"), box(P[0], y0 - 1, z1 - 18, x0 - 1, y1 + 1, z1, bevel=0, skip="WENSB", grain="y"))
    return out + [i, d, u, k]


def handle(p, x, y, z0, z1):
    """Slim upright bar on two posts."""
    p.add("bronze", box(x + 26, y - 6, z0, x + 36, y + 6, z1, bevel=2)); p.add("bronze", *[box(x, y - 5, z, x + 26, y + 5, z + 10, bevel=1, skip="WE") for z in (z0 + 40, z1 - 50)])


# ------------------------------------------------------------------ wall counter
def bar():
    x0, y0, x1, y1 = N; p = Part("CAFE_COUNTER_N", id="CAFE-COUNTER-N", coll="FURNITURE", note="wall counter, oak, 2098 x 399 x 740")
    p.add("oak_light", *board(rrect(x0, y0 + 1, x1, y1, [0, 0, 14, 14], 3), 708, 740, stave=133, key="bar"), light="lm")
    for x in (x0 + 46, x0 + 740, x0 + 1440, x1 - 46):                                                                        # brackets of flat steel, tapering to the front
        p.add("bronze", upright(Polygon([(0, 0), (0, -290), (9, -290), (48, -64), (268, -11), (268, 0)]), (x + 4, y0 + .6), (x + 4, y0 + 269), 707.4, 8, bevel=1.2, skip=""))
    b = Part("CAFE_COUNTER_BACK"); w = (x1 - x0 - 8) / 3; z0, z1 = 741, 1096
    for k in range(3): a = x0 + k * (w + 4); b.add("oak_smoked", box(a, y0, z0, a + w, y0 + 19, z1, bevel=1.5, skip="NB", grain="x", uv="world").vary(.02, "back", k))
    b.add("gap_dark", *[wall((x0 + k * (w + 4) - 10, y0 + 3), (x0 + k * (w + 4) + 6, y0 + 3), z0, z1 - 1, uv="local") for k in (1, 2)]); b.add("bronze", box(x0, y0, z1 + .6, x1, y0 + 62, z1 + 8.6, bevel=1.5, skip="N"))
    sx = x0 + 1100; f = y0 + 19; b.add("bronze", box(sx - 74, f, 792, sx + 74, f + 3.2, 868, bevel=1.4, skip="N"))
    for d in (-35, 35):
        b.add("plastic_black", upright(circle(0, 0, 25, 24), (sx + d, f + 3.2), (sx + d + 1, f + 3.2), 830, 1.2, bevel=.4)); b.add("gap_dark", *[upright(circle(h, v, r, 8), (sx + d, f + 3.2), (sx + d + 1, f + 3.2), 830, 1.7, 0, skip="BR") for h, v, r in ((0, 10, 3.6), (-9.5, -8, 2.8), (9.5, -8, 2.8))])
    q = Part("CAFE_COUNTER_THINGS"); z = 740.3; cup(q, x0 + 420, y0 + 214, z, 30, spoon=True); cup(q, x0 + 1752, y0 + 190, z, -60, saucer=False, drink=None); magazine(q, x0 + 640, y0 + 232, z, -7, "art_2", (.06, .08, .68, .9))
    return [p, b, q] + clock((x0 + x1) / 2, y0, 1800)


def magazine(p, x, y, z, deg, art, crop, w=215, h=285):
    """Closed magazine, its cover is a cut of a picture, no words."""
    a = box(x - w / 2, y - h / 2, z, x + w / 2, y + h / 2, z + 5, bevel=.8, skip="BT"); c = flat([x - w / 2 + .8, y - h / 2 + .8, x + w / 2 - .8, y + h / 2 - .8], z + 5, uv="local"); u = (c.P[..., 0] * 1000 - x) / w + .5; v = (c.P[..., 1] * 1000 + y) / h + .5
    c.UV = np.stack([crop[0] + (crop[2] - crop[0]) * u, crop[1] + (crop[3] - crop[1]) * v], 2); p.add("paper", a.turn(deg, (x, y))); p.add(art, c.turn(deg, (x, y)), light="vx")


def clock(x, y, z):
    """Plain wall clock, 320 across, ten past ten."""
    p = Part("CAFE_CLOCK", stand_in=True, note="wall clock, diameter 320"); R = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0.]]); stand = lambda m, d=0.: m._rot(R, np.zeros(3)).move(x, y + d, z)
    p.add("bronze", stand(lathe(0, 0, [(158, 1), (160, 3), (160, 30), (158.5, 32), (155, 32), (154, 29)], 48))); p.add("paper", stand(disc(0, 0, 154.6, 28.5, 48))); p.add("metal_dark", *[stand(box(-1.6 if k % 3 else -2.6, 122 if k % 3 else 112, 29, 1.6 if k % 3 else 2.6, 142, 29.8, bevel=0, skip="B").turn(30 * k)) for k in range(12)])
    p.add("metal_dark", stand(box(-3, -18, 30.4, 3, 78, 31.4, bevel=0, skip="B").turn(-125)), stand(box(-2, -24, 32, 2, 118, 33, bevel=0, skip="B").turn(180 - 60)), stand(cyl(0, 0, 6, 30, 34.5, bevel=1, seg=12))); return [p]


# ------------------------------------------------------------------ centre table
def table():
    x0, y0, x1, y1 = T; c = (y0 + y1) / 2; p = Part("CAFE_TABLE", id="CAFE-TABLE", coll="FURNITURE", stand_in=True, note="centre table, solid oak, 2098 x 799 x 740")
    p.add("oak_light", *board(rrect(x0, y0, x1, y1, 46, 6), 702, 740, under=52, lip=23, stave=133.3, key="table"), light="lm"); g = []
    for x, s in ((x0 + 470, 1), (x1 - 470, -1)):
        for k in (1, -1):                                                                                                # two blades that lean against each other and cross at a third of the height
            rows = []
            for t in np.linspace(0, 1, 7): z = 2 + 696 * t; yc = c + k * (238 - 418 * t); hy = 46 - 20 * math.sin(math.pi * t) ** 1.2 + 10 * t; rows.append([(a, b, z) for a, b in rrect(x + k * 24.4 - 23.5 + s * 46 * (t - .5), yc - hy, x + k * 24.4 + 23.5 + s * 46 * (t - .5), yc + hy, 9, 2)])
            p.add("oak_light", skin(rows, True, 50, True, key=("leg", x, k)).tint(OILED).vary(.05, "leg", x, k))
        p.add("oak_light", box(x - 52 + s * 23, c - 270, 698.6, x + 52 + s * 23, c + 270, 703, bevel=0, skip="T", grain="y").tint(OILED))
        g.append((x, s))
    t = .5694; z = 2 + 696 * t; p.add("bronze_brushed", tube([(x0 + 470 + 46 * (t - .5) - 62, c, z), (x1 - 470 - 46 * (t - .5) + 62, c, z)], 9, seg=14))
    return [p] + table_things()


def table_things():
    x0, y0, x1, y1 = T; c = (y0 + y1) / 2; z = 740.3; p = Part("CAFE_TABLE_THINGS"); put(p, "vase_shoulder", x0 + 742, c - 52, z, turn=20, scale=.86)
    for k, (to, n) in enumerate((((170, -60, 440), 17), ((-165, 40, 380), 15), ((-30, 150, 300), 11), ((60, 60, 470), 14))): b, l = stem(x0 + 742 + (k % 2 - .5) * 16, c - 52 + (k // 2 - .5) * 16, z + 190, ("cafe", k), to, n, 96); p.add("bark", b); p.add("leaf_b", *l, light="vx")
    tx, ty = x0 + 1330, c + 96; put(p, "tray_board", tx, ty, z, turn=6); h = 17; cup(p, tx - 88, ty + 8, z + h, 140, saucer=False, drink=None); cup(p, tx + 26, ty - 34, z + h, 40, saucer=False, drink=None); p.add("glass", *tumbler(tx + 118, ty + 30, z + h), light="none")
    cup(p, x0 + 318, c + 226, z, 200, spoon=True); return [p]


# ------------------------------------------------------------------ high table at the window
def high():
    x0, y0, x1, y1 = H; p = Part("CAFE_HIGH", id="CAFE-HIGH", coll="FURNITURE", stand_in=True, note="high table, oak on a steel frame, 2248 x 400 x 1050"); z = 1050; b = 26
    p.add("oak_light", *board(rrect(x0, y0, x1, y1 - 1, [14, 14, 0, 0], 3), z - 34, z, stave=133, key="high"), light="lm"); ya, yb = y0 + 40, y1 - 34; zt = z - 34.6
    for x in (x0 + 70, x1 - 70):                                                                                         # two closed frames of square tube
        p.add("bronze", *[box(x - b / 2, y - b / 2, 2, x + b / 2, y + b / 2, zt, bevel=1.5, skip="BT", grain="z") for y in (ya, yb)], box(x - b / 2, ya + b / 2, zt - b, x + b / 2, yb - b / 2, zt, bevel=1.5, skip="TNS"), box(x - b / 2, ya + b / 2, 2, x + b / 2, yb - b / 2, 2 + b, bevel=1.5, skip="BNS"))
    for zz in (290,): p.add("bronze", box(x0 + 70 + b / 2, 24958 - 11, zz - 11, x1 - 70 - b / 2, 24958 + 11, zz + 11, bevel=2, skip="WE"), *[box(x - b / 2, ya + b / 2, zz - 11, x + b / 2, yb - b / 2, zz + 11, bevel=1.5, skip="NS") for x in (x0 + 70, x1 - 70)])
    p.add("bronze", box(x0 + 70 + b / 2, yb - b / 2, zt - b, x1 - 70 - b / 2, yb + b / 2, zt, bevel=1.5, skip="TWE", grain="x"))
    q = Part("CAFE_HIGH_THINGS"); z += .3; cup(q, x0 + 612, y0 + 196, z, 120, spoon=True); q.add("glass", *tumbler(x0 + 1560, y0 + 172, z, full=52), light="none"); magazine(q, x0 + 1250, y0 + 214, z, 12, "art_4", (.1, .05, .62, .95))
    return [p, q]


# ------------------------------------------------------------------ light over the table, picture
def pendants():
    x0, y0, x1, y1 = T; c = (y0 + y1) / 2; m = (x0 + x1) / 2; out = []; can = Part("CAFE_PENDANT_CANOPY", coll="CEILING"); can.add("metal_dark", box(m - 640, c - 22, CH - 26, m + 640, c + 22, CH - .6, bevel=2, skip="T"))
    for k, x in enumerate((m - 560, m, m + 560)):
        p = Part(f"CAFE_PENDANT_{k + 1}", coll="CEILING", stand_in=True, note="pendant lamp, dome, diameter 200"); z = 1650; pr = curve([(100, z), (100, z + 10), (96, z + 44), (84, z + 84), (62, z + 118), (34, z + 138), (17, z + 146)], 10)
        p.add("metal_dark", lathe(x, c, [(97.9, z + .7), (98.9, z - .3), (100, z + .9), *pr[1:], (15, z + 150), (15, z + 196), (12, z + 200), (4, z + 200)], 32, 50), light="vx"); p.add("plastic_white", dish(x, c, [(97.3, z + 1.4), *[(r - 3, h) for r, h in pr[1:7]], (60, z + 104)], 32, 60, ref=(0, 0, -1)), light="vx")
        p.add("glow_30", flat(circle(x, c, 74, 28), z + 40, up=False, uv="local"), light="none"); p.add("plastic_black", tube([(x, c, z + 198), (x, c, CH - 24)], 2.3, seg=6, caps=False), cyl(x, c, 7, CH - 40, CH - 26, bevel=1.5, seg=12, skip="T"))
        out += [p, Lamp(f"CAFE_PENDANT_LIGHT_{k + 1}", "area", (x, c, z + 34), 600, 3000, size=(128, 128))]
    return [can] + out


def panels():
    """East wall in smoked oak veneer, 22 deep: six equal fields, so that the middle joint lies on the axis of the table; above the head of the window a narrow frieze."""
    x = pl.WALLS["GY13"][0]; y0, y1 = pl.ROOMS["CAFETERIA"].bounds[1::2]; us = np.linspace(y0, y1, 7); p = Part("CAFE_OAK_WALL", coll="SHELL", note="veneered wall panels, joints 4 mm"); e = lambda i: 2 if 0 < i < 6 else 1
    for i, (a, b) in enumerate(zip(us, us[1:])):
        for z0, z1 in ((64, 2498), (2502, CH - 10)): p.add("oak_smoked", box(x - VENEER, a + e(i), z0, x - 6, b - e(i + 1), z1, bevel=1.5, skip="E", grain="z", uv="world").shift_uv("wall", i).vary(.05, "wall", i), light="lm")
    return [p.add("gap_dark", wall((x - 3, y0), (x - 3, y1), 63.5, CH + 15, uv="local"), light="none")]


def art():
    """East wall: a quiet landscape of mineral layers in a shadow frame, hung on the axis of the table."""
    x = pl.WALLS["GY13"][0] - VENEER - .3; c = (T[1] + T[3]) / 2; w2, z0, z1 = 760, 1120, 2120; p = Part("CAFE_ART", note="picture 1520 x 1000 in a shadow frame"); fw = 2 * w2 + 24; fh = z1 - z0 + 24; p0, p1 = (x, c - w2 - 12), (x, c + w2 + 12)
    p.add("bronze", upright(sbox(0, 0, fw, fh).difference(sbox(5, 5, fw - 5, fh - 5)), p0, p1, z0 - 12, 42, bevel=1)); p.add("gap_dark", upright(sbox(5, 5, fw - 5, fh - 5).difference(sbox(16, 16, fw - 16, fh - 16)), p0, p1, z0 - 12, 14, 0, skip="BR"))
    m = picture((x - 34, c - w2), (x - 34, c + w2), z0, z1); m.UV = m.UV * [.62, .7] + [.34, .04]; p.add("art_1", m); p.add("book_b", upright(sbox(12, 12, fw - 12, fh - 12), p0, p1, z0 - 12, 20, 0, skip="TB", back=14)); return [p]


def build():
    return counter() + sink() + machine() + splash() + fridge() + bar() + table() + high() + pendants() + panels() + art()
