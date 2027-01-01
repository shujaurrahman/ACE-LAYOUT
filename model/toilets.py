"""Women's and men's toilet: floating stone vanities with under-mounted basins, rounded mirrors with a light line behind them, cubicles of smoked
oak laminate, wall-hung WCs, urinals. Every row of ceramics hangs under a thin stone ledge with a line of light that washes the tiles.
Plan millimetres: x east, y south, z up.

Both rooms use the same pieces. A piece is built once around (0, 0), looking south with the wall behind it at y = 0, and set down with at().
The plan file gives the ids, rectangles, basin and WC centres; the mirrors, door leaves, panels, floor drains and urinal screens were measured on the PDF.

    vanity()    drawn stone vanity: basins, taps, traps, oak shelf, line of light at the wall
    mirror()    mirror in a thin bronze frame, 30 off the wall, lit from behind
    cubicle()   drawn cubicle: laminate panels on steel feet, head rail, WC; its door opens on click, with indicator, thumb turn and coat hook
    fittings()  paper roll, hand shower with hose, brush, floor drain
    ledge()     stone ledge with a line of light under it
    urinals()   drawn row of three with two screens
    duct()      drawn service duct, tiled, with a flush access panel
    wall_lamp(), joints(), paper_unit(), picture_frame(), towels, tray, tissues, diffuser, basket, vase"""
import math
import numpy as np
from shapely.affinity import translate
from shapely.geometry import Polygon, box as sbox
from shapely.ops import unary_union
from kit import *
from kit import _flat
import plan as pl
from cafe import curve, disc, skin, stem

HC = pl.ceiling("FEMALE-TOILET")                             # 2400
WEST, EAST_F, NORTH_M, SOUTH_M = pl.WALLS["EXT-W"][2], pl.WALLS["NB3"][0], pl.WALLS["NB5"][3], pl.WALLS["EXT-S2"][1]   # faces of the walls that carry something
TOP, APRON = 850, 180                                        # stone: upper face, height of the front
Z0, ZR, Z1 = 100, 2020, 2050                                 # cubicles: underside, underside of the head rail, top
T = 20                                                       # thickness of the laminate
LEAVES, PANELS = ((337, 941), (1340, 1944)), (1112, 2116)    # measured on the drawing, the same in both rooms: door leaves, west faces of the two long panels
TERRY = (1.16, 1.2, 1.27)                                    # boucle weave in the white of a cotton towel
CLAY = (.50, .41, .33)                                       # matt paper white turned into pale brown clay


# ------------------------------------------------------------------ small helpers
def world(u, v, x, y, facing):
    """Place of the point (u, v) of a piece that is set down with at(x, y, facing)."""
    a = {"S": (1, 0, 0, 1), "W": (0, -1, 1, 0), "N": (-1, 0, 0, -1), "E": (0, 1, -1, 0)}[facing]; return x + a[0] * u + a[1] * v, y + a[2] * u + a[3] * v


def lamp(name, u, v, z, lm, kelvin, place, aim, size, along=(1, 0, 0)):
    """An area lamp given in the coordinates of a piece that is set down with at(*place)."""
    d = lambda q: (*world(q[0], q[1], 0, 0, place[2]), q[2]); return Lamp(name, "area", (*world(u, v, *place), z), lm, kelvin, aim=d(aim), size=size, along=d(along))


def oval(x, y, a, b, n=2.4, seg=32):
    """Outline between an ellipse (n = 2) and a rectangle, its points closer together where it bends."""
    t = np.linspace(0, 2 * math.pi, 721); f = lambda c: np.sign(c) * np.abs(c) ** (2 / n); q = lambda t: np.c_[x + a * f(np.cos(t)), y + b * f(np.sin(t))]; d = np.diff(q(t), axis=0); L = np.hypot(*d.T)
    bend = np.abs(np.diff(np.unwrap(np.arctan2(d[:, 1], d[:, 0])), append=0)); bend[-1] = bend[0]; w = L / L.sum() + bend / bend.sum(); return q(np.interp(np.linspace(0, 2, seg, endpoint=False), np.r_[0, np.cumsum(w)], t))


def on(shape, z, depth, back=0.0, bevel=1.0, skip="B"):
    """Outline (x, height) standing on the wall y = 0, looking south. bevel=0 only together with skip="RB" or "TB"."""
    x0 = shape.bounds[0] - 10; return upright(translate(shape, -x0, 0), (x0, 0), (x0 + 1, 0), z, depth, bevel=bevel, skip=skip, back=back)


def both(m, d=1.8):
    """A thin sheet that can be seen from both sides."""
    b = m.copy(); b.P = b.P - _flat(b.P)[0][:, None] * d * .001; return [m, b.flip()]


def plate(x0, z0, x1, z1, r=4, seg=2): return poly(rrect(x0, z0, x1, z1, r, seg))
def dot(x, z, r, seg=12): return poly(circle(x, z, r, seg))


def lam(p, x0, y0, z0, x1, y1, z1, skip=""):
    """Compact laminate: smoked oak on both sides, black core at the milled edges."""
    m = box(x0, y0, z0, x1, y1, z1, bevel=1.3, skip=skip, grain="z"); a = 0 if abs(x1 - x0) < abs(y1 - y0) else 1; big = np.abs(_flat(m.P)[0][:, a]) > .99
    part = lambda k: Mesh(m.P[k], m.N[k], m.UV[k], m.LM[k], m.CH[k], m.T[k]); p.add("oak_smoked", part(big)); p.add("metal_dark", part(~big), light="vx"); return p


def drain(p, x, y):
    """Square floor drain, 106 mm as drawn."""
    p.add("steel", prism(poly(rrect(x - 53, y - 53, x + 53, y + 53, 3, 1)), 0, 2, bevel=.6), light="vx"); p.add("gap_dark", *[flat(sbox(x - 38, y + k * 15 - 2.4, x + 38, y + k * 15 + 2.4), 2.3, uv="local") for k in (-2, -1, 0, 1, 2)], light="vx")


