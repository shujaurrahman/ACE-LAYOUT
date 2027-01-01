"""MEETING-01 (round table, four seats) and MEETING-02 (six seats, wall screen).

Both rooms have a wall of wool felt on the west side: full-height boards with cut grooves that gather at every second joint. Room 1 is
light and has a round table on a ribbed foot and a picture, room 2 is darker and has a long table, a screen with a video bar and a glass
board to write on. Drawn pieces carry their plan_id and stand exactly in the drawn rectangle."""
import math
import numpy as np
from shapely.geometry import Polygon, box as sbox
from kit import *
from kit import _out, _take
import plan as pl
from cabins import Face, art, cable, disc, drawn, drinks, ground, hollow, made, notebook, plates, skin, slab

CH = pl.ceiling("MEETING-01"); UP = CH + 17; H = 740        # ceiling; how far wall faces run up behind it; table tops
FELT = 22                                                    # front of the felt, measured from the wall line (the contract allows 40)


# ------------------------------------------------------------------ felt wall
def grooves(a, b, n, dense):
    """Places of n - 1 grooves between a and b: close together at one end, wide apart at the other."""
    t = (np.arange(1, n) / n) ** 1.32; return list(a + (b - a) * t) if dense == "L" else list((b - (b - a) * t)[::-1])


def felt(tag, F, mat, fields, tone=1.):
    """Felt boards 18 mm thick with V grooves 9 wide and 8 deep. fields = [(u0, u1, grooves, dense end)], 0 grooves = a smooth board."""
    p = Part(f"{tag}_FELT_WALL", coll="SHELL"); z0, z1 = 64, CH - 10
    for i, (a, b, n, dense) in enumerate(fields):
        a += 2; b -= 2
        if not n: p.add(mat, F.box(a, b, 4, FELT, z0, z1, bevel=2.5, skip="KTB").tint(tone).vary(.03, tag, i), light="lm"); continue
        q = [(a, 4), (a, FELT - 2.5), (a + 2.5, FELT)] + [c for g in grooves(a, b, n, dense) for c in ((g - 4.5, FELT), (g, FELT - 8), (g + 4.5, FELT))] + [(b - 2.5, FELT), (b, FELT - 2.5), (b, 4)]
        p.add(mat, skin([[(*F.at(u, v), z) for u, v in q] for z in (z0, z1)], False, 32, ref=(*F.o, 0), key=(tag, i)).tint(tone).vary(.03, tag, i), light="vx")
    ground(p, F, [fields[0][0]] + [f[1] for f in fields]); return p


# ------------------------------------------------------------------ small things on walls and tables
def control(name, F, u, z=1200):
    """Room control: a dark glass touch panel in a slim bronze frame; only three small lights show that it is awake."""
    p = made(name, "room control, touch panel, 196 x 132"); p.add("bronze", F.box(u - 98, u + 98, .5, 11, z - 66, z + 66, bevel=2)); p.add("glass_black", F.box(u - 93, u + 93, 11.2, 12, z - 61, z + 61, bevel=.4))
    p.add("glow_40", *[F.box(u + d - w, u + d + w, 12.1, 12.3, z - 33, z - 32, bevel=0, skip="KLRTB") for d, w in ((-52, 9), (0, 9), (52, 9))], light="none"); return p


def drum(x, y, zr, n, depth, seg=5, tone=.05, key=None):
    """A ribbed foot that changes its radius: zr = [(height, radius)], n half-round ribs of oak, every one with its own grain."""
    sh = [(t, math.sin(math.pi * t) ** .75) for t in np.linspace(0, 1, seg + 1)[:-1]]; a = np.array([(i + t) / n * 2 * math.pi for i in range(n) for t, _ in sh]); d = np.array([v for _ in range(n) for _, v in sh]); r0 = max(r for _, r in zr)
    m = skin([np.c_[x + (r - depth * (1 - d) * r / r0) * np.cos(a), y + (r - depth * (1 - d) * r / r0) * np.sin(a), np.full(len(a), z)] for z, r in zr], True, 50, True, key=key)
    rib = (np.arange(len(m)) % (n * seg)) // seg; g = rng("drum", key); m.UV = m.UV + (g.random((n, 2)) * 7)[rib][:, None]; m.T = m.T * (1 + tone * (g.random(n) * 2 - 1))[rib][:, None]; return m


def pins(x, y, z, r=21):
    """A round socket lying in a power box: insert, rim, three holes."""
    return [("plastic_black", cyl(x, y, r, z, z + 2.4, bevel=.8, seg=22)), ("gap_dark", join([disc(x + a, y + b, c, z + 2.7, 8) for a, b, c in ((0, -8, 3.2), (-8, 6, 2.6), (8, 6, 2.6))]))]


# ------------------------------------------------------------------ MEETING-01
def room1():
    c = next(c for c in pl.CLAD if c[0] == "meeting" and c[1][1] < 22500); F = Face(*c[1:3]); W = F.L; f = pl.FURN["M1-TABLE"]; (cx, cy), R = f["center"], f["diameter"] / 2; q = np.linspace(2, W - 2, 5); out = [felt("M1", F, "felt_light", [(a, b, 9, "RLRL"[i]) for i, (a, b) in enumerate(zip(q, q[1:]))])]
    p = made("M1_TABLE", f"round meeting table, light oak on a ribbed column, diameter {2 * R:.0f} x {H}", id="M1-TABLE", coll="FURNITURE"); hole = Polygon(circle(cx, cy, 47.5, 40)); up, rim = slab(lambda d: circle(cx, cy, R - d, 88), H, 28, 7, 52, holes=[hole], key="M1")
    p.add("oak_light", up, light="lm"); p.add("oak_light", rim, light="vx")
    p.add("bronze", cyl(cx, cy, 285, 0, 10, bevel=2, seg=72), lathe(cx, cy, [(224, 10), (224, 20), (221, 22), (150, 22)], 56, 35), cyl(cx, cy, 190, H - 40, H - 29, bevel=2, seg=48, skip="T"), light="vx")
    p.add("oak_smoked", drum(cx, cy, [(22, 214), (70, 197), (150, 178), (260, 160), (390, 146), (540, 136), (H - 40, 130)], 30, 9, key="M1"), light="vx")
    p.add("bronze_brushed", lathe(cx, cy, [(47.5, H - .4), (47.5, H + .7), (46.9, H + 1.2), (43.6, H + 1.2), (43, H + .5), (43, H - 4)], 40, 35), light="vx"); p.add("metal_dark", lathe(cx, cy, [(0, H - 58), (43, H - 58), (43, H - 4)], 32, 40).flip(), light="vx"); p.add("steel", disc(cx, cy, 42, H - 57.3, 32), light="vx"); [p.add(m, g, light="vx") for m, g in pins(cx - 13, cy - 8, H - 57.2) + pins(cx + 20, cy + 16, H - 57.2, 11)]; out.append(p)
    lid = made("M1_POWER_LID", "lid of the power box in M1-TABLE, diameter 95", coll="FURNITURE", move=flap((cx, cy - 42, H + 1), (1, 0, 0), -104, name="Power box")); lid.add("bronze", prism(Polygon(circle(cx, cy, 42.4, 40)).difference(sbox(cx - 13, cy + 34, cx + 13, cy + 50)), H - 2.4, H + .9, bevel=.7, skip="")); out.append(lid)
    out += drinks("M1_WATER", cx - 168, cy - 186, H + .3, 65); out += [t.each(lambda m: m.turn(97).move(cx + 302, cy + 66, H + .3)) for t in notebook("M1_NOTEBOOK", "book_c")]
    S = Face((11417, 22428), (c[1][0], 22428)); out.append(art("M1_ART", S, 11417 - 10060, 1500, "art_2", 800, 800, 96)); out.append(control("M1_ROOM_CONTROL", S, 11417 - 11030)); out.append(plates("M1_SOCKETS", F, W - 330, 300, 2, v=FELT)); return out