# ------------------------------------------------------------------ vanity
def basin(p, u, v):
    """Under-mounted ceramic basin, 540 x 372 as drawn, 167 deep, with drain and overflow."""
    row = lambda f, n, z: [(x, y, z) for x, y in oval(u, v, 33 + 240 * f, 33 + 156 * f, n)]; pr = [(1, 829)] + curve([(.995, 815), (.965, 772), (.89, 728), (.72, 702), (.42, 690), (0, 683)], 7)
    p.add("ceramic", skin([row(f, 2 + .4 * min(1, f * 1.5), z) for f, z in pr], True, 50).flip(), light="vx")
    p.add("metal_dark", flat(circle(u, v, 33.5, 16), 682.6, uv="local"), cyl(u, v, 29, 683, 688, bevel=2, seg=16), on(dot(u, 0, 12.5, 14), 795, 3, back=v - 182.5, bevel=.8), light="vx"); p.add("gap_dark", on(dot(u, 0, 7.6), 795, .4, back=v - 179.4, bevel=0, skip="RB"), light="vx")


def tap(p, u, v=50, z=TOP):
    """Black single-lever mixer, spout 146 long, slim pin lever on top."""
    p.add("metal_dark", lathe(u, v, [(27, z + .2), (27, z + 2.8), (25.5, z + 4.2), (22, z + 4.4), (22, z + 138), (20.4, z + 139.2), (22, z + 140.4), (22, z + 154.2), (20.2, z + 156), (0, z + 156)], 18, 40), light="vx")
    p.add("metal_dark", tube(bend([(u, v + 14, z + 104), (u, v + 146, z + 104), (u, v + 146, z + 86)], 11, 3), 11, seg=12), tube([(u, v + 12, z + 151), (u, v + 76, z + 165)], 4, seg=6), light="vx"); p.add("gap_dark", disc(u, v + 146, 8, z + 85.7, 10).flip(), light="vx")


def soap(p, u, v=52, z=TOP):
    """Black pump of a soap dispenser whose bottle hangs under the stone."""
    p.add("metal_dark", lathe(u, v, [(20, z + .2), (20, z + 3), (14, z + 5), (14, z + 58), (11, z + 61), (6, z + 62), (6, z + 74), (10, z + 75), (10, z + 84), (0, z + 86)], 12, 40), tube([(u, v, z + 80), (u, v + 84, z + 74)], 4.6, seg=6), light="vx")


def trap(p, u, v):
    """Black bottle trap between basin and wall, two stop valves beside it."""
    p.add("metal_dark", lathe(u, v, [(0, 500), (28, 500), (33, 506), (33, 586), (31, 590), (17, 592), (17, 668)], 12, 40), tube([(u, v - 15, 570), (u, 4, 570)], 16, seg=10), on(dot(u, 0, 32, 14), 570, 9, bevel=2), light="vx")
    p.add("metal_dark", *[on(dot(u + d, 0, 20, 10), 570, 9, bevel=2) for d in (-92, 92)], *[tube(bend([(u + d, 9, 570), (u + d, 52, 570), (u + d, 56, 668)], 20, 2), 6, seg=6) for d in (-92, 92)], light="vx")


def vanity(tag, L, D, us, place, joint=None):
    """Stone block from wall to wall with the front edge 180 high, free of the floor; oak shelf below it on bronze blades. us = middles of the basins, joint = place of a butt joint in the stone."""
    p = Part(f"TOI_{tag}_VANITY", id=f"{tag}-VANITY", coll="FURNITURE", stand_in=True, note="stone vanity, three under-mounted basins 540 x 372, single-lever mixers, oak shelf"); v = 274; cuts = [0, L] if joint is None else [0, joint, L]
    for i, (a, b) in enumerate(zip(cuts, cuts[1:])):
        a += .6 * (i > 0); b -= .6 * (i < len(cuts) - 2); s = sbox(a, 0, b, D - 2)
        for u in us: s = s.difference(Polygon(oval(u, v, 271.6, 187.6)))
        p.add("stone_top", flat(s, TOP).shift_uv(tag, i), light="lm"); p.add("stone_top", sweep([(a, D - 20), (b, D - 20)], [(18, TOP), (20, TOP - 2), (20, TOP - APRON + 2), (18, TOP - APRON), (0, TOP - APRON)], caps=False, key=(tag, i)), light="lm")
    p.add("stone_top", *[skin([[(x, y, z) for x, y in oval(u, v, 270 + d, 186 + d)] for d, z in ((1.6, TOP), (0, TOP - 1.6), (0, 829))], True, 50).flip() for u in us], light="vx")
    p.add("metal_dark", flat(sbox(2, 2, L - 2, D - 20), TOP - APRON + 1, up=False, uv="local"), light="lm")
    for u in us: basin(p, u, v); tap(p, u); trap(p, u, v)
    zs = 352; mids = [(a + b) / 2 for a, b in zip(us, us[1:])]; p.add("oak_smoked", box(2, 16, zs - 30, L - 2, 436, zs, bevel=2, skip="EWN", grain="x", key=tag))
    p.add("bronze", *[box(m - 4, 70, zs + .3, m + 4, 418, TOP - APRON, bevel=1, skip="TB") for m in mids], *[box(m - 4, 70, zs - 42, m + 4, 418, zs - 30.3, bevel=1, skip="T") for m in mids])
    p.add("bronze", box(6, .5, 652, L - 6, 16, 667, bevel=1, skip="NB")); p.add("glow_30", flat(sbox(8, 3, L - 8, 14), 652, up=False), light="none")
    return [p.at(*place), lamp(f"TOI_{tag}_SHELF_LIGHT", L / 2, 9, 647, .17 * L, 3000, place, (0, .25, -1), (L - 30, 10))]


def ledge(n, u0, u1, z, lm, place, depth=108):
    """Stone ledge on the wall; the line of light under it is hidden from the eye and washes the tiles."""
    p = Part(n); p.add("stone_top", box(u0, .4, z, u1, depth, z + 20, bevel=1.8, skip="N", grain="x", key=n)); p.add("bronze", box(u0 + 5, 3, z - 11, u1 - 5, 20, z - .2, bevel=.8, skip="TB")); p.add("glow_30", flat(sbox(u0 + 6, 4, u1 - 6, 19), z - 10, up=False), light="none")
    return [p.at(*place), lamp(n + "_LIGHT", (u0 + u1) / 2, 11.5, z - 15, lm, 3000, place, (0, .2, -1), (u1 - u0 - 20, 12))]


# ------------------------------------------------------------------ small things
def roll(u, v, z, r=33, L=190, deg=0, key=0, seg=12, rows=7, back=True, lip=1.9):
    """Rolled hand towel lying on v, its spiral end to the front; back=True closes the other end, which the mirror shows; lip = angle of the loose end."""
    turn = 10.5; j = np.arange(seg + 1) / seg; a = j * 2 * math.pi + lip; q = lambda rad, y: np.c_[rad * np.cos(a), np.broadcast_to(y, a.shape), rad * np.sin(a)]; rad = r - turn * j; g = [q(rad, -L / 2), q(rad, L / 2 - 7)]
    if back: g = [q(rad * 0 + .6, -L / 2 + 9), q(rad * .55, -L / 2 + 1)] + g
    for i in range(rows): k = i / 4 + j; g.append(q(rad * 0 + .6 if i == rows - 1 else np.maximum(r - 1.6 - turn * k, .6), L / 2 - 1.5 + 4.2 * np.cos(2 * math.pi * (k - .35)) + 5 * np.minimum(1, k / 2)))
    m = skin([[tuple(h) for h in G] for G in g], False, 50, key=("towel", key)); c, s = math.cos(lip), math.sin(lip)
    e = [(r * c, -L / 2, r * s), (r * c, L / 2 - 7, r * s), ((r - turn) * c, L / 2 - 7, (r - turn) * s), ((r - turn) * c, -L / 2, (r - turn) * s)]; e = skin([e[:2], [e[3], e[2]]], False, 0, ref=(s, 0, -c))
    return join([m, e]).tint(TERRY).vary(.02, key).turn(deg, (0, 0)).move(u, v, z + r)


def towels(p, u, v, z, layers, key, r=33, **k):
    """Pile of rolled towels, layers = how many lie in each layer."""
    g = rng("towels", key)
    for i, n in enumerate(layers): p.add("fabric_sand", *[roll(u + (c - (n - 1) / 2) * 2.05 * r, v + g.uniform(-5, 5), z + i * 1.74 * r, r, 190 + g.uniform(-4, 4), g.uniform(-2, 2), (key, i, c), **k) for c in range(n)], light="vx")


def folded(p, u, v, z, n, key, w=300, d=205, h=23):
    """Stack of folded hand towels, the fold to the front."""
    g = rng("folded", key)
    for i in range(n): a, b = w / 2 + g.uniform(-8, 4), d / 2 + g.uniform(-7, 3); p.add("fabric_sand", prism(poly(rrect(-a, -b, a, b, 12, 2)), z + i * h + .3, z + (i + 1) * h, bevel=10.5, skip="B" if i else "", key=(key, i)).tint(TERRY).vary(.05, key, i).turn(g.uniform(-2.4, 2.4), (0, 0)).move(u + g.uniform(-5, 5), v + g.uniform(-4, 4)), light="vx")


def tray(p, u, v, w=330, d=226, z=TOP, deg=0):
    """Bronze tray with a fine raised edge."""
    o = poly(rrect(-w / 2, -d / 2, w / 2, d / 2, 16, 3)); i = poly(rrect(-w / 2 + 4, -d / 2 + 4, w / 2 - 4, d / 2 - 4, 12, 3)); p.add("bronze", *[m.turn(deg, (0, 0)).move(u, v) for m in (prism(o.difference(i), z + .4, z + 20, bevel=1.2), flat(i, z + 5))], light="vx")


def tissues(p, u, v, z=TOP, deg=0):
    """Tissue box: oak cube with a slot; the next tissue stands out of it and falls forward in soft folds."""
    b = prism(poly(rrect(-66, -66, 66, 66, 7, 2)).difference(poly(rrect(-38, -9, 38, 9, 8, 2))), z + .4, z + 128, bevel=2); rows = []
    for f, w, a, y, h in ((0, 23, 2, 0, 0), (.16, 26, 5, -3, 20), (.34, 31, 8, -5, 42), (.52, 37, 10, -2, 61), (.7, 44, 11, 9, 74), (.86, 50, 10, 24, 77), (1, 53, 8, 39, 71)):
        rows.append([(w * k + 9 * f * f, y + a * math.sin(k * 4.6 + .6 + f) - 14 * f * f * k * k, z + 116 + h * (1 - .46 * abs(k + .3) ** 1.6) + 4 * f * math.sin(k * 7.4 + 1.1)) for k in np.linspace(-1, 1, 13)])
    s = lambda m: m.turn(deg, (0, 0)).move(u, v); p.add("oak_smoked", s(b), light="vx"); p.add("gap_dark", s(flat(sbox(-40, -11, 40, 11), z + 112)), light="vx"); p.add("paper", *[s(m) for m in both(skin(rows, False, 70, ref=(0, 1, 0)), 2.4)], light="vx")