# ------------------------------------------------------------------ MEETING-02
def room2():
    c = next(c for c in pl.CLAD if c[0] == "meeting" and c[1][1] > 22500); F = Face(*c[1:3]); W = F.L; tx0, ty0, tx1, ty1 = pl.furn_rect("M2-TV"); Y = c[1][1]; a, b = Y - ty1 - 52, Y - ty0 + 52
    out = [felt("M2", F, "felt_grey", [(2, a, 9, "R"), (a, b, 0, ""), (b, W - 2, 9, "L")], .84)]; x0, y0, x1, y1 = pl.furn_rect("M2-TABLE"); cx, cy = (x0 + x1) / 2, (y0 + y1) / 2
    p = drawn("M2_TABLE", "M2-TABLE", "meeting table, smoked oak", H); hole = Polygon(rrect(cx - 125, cy - 55, cx + 125, cy + 55, 7, 3)); inn = Polygon(rrect(cx - 121.5, cy - 51.5, cx + 121.5, cy + 51.5, 4, 3))
    up, rim = slab(lambda d: rrect(x0 + d, y0 + d, x1 - d, y1 - d, max(14 - d, .8), 4), H, 28, 7, 46, holes=[hole], key="M2"); p.add("oak_smoked", up, light="lm"); p.add("oak_smoked", rim, light="vx")
    u = H - 29                                                                                                              # underside: two rails, a cable tray between the legs
    p.add("bronze", *[box(x0 + 330, y - 20, u - 34, x1 - 330, y + 20, u, bevel=1.5, skip="T") for y in (cy - 190, cy + 190)], light="vx"); p.add("metal_dark", box(x0 + 480, cy - 70, u - 64, x1 - 480, cy + 70, u - 62, bevel=0, skip="NSEW"), *[box(x0 + 480, y - 1, u - 63, x1 - 480, y + 1, u - 20, bevel=0, skip="EWTB") for y in (cy - 70, cy + 70)], light="vx")
    for s, x in ((1, x0 + 440), (-1, x1 - 440)):                                                                            # slim panel legs, 560 deep, on a flat bronze foot; the chairs reach 155 under the top
        p.add("oak_smoked", box(x - 21, cy - 268, 10.5, x + 21, cy + 268, u - 34.5, bevel=2.5, skip="TB", grain="z", key=("M2", "leg", s)), light="lm"); p.add("bronze", prism(rrect(x - 50, cy - 276, x + 50, cy + 276, 8, 3), 0, 10, bevel=2), box(x - 50, cy - 240, u - 34.5, x + 50, cy + 240, u - 28, bevel=1.5, skip=""), light="vx")
        p.add("bronze_brushed", *[box(x - 21.6, cy + e * 268 - 2.2, 11, x + 21.6, cy + e * 268 + 2.2, u - 35, bevel=.8, skip="TB") for e in (-1, 1)], light="vx")
    x = x1 - 440 - 21; p.add("bronze", box(x - 15, cy - 42, 11, x - .4, cy + 42, u - 36, bevel=2, skip="ETB"), light="vx"); p.add("gap_dark", box(x - 15.7, cy - 1.2, 60, x - 15, cy + 1.2, u - 80, bevel=0, skip="NSETB"), light="vx")       # the cable duct on the inner side of one leg
    p.add("bronze_brushed", flat(hole.difference(inn), H + .4, uv="local"), skin([[(*q, z) for q in inn.exterior.coords[:-1]] for z in (H - 6, H + .4)], True, 30).flip(), light="vx"); k = H - 62
    p.add("metal_dark", hollow(cx - 121, cy - 51, k, cx + 121, cy + 51, H - 5, "T"), light="vx"); p.add("steel", flat([cx - 116, cy - 46, cx + 116, cy + 46], k + .7, uv="local"), light="vx"); [p.add(m, g, light="vx") for i in (0, 1, 2) for m, g in pins(cx - 82 + i * 58, cy - 12, k + .8)]; p.add("gap_dark", *[flat([cx + 74, cy - 32 + i * 18, cx + 92, cy - 25 + i * 18], k + 1.4, uv="local") for i in range(3)], light="vx")
    p.add("rubber", flat([cx - 120, cy + 31, cx + 120, cy + 50.5], H - 2.6, uv="local"), light="vx"); out.append(p)
    lid = made("M2_POWER_LID", "lid of the power box in M2-TABLE, 250 x 110", coll="FURNITURE", move=flap((cx, cy - 50.5, H + .6), (1, 0, 0), -102, name="Power box")); lid.add("bronze", box(cx - 120.6, cy - 50.6, H - 2.4, cx + 120.6, cy + 29, H + .5, bevel=.8, skip="")); lid.add("leather_tan", box(cx - 11, cy + 18, H + .2, cx + 11, cy + 34, H + 2, bevel=.6, skip="B").tint(.5)); out.append(lid)
    out += tv(F, tx0, ty0, tx1, ty1); out += speaker(cx + 372, cy + 26, (cx + 96, cy + 41)); out += drinks("M2_WATER", cx - 402, cy - 62, H + .3, -28, 3)
    out += [t.each(lambda m: m.turn(-5).move(10300, y0 + 168, H + .3)) for t in notebook("M2_NOTEBOOK", "book_b")]; N = Face((c[2][0], 22503), (12595, 22503)); out += board(N, cx - 780 - c[2][0], 1560, 890, 1050); out.append(control("M2_ROOM_CONTROL", N, 11210 - c[2][0])); out.append(plates("M2_SOCKETS", F, a + 190, 300, 3, v=FELT)); return out