def diffuser(p, u, v, z=TOP, key=0):
    """Scent bottle with reeds."""
    p.add("bronze", lathe(u, v, [(27, z + .3), (29, z + 3), (29, z + 62), (26, z + 68), (10, z + 71), (10, z + 82), (7, z + 82), (7, z + 76)], 16, 40), light="vx"); g = rng("reed", key)
    for i in range(6): a = i * 1.05 + g.uniform(-.2, .2); t = g.uniform(.16, .27); p.add("oak_light", tube([(u - 3 * math.cos(a), v - 3 * math.sin(a), z + 72), (u + 190 * t * math.cos(a), v + 190 * t * math.sin(a), z + 72 + g.uniform(150, 172))], 1.5, seg=4), light="vx")


def vase(p, u, v, key, to, z=TOP):
    """Small vase of pale clay with two cut twigs."""
    p.add("paper", lathe(u, v, [(23, z + .3), (26, z + 2.5), (40, z + 36), (45.5, z + 66), (41, z + 99), (26, z + 124), (17, z + 136), (16.5, z + 143), (18.5, z + 151), (16.5, z + 152.5), (13.5, z + 146), (12.5, z + 128)], 20, 45, key=key).tint(CLAY), light="vx"); p.add("gap_dark", disc(u, v, 13, z + 129, 12), light="vx")
    for i, (dx, dy, dz, n, L) in enumerate(to):
        b, l = stem(u, v, z + 130, (key, i), (dx, dy, dz), n, L); p.add("bark", b, light="vx")
        for c in range(3): p.add("leaf_" + "abc"[c], *l[c::3], light="vx")


def basket(p, u, v, z, r=146, h=212):
    """Round felt basket for used towels."""
    p.add("felt_grey", lathe(u, v, [(r - 14, z + .4), (r - 6, z + 5), (r, z + h * .5), (r + 2, z + h - 3), (r - 2, z + h), (r - 8, z + h - 4), (r - 14, z + 9), (0, z + 8)], 24, 40), light="vx")
    p.add("bronze", *[tube(bend([(u + s * (r + 3), v - 34, z + h - 34), (u + s * (r + 20), v - 34, z + h + 4), (u + s * (r + 20), v + 34, z + h + 4), (u + s * (r + 3), v + 34, z + h - 34)], 14, 2), 3.5, seg=5) for s in (-1, 1)], light="vx")


def mirror(n, x0, x1, z0, z1, place, r=120, lm=300):
    """Rounded mirror in a thin bronze frame, 30 off the wall, with a light line behind its rim."""
    p = Part(n, stand_in=True, note=f"backlit mirror in a bronze frame, {x1 - x0:.0f} x {z1 - z0:.0f}"); ring = lambda d: poly(rrect(x0 + d, z0 + d, x1 - d, z1 - d, r - d, 7)); edge = lambda d, y: [(a, y, b) for a, b in rrect(x0 + d, z0 + d, x1 - d, z1 - d, r - d, 7)]; e = 46
    p.add("bronze", skin([edge(*q) for q in ((0, 30), (0, 49.6), (1.4, 51), (5.5, 51), (5.5, 47.5))], True, 35, key=n), on(ring(3), 0, .5, back=32, bevel=0, skip="RB").flip(), light="vx")
    p.add("mirror", on(ring(5), 0, .5, back=48, bevel=0, skip="RB"), light="none"); p.add("glow_35", on(ring(e), 0, 11, back=7, bevel=0, skip="TB"), light="none"); p.add("metal_dark", on(ring(e + 2), 0, 31, back=.5, bevel=0, skip="TB"), light="vx")
    xm, zm, w, h = (x0 + x1) / 2, (z0 + z1) / 2, x1 - x0, z1 - z0; out = [p.at(*place)]
    for k, u, z, a, s, al in (("L", x0 + e - 5, zm, (-1, 0, 0), h - 1.5 * r, (0, 0, 1)), ("R", x1 - e + 5, zm, (1, 0, 0), h - 1.5 * r, (0, 0, 1)), ("B", xm, z0 + e - 5, (0, 0, -1), w - 1.5 * r, (1, 0, 0)), ("T", xm, z1 - e + 5, (0, 0, 1), w - 1.5 * r, (1, 0, 0))):
        out.append(lamp(f"{n}_LIGHT_{k}", u, 13, z, lm * s / 1000, 3500, place, a, (s, 10), al))
    return out


# ------------------------------------------------------------------ cubicles
def dee(w, b, s, f, z, rc=0, kb=1.0, n=2.25, seg=20):
    """Outline seen from above: back at b (kb of the width w, corners rounded by rc), widest at s, round front at f."""
    t = np.linspace(0, math.pi, seg + 1); c, q = np.cos(t), np.maximum(np.sin(t), 0); k = [(kb * w - rc, b), (kb * w - rc * .3, b + rc * .3), (kb * w, b + rc)] if rc else [(kb * w, b)]
    return [(x, y, z) for x, y in k] + [(float(w * np.sign(a) * abs(a) ** (2 / n)), float(s + (f - s) * e ** (2 / n)), z) for a, e in zip(c, q)] + [(-x, y, z) for x, y in k[::-1]]


def wc(p, place):
    """Wall-hung WC, 364 x 584, seat and lid shut, flush plate above it."""
    R = [(86, .5, 4, 14, 93), (128, .5, 60, 200, 123), (149, .5, 124, 334, 174), (163, .5, 180, 440, 234), (173, .5, 218, 522, 298), (179.5, .5, 240, 570, 352), (182, .5, 248, 584, 390), (181, .5, 248, 583, 399), (176, .5, 246, 578, 403)]; q = Part("_wc"); xy = lambda r: Polygon([(x, y) for x, y, _ in r])
    q.add("ceramic", skin([dee(*r) for r in R], True, 45), flat(xy(dee(*R[-1])), 403, uv="local"), light="vx"); lid = lambda d, z: dee(180 - d, 84 + d, 262, 582 - d, z, rc=26 - d * .3, kb=.955)
    q.add("ceramic", skin([lid(*k) for k in ((2, 405.6), (1, 407), (1, 418.6), (2.4, 420))], True, 45), light="vx")
    q.add("ceramic", skin([lid(*k) for k in ((3, 422.4), (0, 426), (0, 433), (4, 439), (16, 443), (58, 446.5))], True, 42), flat(xy(lid(58, 0)), 446.5, uv="local"), light="vx")
    q.add("steel", *[tube([(k * 76 - 19, 66, 418), (k * 76 + 19, 66, 418)], 9.5, seg=8) for k in (-1, 1)], light="vx")
    q.add("bronze", on(plate(-123, 0, 123, 164, 7, 3), 1000, 9, bevel=1.5), on(plate(-114, 9, 36, 155, 4), 1000, 2.6, back=8.9), on(plate(39, 9, 114, 155, 4), 1000, 2.6, back=8.9), light="vx"); p.items += q.at(*place).items


def fittings(n, place):
    """What belongs around a WC: paper roll in its holder, hand shower with hose and valve, brush, floor drain."""
    p = Part(n, stand_in=True, note="paper holder, health faucet with valve, brush, floor drain"); u, z, w = -339, 720, 362                                               # holder as drawn, 150 wide; hand shower over the drawn floor drain
    p.add("bronze", on(plate(u - 75, 0, u + 75, 46, 3), z + 38, 6), box(u - 73, 4, z + 78.5, u + 73, 104, z + 82, bevel=1, skip="N"), box(u + 68, 5.8, z + 14, u + 72, 74, z + 78.3, bevel=1, skip="NT"), tube([(u - 60, 58, z + 24), (u + 69, 58, z + 24)], 8, seg=8), light="vx")
    R = np.array([[0, 0, 1], [0, 1, 0], [-1, 0, 0.]]); lie = lambda m: m._rot(R, np.zeros(3)).move(u - 2, 58, z + 24)
    p.add("paper", lie(lathe(0, 0, [(21, -50), (53, -50), (54, -48), (54, 48), (53, 50), (21, 50)], 18, 40)), sweep([(u - 52, 111.5), (u + 48, 111.5)], [(0, z + 30), (.5, z - 10), (-1.5, z - 52)], caps=False), light="vx"); p.add("paper", lie(lathe(0, 0, [(21, -50), (21, 50)], 12, 40).flip()).tint((.5, .38, .27)), light="vx")
    p.add("metal_dark", on(plate(w - 21, 0, w + 21, 62, 5), 640, 8, bevel=1.5), box(w - 13, 8, 655, w + 13, 30, 684, bevel=3, skip="N"), tube([(w, 34, 612), (w, 31, 690), (w, 38, 722)], 9.5, seg=8), cyl(w, 47, 17, 0, 24, bevel=3, seg=12, skip="").tilt(62, "x", (w, 47, 12)).move(0, 0, 722), light="vx")
    p.add("metal_dark", on(dot(w - 74, 0, 24, 14), 470, 7, bevel=1.5), tube([(w - 74, 6, 470), (w - 74, 46, 470)], 10, seg=8), box(w - 81, 46, 466, w - 67, 62, 474, bevel=2, skip="N"), light="vx")
    p.add("steel", tube([(w - 74, 46, 462), (w - 75, 47, 400), (w - 76, 49, 318), *[(w - 38 - 38 * math.cos(a), 50, 300 - 42 * math.sin(a)) for a in np.linspace(.15, math.pi - .15, 7)], (w + 1, 50, 330), (w + 3, 46, 440), (w, 36, 612)], 6, seg=6), light="vx"); drain(p, w, 69)
    x, y = u + 96, 66; p.add("bronze", lathe(x, y, [(43, .3), (44, 2), (44, 297), (41.5, 300), (36, 300), (36, 306), (34, 308), (0, 308)], 18, 40), tube([(x, y, 306), (x, y, 402)], 6, seg=8), light="vx"); return p.at(*place)


def door(n, a, b, f, g):
    """Door leaf of a cubicle, shut, outside face f, inside face g: three hinges on the west, pull on both sides, indicator outside, thumb turn, latch and hook inside."""
    d = Part(n, coll="FURNITURE", move=hinge(a + 1, g + 7, "E", "S", open=0.0, name="Cubicle door")); l, m = a + 2.5, b - 2.5; u, c, z = m - 62, (l + m) / 2, 1052; lam(d, l, f, Z0 + 4, m, g, ZR - 4)
    for h in HINGES: d.add("bronze", tube([(a + 1, g + 7, h - 38), (a + 1, g + 7, h + 38)], 6.5, seg=8), box(l + 1, g + .2, h - 34, l + 52, g + 4, h + 34, bevel=1, skip="N"), light="vx")
    O = lambda q: q.turn("N").move(u, f); S = lambda q, x=u: q.move(x, g); pull = lambda y, s: tube(bend([(u, y - s, 1108), (u, y + s * 39, 1108), (u, y + s * 39, 1342), (u, y - s, 1342)], 9, 2), 6.5, seg=8)
    d.add("bronze", pull(f, -1), *[O(on(dot(0, 0, 12), h, 3)) for h in (1108, 1342)], O(on(dot(0, 0, 26, 18), z, 5, bevel=1.5)), light="vx"); d.add("plastic_white", O(on(poly([*arc(0, 0, 17, 200, 340, 6), *arc(0, 0, 9.5, 340, 200, 6)]), z, .6, back=4.9, bevel=0, skip="RB")), light="vx"); d.add("gap_dark", O(on(plate(-7, -1.2, 7, 1.2, 1, 1), z, .5, back=4.9, bevel=0, skip="RB")), light="vx")
    d.add("bronze", pull(g, 1), S(on(dot(0, 0, 26, 18), z, 7, bevel=1.5)), S(box(-6, 7, z - 24, 6, 27, z + 24, bevel=3, skip="N")), box(m - 96, g + .2, z - 74, m - 20, g + 15, z - 46, bevel=2, skip="N"), light="vx")
    d.add("bronze", *[S(q, c) for q in (on(dot(0, 0, 19, 14), 1660, 5, bevel=1.5), tube(bend([(0, 4, 1660), (0, 40, 1660), (0, 56, 1684)], 14, 2), 5.5, seg=8), tube([(0, 4, 1648), (0, 24, 1632)], 5, seg=6))], light="vx"); return d