def tv(F, x0, y0, x1, y1):
    """Wall screen exactly as drawn: 1199 wide, its glass 100 in front of the wall; below it a video bar with a camera in the middle."""
    Y = F.p[1]; u0, u1 = Y - y1, Y - y0; D = x1 - x0; z1 = 1650; e = 5; h = (u1 - u0 - 2 * e) * 9 / 16; z0 = z1 - h - e - 9; m = (u0 + u1) / 2; p = made("M2_TV", f"wall screen of about 54 inch, {u1 - u0:.0f} x {z1 - z0:.0f}", id="M2-TV", coll="FURNITURE")
    p.add("metal_dark", F.box(m - 260, m + 260, .5, D - 51, (z0 + z1) / 2 - 170, (z0 + z1) / 2 + 170, bevel=0, skip="KF"), F.box(u0 + 26, u1 - 26, D - 52, D - 13, z0 + 30, z1 - 26, bevel=6, skip="F"), light="vx")
    o = sbox(u0 - m, 0, u1 - m, z1 - z0).difference(sbox(u0 - m + e, 9, u1 - m - e, z1 - z0 - e)); p.add("plastic_black", F.up(o, m, z0, 13, D - 13, bevel=1, skip="B"), F.box(u0 + 1, u1 - 1, D - 13, D - 12.5, z0 + 1, z1 - 1, bevel=0, skip="FLRTB"), light="vx"); p.add("screen_wall", picture(F.at(u0 + e, D - 1.2), F.at(u1 - e, D - 1.2), z0 + 9, z1 - e))
    q = made("M2_VIDEO_BAR", "video bar with a camera, 800 x 58"); L = 400; a, b = z0 - 74, z0 - 16; o = lambda d: [F.at(m + s * v, w) for s, v, w in [(-1, L - d, 24), *[(-1, L - 30 + (30 - d) * math.cos(t), 62 + (30 - d) * math.sin(t)) for t in np.linspace(0, math.pi / 2, 6)], *[(1, L - 30 + (30 - d) * math.sin(t), 62 + (30 - d) * math.cos(t)) for t in np.linspace(0, math.pi / 2, 6)], (1, L - d, 24)]]
    q.add("fabric_charcoal", prism(o(1.5), a + 3, b - 3, bevel=1, skip="TB"), light="vx"); q.add("plastic_black", prism(o(0), a, a + 4, bevel=1.4, skip=""), prism(o(0), b - 4, b, bevel=1.4, skip=""), light="vx"); q.add("metal_dark", F.box(m - 60, m + 60, 30, 50, b - 1, z0 + 32, bevel=0, skip="TB"), light="vx")
    q.add("glass_black", F.box(m - 62, m + 62, 86, 93.4, a + 2.6, b - 2.6, bevel=1, skip="KTB")); zc = (a + b) / 2; R = np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0.]]); f = F.at(m, 93.6)
    for g, mat in ((lathe(0, 0, [(17, 0), (17, 3), (15.6, 4), (13.8, 4), (11.5, 1), (0, 1.5)], 24, 30), "plastic_black"), (lathe(0, 0, [(7.5, 1.6), (7.5, 2), (0, 2.9)], 18, 40), "glass_black")): g._rot(R, np.zeros(3)); q.add(mat, g.turn(90, (0, 0)).move(*f, zc), light="vx")
    q.add("glow_40", F.box(m + 44, m + 46, 93.5, 93.8, zc - 1, zc + 1, bevel=0, skip="KLRTB"), light="none"); return [p, q]


def speaker(x, y, g):
    """Round conference microphone with its cable to the power box."""
    p = made("M2_SPEAKER", "round conference microphone, diameter 132"); z = H + .3; p.add("plastic_black", lathe(x, y, [(52, z), (62, z + 2), (66, z + 9), (66, z + 15), (64.5, z + 17)], 40, 45), light="vx"); p.add("fabric_charcoal", lathe(x, y, [(64.5, z + 17), (60, z + 27), (47, z + 34), (25, z + 37), (22, z + 37)], 40, 50), light="vx"); p.add("glass_black", lathe(x, y, [(22, z + 37.2), (21, z + 37.8), (0, z + 37.8)], 28, 30), light="vx")
    p.add("bronze_brushed", lathe(x, y, [(66, z + 14), (66.6, z + 14.4), (66.6, z + 16), (65, z + 17)], 40, 30), light="vx"); return [p, cable("M2_SPEAKER_CABLE", (x - 62, y + 6, z + 6), (x - 90, y + 14, z + 2), (x - 150, y + 44, z + 2), (g[0] + 50, g[1] + 46, z + 2), (g[0] + 6, g[1] + 16, z + 2), (g[0], g[1], z + 1.6), (g[0], g[1] - 2, z - 8), r=1.9, n=20)]