HINGES = (330, 1060, 1790)


def cubicle(tag, k, free, spare=False):
    """Cubicle k with the front panels, door leaf and long panels where the drawing has them. The second one carries the long panels. free = no wall behind the last panel."""
    r = pl.furn_rect(f"{tag}-WC{k}"); n = f"TOI_{tag}_WC{k}"; place = (pl.FURN[f"{tag}-WC{k}"]["wc_center"][0], r[3], "N"); first = k == 1; x0, x1 = (r[0], PANELS[0]) if first else (PANELS[0] + T, PANELS[1]); a, b = LEAVES[k - 1]; y0, yb = r[1], r[3]; f, g = y0 + 5, y0 + 5 + T; m = f + T / 2
    p = Part(n, id=f"{tag}-WC{k}", coll="FURNITURE", stand_in=True, note="cubicle of compact laminate with wall-hung WC 364 x 584, flush plate 246 x 164"); lam(p, x0 + (6 if first else 2), f, Z0, a, g, ZR - .3, skip="WT" if first else "T"); lam(p, b, f, Z0, x1 - 2, g, ZR - .3, skip="T")
    p.add("bronze", box(x0 if first else r[0], y0, ZR, x1 if first else r[2] - 1, y0 + 30, Z1, bevel=1.5, skip="EW" if first else "W", grain="x"), light="vx"); feet = [(a - 41, m), (b + 41, m)]
    if first: p.add("bronze", box(x0, f - 2.5, Z0 + 2, x0 + 12, g + 2.5, ZR - .3, bevel=1, skip="WT"), light="vx")
    else:
        for i, d in enumerate(PANELS): lam(p, d, f, Z0, d + T, yb - 6, ZR - .3, skip="S"); p.add("bronze", box(d - 2.5, yb - 22, Z0 + 2, d + T + (2.5 if free or not i else 1), yb, ZR - 3, bevel=1, skip="S"), light="vx"); feet += [(d + T / 2, m), (d + T / 2, yb - 120)]
    p.add("bronze", *[box(a - 50, g + .2, z - 34, a - 3, g + 4, z + 34, bevel=1, skip="N") for z in HINGES], light="vx"); p.add("steel", *[cyl(x, y, 13, 5, Z0 + .5, bevel=1, seg=10, skip="TB") for x, y in feet], *[cyl(x, y, 25, .2, 5.5, bevel=1.5, seg=12) for x, y in feet], light="vx"); wc(p, place)
    out = [p, fittings(n + "_FITTINGS", place), door(n + "_DOOR", a, b, f, g), *ledge(n + "_LEDGE", place[0] - x1 + 4, place[0] - x0 - 4, 1236, 250, place)]
    if spare: q = Part(n + "_SPARE_ROLL"); q.add("paper", lathe(0, 54, [(53, .3), (54, 2), (54, 98), (53, 100), (21, 100), (21, 60)], 18, 40), light="vx"); q.add("gap_dark", disc(0, 54, 21, 61, 12), light="vx"); out.append(q.at(*world(spare, 0, *place), "N", 1256))
    return out


def top_light(tag, lm):
    """Line of light on top of the cubicles, behind the head rail: it shines on the ceiling, the eye sees only the glow."""
    a = pl.furn_rect(f"{tag}-WC1"); x0, x1, y = a[0] + 8, PANELS[1] + T - 2, a[1] + 31; n = f"TOI_{tag}_TOP_LIGHT"; p = Part(n).add("bronze", box(x0, y, 2023, x1, y + 24, 2043, bevel=1, skip="NT"), light="vx")
    return [p.add("glow_30", flat(sbox(x0 + 2, y + 2, x1 - 2, y + 22), 2042.5), light="none"), Lamp(n + "_LAMP", "area", ((x0 + x1) / 2, y + 12, 2048), lm, 3000, aim=(0, 0, 1), size=(x1 - x0 - 10, 18))]


def duct(n, id, faces, panel):
    """Tiled service duct. faces = walls that the room sees; panel = (p0, p1, a, b, za, zb) the flush access panel in one of them."""
    p = Part(n, id=id, coll="FURNITURE", note="tiled duct with flush access panel"); p0, p1, a, b, za, zb = panel; e = np.array(p1, float) - p0; e /= np.linalg.norm(e); o = np.array([-e[1], e[0]]); at = lambda s, back=0: tuple(np.array(p0) + e * s - o * back)
    for q0, q1, holes in faces: p.add("tile_wall", wall(q0, q1, 0, HC + 2, holes=holes + ([(a, b, za, zb)] if (q0, q1) == (p0, p1) else []), uv="world"), light="lm")
    p.add("tile_wall", wall(at(a + 2.5), at(b - 2.5), za + 2.5, zb - 2.5, uv="world"), light="lm"); p.add("gap_dark", wall(at(a - 3, 6), at(b + 3, 6), za - 3, zb + 3, holes=[(9, b - a - 3, za + 6, zb - 6)], uv="local"), light="vx")
    p.add("bronze", *[upright(dot(30, 0, 8.5), at(b - 62), at(b - 61), z, 1.6, bevel=.5) for z in (za + 70, zb - 70)], light="vx"); p.add("gap_dark", *[upright(sbox(26.5, -1, 33.5, 1), at(b - 62), at(b - 61), z, .3, bevel=0, back=1.7, skip="RB") for z in (za + 70, zb - 70)], light="vx"); return p


# ------------------------------------------------------------------ urinals, paper towels, pictures
def urinals():
    """Three ceramic bowls, 336 x 266, upper edge 1100, sensor plates above them, laminate screens between them where the drawing shows them."""
    p = Part("TOI_M_URINALS", id="M-URINALS", coll="FURNITURE", stand_in=True, note="three urinals 336 x 266 x 570 with two laminate screens"); 
    yr = lambda z: 92 + 174 * np.sin(np.clip((1070 - z) / 424, 0, 1) * math.pi / 2) ** .9; rows = []; yb = 46                # front line: 92 off the wall at the top, 266 at the bottom
    def add(w, h, zc, e, y, dip=0): x, z = oval(0, zc, w, h, e, 40).T; rows.append(np.c_[x, y(yr(z)), z - dip * np.clip((zc - z) / h, 0, 1) ** 2])
    add(168, 285, 815, 3.2, lambda q: q * 0); add(171, 274, 821, 3.0, lambda q: q * .45); add(159, 231, 856, 2.5, lambda q: q - 9); add(151, 222, 857, 2.4, lambda q: q); add(140, 211, 858, 2.35, lambda q: q - 3)
    add(132, 203, 858, 2.3, lambda q: yb + (q - yb) * .8, 16); add(120, 190, 859, 2.25, lambda q: yb + (q - yb) * .46, 36); add(94, 160, 864, 2.15, lambda q: yb + (q - yb) * .17, 38); add(54, 104, 872, 2, lambda q: yb + (q - yb) * .03); add(.5, .5, 880, 2, lambda q: q * 0 + yb)
    bowl = skin(rows, True, 48, ref=(0, 1, .2)); z = 639; y = NORTH_M
    for x, _ in pl.FURN["M-URINALS"]["centers"]:
        q = Part("_u"); q.add("ceramic", bowl.copy(), light="vx"); q.add("steel", cyl(0, 148, 24, z, z + 6, bevel=2, seg=16), light="vx"); q.add("gap_dark", *[disc(14 * math.cos(a), 148 + 14 * math.sin(a), 2.6, z + 6.3, 6) for a in np.linspace(0, 2 * math.pi, 7, endpoint=False)], light="vx")
        q.add("bronze", on(plate(-42, 0, 42, 118, 6), 1168, 7, bevel=1.5), light="vx"); q.add("glass_black", on(dot(0, 66, 13, 16), 1168, 1, back=7, bevel=.4), light="none"); q.add("steel", on(dot(0, 28, 9), 1168, 2.5, back=7, bevel=.8), light="vx"); p.items += q.at(x, y, "S").items
    for x in (911, 1712): lam(p, x - 12, y + 4, 460, x + 12, y + 399, 1312); p.add("bronze", *[box(x - 19, y, h - 24, x + 19, y + 42, h + 24, bevel=1.5, skip="N") for h in (590, 1180)], light="vx")
    d = Part("TOI_M_FLOOR_DRAINS")
    for x in (223, 1063, 1866): drain(d, x, y + 62)
    return [p, d, *ledge("TOI_M_URINAL_LEDGE", WEST + .5, pl.WALLS["NB5"][2] - 40, 1330, 950, (0, y, "S"))]


def paper_unit(n, place):
    """Flat wall unit, 38 deep: paper towels above, waste flap below."""
    p = Part(n, stand_in=True, note="flat wall unit for paper towels and waste, 300 x 1010 x 38"); w = 150; p.add("bronze", on(plate(-w, 0, w, 1010, 5).difference(plate(-112, 604, 112, 634, 8)).difference(plate(-106, 150, 106, 380, 6)), 560, 38, bevel=1.5)); p.add("gap_dark", on(plate(-116, 600, 116, 638, 8), 560, .5, back=12, bevel=0, skip="RB"), on(plate(-110, 146, 110, 384, 6), 560, .5, back=14, bevel=0, skip="RB"), light="vx")
    p.add("bronze_brushed", on(plate(-103, 153, 103, 377, 5), 560, 14, back=19, bevel=1.5), light="vx"); q = skin([[(x, y, z) for x in np.linspace(-98, 98, 4)] for y, z in ((15, 1186), (30, 1180), (40, 1170), (42.5, 1156), (43.5, 1130), (42, 1100))], False, 60, ref=(0, 1, 0)); p.add("paper", *both(q), light="vx"); return p.at(*place)


def picture_frame(n, place, art, w, h, z, crop=None):
    """Framed print, 32 deep. crop = part of the picture (u0, v0, u1, v1)."""
    p = Part(n); o = sbox(-w / 2, 0, w / 2, h); i = sbox(-w / 2 + 9, 9, w / 2 - 9, h - 9); p.add("oak_smoked", on(o.difference(i), z, 32, bevel=1.5), light="vx"); m = picture((-w / 2 + 9, 0), (w / 2 - 9, 0), z + 9, z + h - 9).move(0, 20)
    if crop: a = np.array(crop); m.UV = a[:2] + m.UV * (a[2:] - a[:2])
    p.add(art, m); return p.at(*place)


def bed(tag, room):
    """Dark ground 1.5 under the floor tiles: without it one looks through the open joints into the light below the building."""
    free = pl.ROOMS[room].difference(unary_union([sbox(*w[:4]) for w in pl.WALLS.values()])); free = max(polys(free), key=lambda a: a.area).buffer(3, join_style=2)
    return Part(f"TOI_{tag}_FLOOR_BED").add("gap_dark", flat(free, -1.5, uv="local"), light="none")