def ink(F, u, z, v, lines, w=4):
    """Marker strokes on a wall surface v in front of its line: lines = polylines (right, up) in mm from the point u, z."""
    a = np.array([q for l in lines for q in zip(l, l[1:])], float); d = a[:, 1] - a[:, 0]; n = np.stack([-d[:, 1], d[:, 0]], 1) / np.linalg.norm(d, axis=1)[:, None] * w / 2; q = np.stack([a[:, 0] - n, a[:, 1] - n, a[:, 1] + n, a[:, 0] + n], 1)
    P = B(np.concatenate([F.p + F.d * (u + q[..., :1]) + F.o * v, z + q[..., 1:]], 2)); o = _out(P, np.tile([*(F.o * [1, -1]), 0], (len(P), 1))); return Mesh(_take(P, o), None, _take(q * .001, o))


def sketch(F, u, z, v):
    """What is left of the last meeting: three fields, arrows, a rising line and some words nobody can read."""
    g = rng("sketch"); wob = lambda p: [(a + g.random() * 5 - 2.5, b + g.random() * 5 - 2.5) for a, b in p]; out = []; c = lambda x, y, w, h: wob([(x + 6, y + 3), (x + w / 2, y), (x + w, y + 2), (x + w + 2, y + h / 2), (x + w - 3, y + h), (x + w / 2, y + h + 4), (x, y + h - 2), (x - 3, y + h / 2), (x + 2, y - 4)])
    def word(x, y, n, k=5.5): t = np.arange(n * 2 + 1); h = 9 * np.where(t % 2, .35 + .65 * g.random(len(t)), 0); return [(x + i * k + g.random() * 2, y + b) for i, b in zip(t, h)]
    for i, (x, y) in enumerate(((0, 0), (270, 34), (545, -12))): out += [c(x, y, 170, 96), word(x + 28, y + 52, 4), word(x + 84, y + 50, 5), word(x + 40, y + 24, 7)]
    for x, y, e in ((186, 52, 20), (456, 74, -30)): out += [wob([(x, y), (x + 34, y + e * .4), (x + 72, y + e)]), [(x + 56, y + e + 13), (x + 74, y + e), (x + 54, y + e - 9)]]
    out += [wob([(20, -330), (20, -160)]), wob([(14, -322), (330, -326)]), [(30 + i * 24, -306 + 118 * (i / 11) ** 1.7 + 5 * math.sin(i * 1.9)) for i in range(12)]]
    for i, n in enumerate((3, 5, 4, 6)): y = -176 - i * 42; out += [[(410, y + 4), (420, y + 5)], word(440, y, n), word(440 + n * 11 + 22, y, 8 - n), word(440 + 110, y + 1, 4 + i % 3)]
    return ink(F, u, z, v, out)


def board(F, u0, w, z0, h):
    """Writing board of white glass on four bronze holders, a tray with two pens and a felt block."""
    p = made("M2_BOARD", f"writing board of white glass, {w:.0f} x {h:.0f}"); p.add("ceramic", F.box(u0, u0 + w, 14, 20, z0, z0 + h, bevel=1, skip="").tint(.94)); p.add("bronze", sketch(F, u0 + 150, z0 + h - 330, 20.3), light="vx"); u1 = u0 + w; z1 = z0 + h
    for u in (u0 + 60, u1 - 60):
        for z in (z0 + 60, z1 - 60): p.add("bronze", F.up(circle(0, 0, 12, 20), u, z, 13, .5, bevel=0, skip="TB"), F.up(circle(0, 0, 12, 20), u, z, 5, 20.2, bevel=1.2), light="vx")
    t = made("M2_BOARD_TRAY", "pen tray of the writing board, 340 wide"); a = u0 + w * .6; t.add("bronze", F.box(a, a + 340, .5, 44, z0 - 34, z0 - 31, bevel=1, skip="K"), F.box(a, a + 340, 41, 44, z0 - 31.5, z0 - 20, bevel=1, skip="KB"), light="vx"); z = z0 - 30.6
    for i, (d, mat) in enumerate(((40, "plastic_black"), (176, "bronze"))): s, v = F.at(a + d, 16 + i * 8), F.at(a + d + 128, 15 + i * 9); t.add(mat, tube([(*s, z + 7), (*v, z + 7)], 7, seg=10), light="vx")
    t.add("felt_dark", F.box(a + 318 - 90, a + 318, 8, 38, z, z + 24, bevel=3, skip="B"), light="vx"); return [p, t]


def build(): return room1() + room2()