def wall_lamp(n, place, z=1270, h=680):
    """Slim wall lamp: an opal tube between two bronze caps on a narrow plate, 62 deep."""
    p = Part(n, stand_in=True, note=f"wall lamp, {h} high").add("bronze", on(plate(-24, 0, 24, h, 4, 1), z, 8, bevel=1.5), *[box(-7, 8, c - 9, 7, 30, c + 9, bevel=1, skip="NS") for c in (z + 30, z + h - 30)], light="vx"); a, b = z + 42, z + h - 42; y = 44
    p.add("bronze", cyl(0, y, 18, z + 14, a, bevel=1.5, seg=14, skip=""), cyl(0, y, 18, b, z + h - 14, bevel=1.5, seg=14, skip=""), light="vx"); p.add("glow_30", lathe(0, y, [(15, a), (15, b)], 14, 60), light="none")
    L = lambda k, u, v, lm, aim: lamp(f"{n}_{k}", u, v, (a + b) / 2, lm, 3000, place, aim, (b - a - 10, 22), (0, 0, 1)); return [p.at(*place), L("FRONT", 0, y + 20, 240, (0, 1, 0)), L("LEFT", -20, y, 170, (-1, -.45, 0)), L("RIGHT", 20, y, 170, (1, -.45, 0))]


def joints(n, spots):
    """Grout lines between the large wall tiles, 1.6 wide; spots = (x, y, side to which the wall looks)."""
    return Part(n).add("paint_plain", *[wall((-.8, .35), (.8, .35), 1, HC, uv="local").tint(.42).turn(f, (0, 0)).move(x, y) for x, y, f in spots], light="vx")


# ------------------------------------------------------------------ the two rooms
def female():
    r = pl.furn_rect("F-VANITY"); at = (r[0], r[1], "S"); us = [c[0] - r[0] for c in pl.FURN["F-VANITY"]["basin_centers"]]; m1, m2 = (us[0] + us[1]) / 2, (us[1] + us[2]) / 2; out = vanity("F", r[2] - r[0], r[3] - r[1], us, at, joint=m1)
    for k, (a, b) in enumerate(((474, 1269), (1579, 2374), (2638, 3433))): out += mirror(f"TOI_F_MIRROR_{k + 1}", a - r[0], b - r[0], 1000, 2060, at)
    p = Part("TOI_F_VANITY_THINGS")
    for u in us: soap(p, u + 128)
    tray(p, m1 + 8, 262, deg=-3); towels(p, m1 + 8, 262, TOP + 5.4, (4, 3), "f1", 31, rows=8); vase(p, m2 - 62, 150, "f", ((70, 20, 250, 9, 62), (-85, 5, 190, 7, 56))); tissues(p, m2 + 78, 205, deg=7); diffuser(p, 178, 170, key=1)
    towels(p, 470, 236, 352.3, (4, 3), "f2", 34, seg=13, rows=6, back=False, lip=-1.3); folded(p, 1585, 236, 352.3, 4, "f"); basket(p, 3196, 226, 352); out.append(p.at(*at))
    out += cubicle("F", 1, False, spare=-250) + cubicle("F", 2, False) + top_light("F", 1300); d = pl.furn_rect("F-DUCT"); out.append(duct("TOI_F_DUCT", "F-DUCT", [((d[2], d[1]), (d[0], d[1]), []), ((d[0], d[1]), (d[0], d[3]), [(8, d[3] - d[1] - 3, Z0 + 6, ZR - 6)])], ((d[2], d[1]), (d[0], d[1]), 40, 327, 300, 860)))
    return out + [paper_unit("TOI_F_PAPER_TOWELS", (EAST_F, 19440, "W")), picture_frame("TOI_F_PICTURE", (WEST, 19848, "E"), "art_3", 620, 820, 1090), bed("F", "FEMALE-TOILET"),
                  joints("TOI_F_TILE_JOINTS", [(1424, r[1], "S"), (2506, r[1], "S"), (WEST, 19248, "E"), (WEST, 20448, "E"), (EAST_F, 19648, "W")])]


def male():
    r = pl.furn_rect("M-VANITY"); at = (r[2], r[1], "W"); L = r[3] - r[1]; us = [c[1] - r[1] for c in pl.FURN["M-VANITY"]["basin_centers"]]; m1, m2 = (us[0] + us[1]) / 2, (us[1] + us[2]) / 2; out = vanity("M", L, r[2] - r[0], us, at) + mirror("TOI_M_MIRROR", 84, L - 84, 1000, 2060, at); p = Part("TOI_M_VANITY_THINGS")
    for u in us: soap(p, u + 128)
    vase(p, m1 - 18, 140, "m", ((-60, 30, 260, 9, 60), (80, 0, 180, 7, 58))); tray(p, m2, 148, 156, 222, deg=2); towels(p, m2, 148, TOP + 5.4, (2, 1), "m1", 32, rows=8); diffuser(p, L - 76, 150, key=2)
    folded(p, 560, 232, 352.3, 5, "m", 272, 196); basket(p, 2106, 226, 352); out.append(p.at(*at)); d = pl.furn_rect("M-DUCT")
    out += cubicle("M", 1, True) + cubicle("M", 2, True, spare=-230) + top_light("M", 2200) + urinals() + [duct("TOI_M_DUCT", "M-DUCT", [((d[0], d[1]), (d[0], d[3]), []), ((d[0], d[3]), (d[2], d[3]), [])], ((d[0], d[1]), (d[0], d[3]), 300, 700, 300, 900))]
    return out + [paper_unit("TOI_M_PAPER_TOWELS", (3400, SOUTH_M, "N")), picture_frame("TOI_M_PICTURE", (2680, SOUTH_M, "N"), "art_2", 620, 820, 1090, (.1, .05, .6, .95)), bed("M", "MALE-TOILET"),
                  *wall_lamp("TOI_M_WALL_LAMP", (WEST, 22980, "E")), joints("TOI_M_TILE_JOINTS", [(911, NORTH_M, "S"), (1712, NORTH_M, "S"), (WEST, 22380, "E"), (WEST, 23580, "E"), (3120, SOUTH_M, "N")])]


def build(): return female() + male()
