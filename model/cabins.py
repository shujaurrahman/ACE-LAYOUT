"""CABIN-01 to CABIN-04 and the two head cabins.

All six rooms are one family: smoked oak from floor to ceiling behind the sitter, a dark bronze line wherever two things
meet, one leather field in the desk top. The four cabins share desk, return and wall shelf; the things on them differ.
The head cabins have a ribbed desk with round corners, a ribbed wall field with a hidden light line and a low storage wall.
Drawn pieces carry their plan_id and stand exactly in the drawn rectangle; everything that lies on them is a part of its own."""
import math
import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import LineString, Polygon, box as sbox
from kit import *
from kit import _flat, _inset, _out, _take
from gltf import put
import plan as pl

CH = pl.ceiling("CABIN-01"); UP = CH + 17                   # ceiling, and how far wall faces run up behind it
DT, RT, ST = 740, 690, 750                                  # upper faces of desk, return and storage
LINE = 1100                                                 # upper face of the wall shelf: the one horizontal line of the veneer walls
PT = 24                                                     # front of the veneer, measured from the wall line (the contract allows 40)
GREIGE, ESPRESSO = (.78, 1.28, 2.7), .12                     # the two leathers: clearly lighter or darker than the oak around them; a middle brown reads as wood


# ------------------------------------------------------------------ shapes
def skin(rows, closed=True, smooth=40, turn=False, ref=None, key=None):
    """Surface through rows of points, turned outwards: away from its middle, or towards ref (plan axes)."""
    m = grid(np.array(rows, float), closed_u=closed, smooth=0, uv_turn=turn, key=key); n, a = _flat(m.P); c = m.P.mean(1)
    r = c - c.mean(0) if ref is None else np.array(ref, float) * [1, -1, 1]
    if ((n * r).sum(1) * a).sum() < 0: m.flip()
    return m.smooth(smooth) if smooth else Mesh(m.P, None, m.UV, m.LM, m.CH, m.T)


def ribs(path, zs, n, depth=11, seg=5, tone=.05, key=None):
    """n half-round ribs to the right of the path, rows of points at the heights zs. Every rib is a lath of its own: own grain, own tone."""
    p = np.array(path, float); sl = np.linalg.norm(np.diff(p, axis=0), axis=1); s = np.r_[0, np.cumsum(sl)]; w = s[-1] / n
    sh = [(t, depth * math.sin(math.pi * t) ** .75) for t in np.linspace(0, 1, seg + 1)[:-1]]
    at = np.array([(i + t) * w for i in range(n) for t, _ in sh] + [s[-1]]); off = np.array([d for _ in range(n) for _, d in sh] + [0.])
    k = np.clip(np.searchsorted(s, at, "right") - 1, 0, len(sl) - 1); f = ((at - s[k]) / sl[k])[:, None]; d = (p[k + 1] - p[k]) / sl[k][:, None]
    nr = np.stack([-d[:, 1], d[:, 0]], 1); q = p[k] * (1 - f) + p[k + 1] * f + nr * off[:, None]; m = skin([np.c_[q, np.full(len(q), z)] for z in zs], False, 50, True, (*nr.mean(0), 0), key)
    rib = (np.arange(len(m)) % (n * seg)) // seg; g = rng("ribs", key); m.UV = m.UV + (g.random((n, 2)) * 7)[rib][:, None]; m.T = m.T * (1 + tone * (g.random(n) * 2 - 1))[rib][:, None]; return m


def curve(pts, n):
    """n points on a smooth line through pts = [(radius, height)]."""
    p = np.array(pts, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; t = np.linspace(0, s[-1], n)
    return [(float(a), float(b)) for a, b in zip(PchipInterpolator(s, p[:, 0])(t), PchipInterpolator(s, p[:, 1])(t))]


def disc(x, y, r, z, seg=16): return flat(circle(x, y, r, seg), z, uv="local")
def spin(m, deg, x=0, y=0): return m.turn(deg, (x, y))
def hollow(x0, y0, z0, x1, y1, z1, open): return box(x0, y0, z0, x1, y1, z1, bevel=0, skip=open).flip()    # the inside of a box, seen through its open side


def caps(rects, z0, z1, s=1.5):
    """Many small keys at once: a top and four sloping sides each."""
    r = np.array(rects, float); lo = np.stack([r[:, [0, 1]], r[:, [2, 1]], r[:, [2, 3]], r[:, [0, 3]]], 1); c = lo.mean(1, keepdims=True); hi = lo + np.sign(c - lo) * s
    up = lambda q, z: np.concatenate([q, np.full((*q.shape[:2], 1), float(z))], 2); L, H = up(lo, z0), up(hi, z1); P = np.concatenate([H] + [np.stack([L[:, i], L[:, (i + 1) % 4], H[:, (i + 1) % 4], H[:, i]], 1) for i in range(4)])
    ref = (P.mean(1) - np.tile(np.c_[c[:, 0], np.full(len(r), z0 - 30.)], (5, 1))) * [1, -1, 1]; P = B(P); o = _out(P, ref); return Mesh(_take(P, o), None, _take(P[..., :2], o))


class Face:
    """A wall line from p0 to p1 with the room on its right, as in kit.wall(). u runs along it (left to right for the person who looks at it), v comes out of the wall."""
    def __init__(s, p0, p1):
        s.p, q = np.array(p0, float), np.array(p1, float); s.L = float(np.linalg.norm(q - s.p)); s.d = (q - s.p) / s.L; s.o = np.array([-s.d[1], s.d[0]])
        N = {(0, -1): "N", (0, 1): "S", (1, 0): "E", (-1, 0): "W"}; f = lambda v: N[tuple(int(round(a)) for a in v)]; s.letter = dict(K=f(-s.o), F=f(s.o), L=f(-s.d), R=f(s.d), T="T", B="B")
    def at(s, u, v=0.): return tuple(float(a) for a in s.p + s.d * u + s.o * v)
    def box(s, u0, u1, v0, v1, z0, z1, skip="K", **k):
        """skip: K back, F front, L left, R right, T, B"""
        a, b = s.at(u0, v0), s.at(u1, v1); return box(a[0], a[1], z0, b[0], b[1], z1, skip="".join(s.letter[c] for c in skip), **k)
    def wall(s, u0, u1, v, z0, z1, **k): return wall(s.at(u0, v), s.at(u1, v), z0, z1, **k)
    def up(s, shape, u, z, depth, back=0., **k): return upright(shape, s.at(u), s.at(u + 1), z, depth, back=back, **k)
    def book(s, m, joint, side, *key):
        """Veneer cut from one flitch: the grain runs up, the figure starts at the joint and is mirrored for side = -1, so two neighbours open like a book."""
        o = rng("flitch", *key).random(2) * 5; along = ((m.P[..., :2] * [1000, -1000] - s.p) * s.d).sum(2); m.UV = np.stack([m.P[..., 2] + o[0], side * (along - joint) * .001 + o[1]], 2); return m


def slab(ring, z1, t=32, face=11, under=22, steps=(2, .6), grain="x", holes=(), uv="world", key=None):
    """A top: softly broken edge, a short upright face, then cut back underneath. ring(d) gives the outline moved inwards by d.
    Returns (upper face, edge and underside)."""
    a, b = steps; lev = [(a, z1), (b, z1 - b), (0, z1 - a), (0, z1 - face), (under, z1 - t)]; q = Polygon(ring(a))
    for h in holes: q = q.difference(h)
    return flat(q, z1, grain=grain, uv=uv, key=key), join([skin([[(*c, z) for c in ring(d)] for d, z in lev], True, 40, key=key), flat(Polygon(ring(under)), z1 - t, up=False, grain=grain, uv=uv)])


# ------------------------------------------------------------------ walls
def veneer(p, F, us, levels, key, front=PT):
    """Panels between the joints us (middle of each 4 mm joint) on the given levels [(z0, z1)], book-matched in pairs."""
    for i, (a, b) in enumerate(zip(us, us[1:])):
        for z0, z1 in levels: p.add("oak_smoked", F.book(F.box(a + 2, b - 2, 6, front, z0, z1, bevel=1.5), us[i + 1] if i % 2 == 0 else us[i], 1 if i % 2 == 0 else -1, key, i // 2).vary(.035, key, i), light="lm")


def ground(p, F, joints, lines=(), wide=()):
    """What one sees in the joints: a dark ground; the bronze plinth; the dark line under the ceiling."""
    g = [F.wall(max(a, 0), min(b, F.L), 3, 57, UP) for a, b in [(u - 3, u + 3) for u in joints] + list(wide)] + [F.wall(0, F.L, 2, 57, 67), F.wall(0, F.L, 2, CH - 13, UP)] + [F.wall(0, F.L, 2.5, z - 4, z + 4) for z in lines]
    p.add("gap_dark", *g, light="vx"); p.add("bronze", F.box(0, F.L, 2, 14, 0, 59.2, skip="KBLR", bevel=1.5), light="vx")      # 59.2: the skirting of the next wall, 60 high, ends on top of it


def art(name, F, u, z, motif, w, h, mount=70, back=.5, paper=.9):
    """A framed picture, centre at u, z: w x h is the picture itself, around it a paper mount, a 9 mm shadow gap and a slim bronze frame."""
    p = Part(name); W, H = w / 2 + mount, h / 2 + mount; ring = lambda a, b, c, d: sbox(-a, -b, a, b).difference(sbox(-c, -d, c, d))
    p.add("bronze", F.up(ring(W + 20, H + 20, W + 9, H + 9), u, z, 34, back, bevel=.9), light="vx")
    p.add("gap_dark", F.wall(u - W - 9, u + W + 9, back + 4, z - H - 9, z + H + 9), light="vx")
    p.add("paper", F.up(ring(W, H, w / 2, h / 2), u, z, 19, back + 5, bevel=.7).tint(paper))
    p.add(motif, picture(F.at(u - w / 2, back + 22), F.at(u + w / 2, back + 22), z - h / 2, z + h / 2)); return p


def plates(name, F, u, z, n=2, mat="bronze", v=0):
    """Socket plates side by side: round inserts with their pins, flat on a wall whose surface stands v in front of its line."""
    p = Part(name)
    for i in range(n):
        x = u + i * 90; p.add(mat, F.box(x - 43, x + 43, v + .5, v + 8.5, z - 43, z + 43, bevel=1.6)); p.add("plastic_black", F.up(circle(0, 0, 22, 20), x, z, 1, v + 8.4, bevel=.4))
        p.add("gap_dark", *[F.up(circle(a, c, r, 8), x, z, .3, v + 9.4, bevel=0, skip="BR") for a, c, r in ((0, 9, 3.4), (-9, -7, 2.7), (9, -7, 2.7))])
    return p


# ------------------------------------------------------------------ desks of the four cabins
def grommet(p, x, y, z, k=1.):
    p.add("bronze", lathe(x, y, [(33 * k, z), (33 * k, z + 1.4), (33 * k - 1.2, z + 2.2), (25.4 * k, z + 2.2), (25.4 * k - .8, z + .9)], 24, 40), light="vx"); p.add("rubber", disc(x, y, 25 * k, z + 1.1, 16), light="vx")


def inlay(p, cx, y0, y1, w, z, tint, key):
    """Leather let into the top, flush, with a fine bronze line around it and a tooled line near its edge. Returns the hole it needs."""
    hole = Polygon(rrect(cx - w / 2, y0, cx + w / 2, y1, 5, 3)); inn = hole.buffer(-3, join_style=1, quad_segs=2)
    p.add("bronze_brushed", flat(hole.difference(inn), z - .1, uv="local"), light="vx"); p.add("leather_tan", flat(inn, z - .5, uv="local", key=key).tint(tint))
    p.add("leather_tan", flat(inn.buffer(-13).difference(inn.buffer(-14.6)), z - .1, uv="local").tint(np.array(tint) * .5), light="vx"); return hole


def made(name, note, **k):
    """A piece of furniture or equipment. No maker's file exists for any of it here, so each one is an unbranded stand-in and marked as one; note = what it is and how large, for the furniture list."""
    return Part(name, stand_in=True, note=note, **k)


def drawn(name, id, what, h):
    """The drawn item itself: plan_id, and its size from the plan in the note."""
    x0, y0, x1, y1 = pl.furn_rect(id); return made(name, f"{what}, {x1 - x0:.0f} x {y1 - y0:.0f} x {h}", id=id, coll="FURNITURE")


def desk(tag, id, cx, tint):
    """Executive desk 1803 x 753 against the west wall: veneer top with cut back edge, a 6 mm bronze line, one gable, a floating front panel."""
    x0, y0, x1, y1 = pl.furn_rect(id); p = drawn(f"{tag}_DESK", id, "executive desk, smoked oak with a leather field", DT)
    ring = lambda d: rrect(x0 + 1, y0 + d, x1 - d, y1 - d, [0, max(7 - d, .6), max(7 - d, .6), 0], 3)
    hole = inlay(p, cx, y1 - 517, y1 - 37, 920, DT, tint, tag); top, rim = slab(ring, DT, holes=[hole], key=tag); p.add("oak_smoked", top, light="lm"); p.add("oak_smoked", rim, light="vx")
    frame = Polygon(ring(27)).difference(sbox(x0 - 5, y0 + 55, x1 - 55, y1 - 55)); p.add("bronze_brushed", prism(frame, DT - 38, DT - 32, bevel=.6, skip="T"), light="vx")       # the steel frame under the top: seen as a fine line
    u = DT - 38; g = x1 - 64                                                                                                # gable at the free end
    p.add("oak_smoked", box(g, y0 + 27, 9, x1 - 28, y1 - 27, u, bevel=2, skip="TB", grain="z", key=(tag, "gable")), light="lm"); p.add("bronze", box(g + 6, y0 + 34, 0, x1 - 34, y1 - 34, 9, bevel=0, skip="TB"), light="vx")
    a, b = x0 + 2, g - 1; m = (a + b) / 2; F = Face((b, y0 + 150), (a, y0 + 150))                                              # front panel, 150 behind the edge, 90 above the floor; seen from the north
    for i, (c, e) in enumerate(((a, m - 1.5), (m + 1.5, b))): p.add("oak_smoked", F.book(box(c, y0 + 150, 90, e, y0 + 168, u, bevel=1.5, skip="T", grain="z"), b - m, 1 - 2 * i, tag, "front").vary(.02, tag, i), light="lm")
    p.add("gap_dark", box(m - 3, y0 + 153, 92, m + 3, y0 + 154, u, bevel=0, skip="TBEW"), light="vx")
    y = y0 + 169                                                                                                            # closed box at the wall end: carries the top, hides the cables
    p.add("oak_smoked", box(x0 + 10, y, 64, x0 + 446, y1 - 2, u, bevel=1.5, skip="TNBW", grain="z", key=(tag, "box")), light="lm"); p.add("bronze", box(x0 + 12, y, 0, x0 + 404, y1 + 2, 62, bevel=0, skip="TNBWS"), light="vx")
    grommet(p, x0 + 168, y0 + 372, DT); return p


def front(p, x, sx, y0, y1, z0, z1, key):
    """A drawer or door front 20 mm thick, its face at x looking to sx. The upper edge is cut back as a grip and lined with bronze."""
    a = lambda d: x - sx * d; face = "E" if sx > 0 else "W"; g = 17
    p.add("oak_smoked", box(a(0), y0, z0, a(20), y1, z1 - g, bevel=1.5, skip="T" + ("W" if sx > 0 else "E"), grain="z", key=key).vary(.03, key))
    p.add("bronze_brushed", skin([[(a(d), y, z) for y in (y0 + .3, y1 - .3)] for d, z in ((.6, z1 - g - .4), (1.2, z1 - g + .8), (15, z1 - .6), (20, z1))], False, 30, ref=(sx, 0, 1)), light="vx"); p.add("oak_smoked", box(a(20), y0, z0, a(20.4), y1, z1, bevel=0, skip="NSTB" + face, grain="z", key=key), light="vx")
    for y, s in ((y0 + .3, -1), (y1 - .3, 1)): p.add("bronze_brushed", skin([[(a(.6), y, z1 - g), (a(20), y, z1 - g)], [(a(15), y, z1 - .6), (a(20), y, z1)]], False, 0, ref=(0, s, 0)), light="vx")


def drawer(p, x, sx, y0, y1, z0, z1, depth=372):
    """Light oak box behind a drawer front."""
    a = lambda d: x - sx * d; t = 12; y0 += 14; y1 -= 14; out = "W" if sx > 0 else "E"; h = min(z1 - 34, z0 + 130)
    p.add("oak_light", box(a(21.5), y0, z0 + 12, a(20 + depth), y0 + t, h, bevel=0, skip="EW"), box(a(21.5), y1 - t, z0 + 12, a(20 + depth), y1, h, bevel=0, skip="EW"), box(a(20 + depth - t), y0 + t, z0 + 12, a(20 + depth), y1 - t, h, bevel=0, skip="NS"), flat(sbox(min(a(20), a(20 + depth)), y0 + t, max(a(20), a(20 + depth)), y1 - t), z0 + 20), light="vx")
    return [min(a(24), a(4 + depth)), y0 + t, max(a(24), a(4 + depth)), y1 - t, z0 + 20.4]


def ret(tag, id, sx, far=None, top="stone_top", reach=(265, 265, 265)):
    """Return beside the sitter: three drawers and a door under a thin stone top. sx = 1: fronts look east. far = y where the veneer wall begins, None: the end stands free.
    reach = how far each drawer comes out; where the drawn chair stands near, it stops about 14 mm before the armrest or the castors."""
    x0, y0, x1, y1 = pl.furn_rect(id); p = drawn(f"{tag}_RETURN", id, "desk return with three drawers and a door, smoked oak", RT); xf = x1 if sx > 0 else x0; a = lambda d: xf - sx * d; xw = x0 if sx > 0 else x1; hw = xw + sx * 1; back = "W" if sx > 0 else "E"; wallend = far is not None; far = far or y1 - 22
    s = lambda q: [min(q[0], q[2]), q[1], max(q[0], q[2]), q[3]]
    o = s([hw, y0 + .5, xf, y1 - 1]); p.add(top, box(*o[:2], RT - 20, *o[2:], RT, bevel=2, skip=back + "B" + ("S" if wallend else ""), grain="y", key=(tag, "top")), light="lm"); p.add(top, flat(o, RT - 20, up=False), light="vx")
    zt = RT - 26; zb = 66; y = [y0 + 2, (y0 + far) / 2 - 2, (y0 + far) / 2 + 2, far - 6]; f = a(4)
    p.add("gap_dark", box(a(16), y0 + 2, zt, a(18), y1 - 2, RT - 20, bevel=0, skip="TBNS" + back), light="vx")                                                          # shadow line under the stone
    for i in (0, 1): u = s([a(26), y[2 * i] + (0 if i == 0 else 7), xw + sx * 24, y[2 * i + 1] - (0 if i else 7)]); p.add("oak_smoked", hollow(u[0], u[1], zb, u[2], u[3], zt, "E" if sx > 0 else "W"), light="vx")
    u = s([a(25), y[1] - 7, a(26), y[2] + 7]); p.add("oak_smoked", box(u[0], u[1], zb, u[2], u[3], zt, bevel=0, skip="TBNS" + back, grain="z"), light="vx")
    u = s([a(4), far - 4, a(24), y1 - 2]); p.add("oak_smoked", box(u[0], u[1], zb, u[2], u[3], zt, bevel=1, skip="TB" + back + ("S" if wallend else ""), grain="z"), light="vx")      # filler to the wall, or the end panel
    if not wallend: u = s([a(24.5), y1 - 20, xw + sx * 10, y1 - 2]); p.add("oak_smoked", box(u[0], u[1], zb, u[2], u[3], zt, bevel=1, skip="TBN" + back, grain="z", key=(tag, "end")), light="lm")
    u = s([a(44), y0 + 3, xw + sx * 11, y1 - (3 if wallend else 30)]); p.add("bronze", box(u[0], u[1], 0, u[2], u[3], 62, bevel=0, skip="TBN" + back), light="vx"); u = s([a(5), y0 + 3, xw + sx * 11, y1 - 3]); p.add("gap_dark", flat(u, 63, up=False), light="vx"); out = [p]
    hs = (132, 228, 232); z = zt
    for k, h in enumerate(hs):
        d = made(f"{tag}_DRAWER_{k + 1}", f"drawer of {id}", coll="FURNITURE", move=slide(dx=sx * reach[k], name=f"{tag}_DRAWER_{k + 1}")); front(d, f, sx, y[0], y[1], z - h, z, (tag, "drawer")); q = drawer(d, f, sx, y[0], y[1], z - h, z, min(372, abs(xf - xw) - 64)); g = rng(tag, k)
        cx, cy = f - sx * max((116, 132, 158)[k], 24 + reach[k] * .52), (q[1] + q[3]) / 2                                       # things lie where an opened drawer shows them
        if k == 0:                                                                                                          # pens, a charger, cards
            d.add("felt_dark", flat([q[0] + 1, q[1] + 1, q[2] - 1, q[3] - 1], q[4] + .6), light="vx")
            d.add("bronze", *[spin(box(cx - 70, cy - 14 + i * 19, q[4] + 1, cx + 66, cy - 6 + i * 19, q[4] + 9, bevel=2, skip="B"), g.random() * 6 - 3, cx, cy - 10 + i * 19) for i in (0, 1, 2)]); d.add("paper", spin(box(cx - 90, cy - 110, q[4] + 1, cx - 5, cy - 50, q[4] + 16, bevel=.8, skip="B"), 4, cx - 45, cy - 80)); d.add("plastic_white", box(cx - 80, cy + 60, q[4] + 1, cx - 30, cy + 110, q[4] + 27, bevel=5, skip="B"))
        elif k == 1: d.add("paper", spin(box(cx - 105, cy - 148, q[4] + .5, cx + 105, cy + 148, q[4] + 34, bevel=1, skip="B"), 2, cx, cy)); d.add("book_c", spin(box(cx - 75, cy - 108, q[4] + 34.6, cx + 75, cy + 104, q[4] + 48, bevel=1.5, skip="B"), -7, cx, cy))
        else:
            for i in range(8): d.add(("book_b", "book_c", "book_b", "book_c")[i % 4], box(min(cx - 130, cx + 130), q[1] + 26 + i * 46 + g.random() * 8, q[4] + 1, max(cx - 130, cx + 130), q[1] + 28.5 + i * 46 + 14, q[4] + 96 + g.random() * 7, bevel=.6, skip="B"))
        out.append(d); z -= h + 4
    d = made(f"{tag}_CUPBOARD_DOOR", f"door of {id}", coll="FURNITURE", move=hinge(f, y[3], "N", "E" if sx > 0 else "W", open=0.0, name=f"{tag}_CUPBOARD")); front(d, f, sx, y[2], y[3], zb, zt, (tag, "door")); out.append(d)
    i = Part(f"{tag}_CUPBOARD_INSIDE"); ya, yb = y[2] + 8, y[3] - 1; i.add("oak_smoked", box(a(60), ya, 352, xw + sx * 25, yb, 370, bevel=1, skip="NS" + back, grain="y"), light="vx"); g = rng(tag, "files"); v = ya + 6
    while v < yb - 90: t = 32 + int(g.integers(3)) * 9; i.add(("book_c", "book_b", "book_c", "book_b")[int(g.integers(4))], box(a(70 + g.random() * 12), v, 65, a(350), v + t, 65 + 272, bevel=1.2, skip="B", grain="z").vary(.1, tag, v)); v += t + 1.5
    i.add("fabric_taupe", box(a(74), ya + 24, 371, a(350), ya + 300, 371 + 150, bevel=3, skip="B")); i.add("paper", box(a(73.2), ya + 120, 420, a(73.6), ya + 200, 452, bevel=0, skip="TBNS" + back)); i.add("paper", spin(box(a(90), ya + 322, 371, a(300), yb - 14, 371 + 40, bevel=.8, skip="B"), 1.5, a(195), yb - 80)); out.append(i); return out


def cabin_wall(tag, n):
    """Full veneer wall behind the sitter with a bronze shelf in its horizontal joint; a hidden light line under the shelf."""
    p0, p1 = [c[1:3] for c in pl.CLAD if c[0] == "cabins" and c[1][1] == 7163][n - 1]; F = Face(p0, p1); p = Part(f"{tag}_WALL", coll="SHELL"); us = np.linspace(2, F.L - 2, 5)
    veneer(p, F, us, [(64, LINE - 8), (LINE - 4, CH - 10)], tag); ground(p, F, us, [LINE - 6])
    s = Part(f"{tag}_SHELF"); a, b = us[1], us[3]; s.add("bronze", F.box(a, b, PT, 120, LINE - 12, LINE, bevel=1.6), light="vx"); s.add("metal_dark", F.box(a + 10, b - 10, PT + 3, PT + 19, LINE - 18, LINE - 12, bevel=.5, skip="KT"), light="vx")
    q = F.at(a + 14, PT + 6), F.at(b - 14, PT + 16); s.add("glow_30", flat([min(q[0][0], q[1][0]), min(q[0][1], q[1][1]), max(q[0][0], q[1][0]), max(q[0][1], q[1][1])], LINE - 18.5, up=False), light="none")
    m = F.at((a + b) / 2, PT + 11); return F, us, [p, s, Lamp(f"{tag}_SHELF_LIGHT", "area", (*m, LINE - 24), 230, 3000, size=(b - a - 30, 9), along=(1, 0, 0))]


# ------------------------------------------------------------------ things
def monitor(name, lift=128, foot=True):
    """27 inch monitor 611 x 355 on a flat foot; looks south, stands at 0, 0."""
    p = made(name, "27 inch monitor, 611 x 355"); w, h = 305.5, 355; z = lift; p.add("plastic_black", box(-w, -9, z, w, 0, z + h, bevel=1.4, skip="")); p.add("screen_desk", picture((-w + 4, 1.1), (w - 4, 1.1), z + 13, z + h - 4))
    p.add("metal_dark", upright(rrect(-132, -84, 132, 84, 16, 4), (0, -9), (-1, -9), z + h / 2 + 6, 24, bevel=5), box(-27, -62, z + h / 2 - 34, 27, -33, z + h / 2 + 46, bevel=3, skip="S"), light="vx")
    if foot: p.add("metal_dark", prism(rrect(-124, -128, 124, 62, 16, 4), 0, 7, bevel=1.6), box(-25, -60, 6, 25, -50, z + h / 2 + 10, bevel=1.5, skip="B"), light="vx")
    return p


def laptop(name, stand=True):
    """Open laptop 312 x 221, on a folded metal stand; looks south."""
    p = made(name, "laptop on a folded metal stand, 312 x 221"); z = 112 if stand else 0; t = -10 if stand else 0; w, d = 156, 110
    base = [prism(rrect(-w, -d, w, d, 11, 4), 1, 13, bevel=2, skip="T")]; deck = flat(rrect(-w + 2, -d + 2, w - 2, d - 2, 9, 4), 13, uv="local")
    key = [(-136 + 18.2 * c + o, -84 + 18.6 * r, -136 + 18.2 * c + o + 15.6, -84 + 18.6 * r + 15.6) for r, (k, o) in enumerate(((15, 0), (15, 0), (14, 9), (14, 9), (3, 0), (4, 182))) for c in range(k)] + [(-79, -9.6, 22, 6)]
    lid = [box(-w, -5, 0, w, 0, 214, bevel=1.6, skip="B")]; scr = picture((-w + 7, 1), (w - 7, 1), 8, 208)
    k = lambda m: m.move(0, -d + 4, 14); tip = lambda m: m.tilt(-17, "x", (0, 0, 0))
    M = [("metal_dark", base + [k(tip(m)) for m in lid]), ("plastic_black", [caps(key, 13.2, 14.6, 1)]), ("gap_dark", [flat(rrect(-52, 20, 52, 92, 4, 2), 13.4, uv="local")]), ("screen_laptop", [k(tip(scr))])]
    p.add("metal_dark", deck.tint(.82), light="vx")
    for mat, q in M: p.add(mat, *q, light="auto" if mat == "screen_laptop" else "vx")
    if stand:                                                                                                               # a stand of bent sheet: foot, neck, tray with a lip that holds the front edge
        p.each(lambda m: m.tilt(t, "x", (0, 0, 0)).move(0, 0, z)); k = math.tan(math.radians(-t)); top = lambda y: z - y * k - 1.6
        bent = lambda line, w, d: upright(LineString(line).buffer(d, cap_style=2, join_style=1, quad_segs=3), (w, 0), (w, 1), 0, 2 * w, bevel=.8, skip="")
        p.add("bronze", bent(bend([(-104, top(-104) - 1.5), (109, top(109) - 1.5), (112, top(112) + 15)], 5, 3), 122, 1.4), bent(bend([(40, 5), (-92, 5), (-92, top(-92) - 6), (24, top(24) - 6)], 26, 5), 58, 2.4), prism(rrect(-112, -104, 112, 84, 14, 4), 0, 4, bevel=1.2), light="vx")
    return p


def keyboard(name, body="metal_dark", key="plastic_black", tint=1.):
    """Flat keyboard 422 x 118 with a number block; looks south."""
    p = made(name, "flat keyboard, 422 x 118"); p.add(body, prism(rrect(-211, -59, 211, 59, 7, 3), 1.4, 9, bevel=1.6, skip="B").tint(tint), light="vx"); u = 19; x = -205; q = []
    for r, (y, line) in enumerate(((-54, [1] * 15), (-36, [1] * 13 + [2]), (-17, [1.5] + [1] * 12 + [1.5]), (2, [1.75] + [1] * 11 + [2.25]), (21, [2.25] + [1] * 10 + [1.75, 1]), (40, [1.25, 1.25, 1.25, 6, 1, 1, 1, 1, 1, 1.25]))):
        a = x; h = 13 if r == 0 else 16.4
        for w in line: q.append((a, y, a + w * u * .985 - 2.6, y + h)); a += w * u * .985
        for c in range(4 if r else 4): q.append((x + 15.55 * u + 9 + c * u * .985 - 8, y, x + 15.55 * u + 9 + (c + 1) * u * .985 - 10.6, y + h)) if x + 15.55 * u + 9 + (c + 1) * u * .985 - 10.6 < 207 and a < x + 15.55 * u + 2 else None
    p.add(key, caps(q, 9, 11.6, 1.1), light="vx"); return p


def mouse(name, mat="plastic_black"):
    """Mouse 62 x 106; its front points north."""
    t = np.linspace(0, 2 * math.pi, 16, endpoint=False); e = .78; f = lambda v: np.sign(v) * np.abs(v) ** e; rows = []
    for k, (s, z) in enumerate(((.94, 1), (1, 6), (.99, 13), (.9, 22), (.68, 29.5), (.36, 33), (0, 34))): rows.append([(31 * s * f(math.cos(i)), 53 * s * f(math.sin(i)) + 6 * (1 - s), z * (1 - .1 * math.sin(i) * -1 * (1 if k > 1 else 0))) for i in t])
    p = made(name, "mouse, 62 x 106"); p.add(mat, skin(rows, True, 60), light="vx"); p.add("gap_dark", box(-3, -38, 26, 3, -22, 34.4, bevel=1.5, skip="B"), light="vx"); return p


def notebook(name, mat="book_c", open=False, pen=True):
    """A5 notebook with its elastic band, or opened flat with a ribbon; a pen beside or on it. Spine along y."""
    p = Part(name)
    if not open:
        p.add(mat, box(-74, -105, 0, 74, 105, 2.4, bevel=.9, skip="B"), box(-74, -105, 12.8, 74, 105, 15.2, bevel=.9, skip=""), box(-75.3, -104, 1.4, -71, 104, 13.8, bevel=.9, skip="E")); p.add("paper", box(-72, -102, 2.4, 71, 102, 12.8, bevel=0, skip="TBW").tint(.96)); p.add("rubber", box(55, -105.6, .6, 60, 105.6, 15.9, bevel=.4, skip="B")); h = 15.4
    else:
        u = np.array([0, 3, 10, 30, 70, 110, 143]); z = np.array([2.6, 6.6, 9.6, 10.2, 8.8, 7.5, 6.8]); p.add(mat, box(-149, -106, 0, 149, 106, 2, bevel=.7, skip="B")); h = 9.8
        for s in (-1, 1):
            c = z - (0 if s > 0 else 1.2); p.add("paper", skin([[(s * a, v, b) for a, b in zip(u, c)] for v in (-103, 0, 103)], False, 30, ref=(0, 0, 1), key=s).tint(.97), skin([[(s * 143, v, b) for v in (-103, 0, 103)] for b in (2.1, c[-1])], False, 0, ref=(s, 0, 0)), *[skin([[(s * a, v, b) for a, b in zip(u, c)], [(s * a, v, 2.1) for a in u]], False, 0, ref=(0, np.sign(v), 0)) for v in (-103, 103)], light="vx")
        p.add("bronze", scribble(name, -128, -84, 104, 9, 10.5, lambda a: np.interp(np.abs(a), u, z) - 1.2 * (a < 0) + .3), scribble(name + "r", 22, -84, 104, 4, 10.5, lambda a: np.interp(np.abs(a), u, z) + .3), light="vx")
        p.add("leather_tan", skin([[(1 + d + 4 * math.sin(v / 45), v, 11.2 if v < 100 else 3.6) for d in (-2, 2)] for v in (-103, -50, 0, 50, 99, 108, 126)], False, 40, ref=(0, 0, 1)), light="vx")
    if pen: q = write(name + "_PEN"); q.each(lambda m: m.turn(74 if open else 8, (0, 0)).move(70 if open else 98, 20 if open else 4, h if open else 0)); return [p, q]
    return [p]


def scribble(key, x, y, w, rows, pitch, height):
    """Lines of handwriting nobody can read: strokes with the rhythm of words. height(x) = the page below."""
    g = rng("hand", key); q = []
    for r in range(rows):
        a = x + (7 if r in (1, 2, 5) else 0); end = x + w * (.68 + .32 * g.random())
        while a < end:
            n = int(3 + g.integers(5)); v = y + r * pitch + 1.3 * np.sin(np.cumsum(.9 + 1.5 * g.random(n + 1))); q += [(a + i * 2.5, v[i], a + (i + 1) * 2.5, v[i + 1]) for i in range(n)]; a += n * 2.5 + 3.6
    q = np.array(q); P = np.stack([np.c_[q[:, 0], q[:, 1] + .35], np.c_[q[:, 2], q[:, 3] + .35], np.c_[q[:, 2], q[:, 3] - .35], np.c_[q[:, 0], q[:, 1] - .35]], 1); P = B(np.concatenate([P, height(P[..., :1])], 2)); return Mesh(P, None, P[..., :2].copy())


def write(name, mat="bronze", trim="bronze_brushed"):
    """A pen lying along y, tip to the north."""
    p = Part(name); r = lambda prof: skin([[(a * math.cos(t), y, 5 + a * math.sin(t)) for t in np.linspace(0, 2 * math.pi, 11)[:-1]] for y, a in prof], smooth=45)
    p.add(mat, r([(70, 0), (70, 3.6), (68, 4.8), (8, 5), (-34, 4.6)]), light="vx"); p.add(trim, r([(8, 5.1), (8, 5.4), (4, 5.4), (4, 5)]), r([(-34, 4.7), (-37, 4.5), (-58, 2.5), (-67, .8), (-68, 0)]), box(-1.3, 22, 9.4, 1.3, 66, 11, bevel=.4, skip="B"), light="vx"); return p


def book(p, mat, w, d, t, x=0, y=0, z=0, deg=0, tint=1., spine="S"):
    """A bound book lying down: two boards, spine and paper. w along the spine, d deep; the spine looks south."""
    m = [box(-w / 2, -d / 2, z, w / 2, d / 2, z + 2.4, bevel=.8, skip=""), box(-w / 2, -d / 2, z + t - 2.4, w / 2, d / 2, z + t, bevel=.8, skip=""), box(-w / 2, d / 2 - 2.4, z + 1, w / 2, d / 2 + 1.2, z + t - 1, bevel=1, skip="N")]
    f = lambda q: q.turn({"S": 0, "E": 90, "N": 180, "W": 270}[spine] + deg, (0, 0)).move(x, y, 0); p.add(mat, *[f(q).tint(tint) for q in m], light="vx"); p.add("paper", f(box(-w / 2 + 3, -d / 2 + 3, z + 2.4, w / 2 - 3, d / 2 - 2, z + t - 2.4, bevel=0, skip="TBS")).tint(.93), light="vx"); return z + t + .3


def stand_row(p, at, books, z):
    """Books standing side by side. at(u, v) gives the plan point; books = [(material, thickness, height, depth, tint)], spines to v = 0."""
    u = 0
    for mat, t, h, d, c in books:
        q = lambda a, b, e, f, g, i, **k: box(*at(u + a, e), z + g, *at(u + b, f), z + i, **k)
        p.add(mat, q(0, 2.2, 0, d, 0, h, bevel=.6, skip="B").tint(c), q(t - 2.2, t, 0, d, 0, h, bevel=.6, skip="B").tint(c), q(.4, t - .4, -1.2, 2, .5, h - .5, bevel=1.1, skip="B").tint(c), light="vx"); p.add("paper", q(2.5, t - 2.5, 2.5, d - 4, 2, h - 4, bevel=0, skip="B").tint(.9), light="vx"); u += t + .8
    return u


def small_frame(name, motif, w, h, edge=10, mount=18, mat="bronze", lean=7, leg=False):
    """A small framed picture leaning back against something; looks south, its foot at y = 0."""
    p = Part(name); W, H = w + 2 * mount + 2 * edge, h + 2 * mount + 2 * edge; ring = sbox(-W / 2, 0, W / 2, H).difference(sbox(-W / 2 + edge, edge, W / 2 - edge, H - edge))
    p.add(mat, upright(ring, (0, 0), (1, 0), 0, 15, bevel=1, skip=""), light="vx"); p.add("felt_dark", box(-W / 2 + 2, 2.5, 2, W / 2 - 2, 3, H - 2, bevel=0, skip="SEWTB"), light="vx"); p.add("paper", wall((-W / 2 + edge, 9), (W / 2 - edge, 9), edge, H - edge, holes=[(mount, mount + w, edge + mount, edge + mount + h)], uv="local").tint(.95), light="vx"); p.add(motif, picture((-w / 2, 8.6), (w / 2, 8.6), edge + mount, edge + mount + h), light="vx")
    p.each(lambda m: m.tilt(lean, "x", (0, 0, 0)))
    if leg: t, f = H * .72, H * .4; a = math.degrees(math.atan((f - t * math.tan(math.radians(lean)) - 5) / t)); p.add("felt_dark", box(-22, -2, 0, 22, 0, t / math.cos(math.radians(a)), bevel=.6, skip="").tilt(-a, "x", (0, 0, 0)).move(0, -f, 1), light="vx")
    return p


def tumbler(x, y, z, fill=0, seg=18):
    m = [lathe(x, y, [(0, z + .8), (27, z + .8), (30.4, z + 3), (31, z + 6), (36, z + 88), (35.3, z + 89), (34.6, z + 88)], seg, 50, key=(x, y)), disc(x, y, 30, z + 10, seg)]
    return m + ([disc(x, y, 30.4 + fill * .06, z + 11 + fill, seg)] if fill else [])


def carafe(x, y, z, seg=22):
    """Glass and water: one skin only, because the glass material already counts a skin as a whole pane."""
    g = lathe(x, y, [(0, z + 1)] + curve([(39, z + 1), (46, z + 7), (49, z + 42), (45, z + 96), (30.5, z + 150), (23.2, z + 186), (24, z + 214), (29, z + 232)], 13) + [(28.3, z + 233), (27.4, z + 232)], seg, 50, key="carafe"); return g, disc(x, y, 43, z + 7.5, seg), disc(x, y, 38.4, z + 118, seg)


def drinks(name, x, y, z, deg=0, glasses=2):
    """Round tray with a carafe and two glasses."""
    t = Part(name + "_TRAY"); t.add("oak_smoked", lathe(x, y, [(140, z), (155, z + 3), (160, z + 14), (158.4, z + 15.4), (155.4, z + 14.4), (150, z + 5.6)], 40, 40), flat(circle(x, y, 150, 40), z + 5.6, grain="y"), light="vx"); g = Part(name + "_GLASS"); r = lambda u, v: (x + u * math.cos(math.radians(deg)) + v * math.sin(math.radians(deg)), y - u * math.sin(math.radians(deg)) + v * math.cos(math.radians(deg)))
    c = r(-48, -34); g.add("glass", *carafe(*c, z + 5.8), *[m for q in ((42, -72), (76, 12), (22, 62))[:glasses] for m in tumbler(*r(*q), z + 5.8)], light="none"); s = Part(name + "_STOPPER"); h = z + 5.8 + 210
    s.add("oak_smoked", lathe(*c, [(0, h), (20.5, h), (21.6, h + 10), (25, h + 22), (25, h + 36), (22, h + 41), (0, h + 41.6)], 18, 35), light="vx"); return [t, g, s]


def stem(x, y, z, key, to, n, L, wide=.27):
    """A branch that leans out of a vase: to = where its tip stands from the foot, n leaves of about the length L."""
    g = rng("stem", key); t = np.linspace(0, 1, 9); dx, dy, dz = to; path = np.c_[x + dx * t ** 1.7 - 12 * np.sin(t * 5), y + dy * t ** 1.5 + 8 * np.sin(t * 7), z + dz * (1.12 * t - .12 * t ** 2.4)]; bark = tube(path, 1.9, seg=5, key=key); leaves = []
    for k in range(n):
        f = .24 + .76 * k / (n - 1); i = min(int(f * 8), 7); p = path[i] + (path[i + 1] - path[i]) * (f * 8 - i); a = k * 2.4 + g.random() * .7; up = .3 + .6 * g.random(); l = L * (1.14 - .5 * f) * (.8 + .4 * g.random()); W = l * wide
        d = np.array([math.cos(a) * math.cos(up), math.sin(a) * math.cos(up), math.sin(up)]); q = np.array([-math.sin(a), math.cos(a), 0.]); m = np.cross(d, q); m *= np.sign(m[2]) or 1; rows = []
        for v, w in ((0, .1), (.22, .74), (.48, 1), (.76, .66), (1, .04)): c = p + d * (6 + l * v) - m * (l * .34 * v ** 2); rows.append([c + q * W * w * e + m * (abs(e) * W * w * .34) for e in (-1, 0, 1)])
        leaves.append(skin(rows, False, 60, ref=(0, 0, 1), key=(key, k)).vary(.2, key, k)); leaves.append(tube([p, p + d * 8], .8, seg=3, caps=False))
    return bark, leaves


def dome_lamp(name, x, y, z, lumen=400):
    """Table lamp: bronze foot, slim stem, bronze dome with an opal disc inside."""
    p = made(name, "table lamp with a metal dome, diameter 276 x 454"); S = 24; h = z + 330
    p.add("bronze", lathe(x, y, [(84, z), (85, z + 1.5), (85, z + 9), (83, z + 11), (12, z + 13), (7, z + 20)], 32, 35), cyl(x, y, 7, z + 12, h + 96, bevel=0, seg=14, skip="TB"), light="vx"); dome = curve([(138, 0), (134, 30), (116, 66), (78, 97), (34, 110), (0, 112)], 9)
    p.add("bronze", lathe(x, y, [(r, h + v) for r, v in dome], 36, 60), light="vx"); p.add("metal_white", lathe(x, y, [(r - 2.2 if r > 3 else 0, h + v - 2.2 * (v > 0)) for r, v in dome[:5]], 36, 60).flip(), light="vx"); p.add("bronze_brushed", lathe(x, y, [(135.8, h), (136, h - .8), (138.4, h - .8), (138, h)], 36, 30), cyl(x, y, 8, h + 111, h + 124, bevel=2, seg=14), light="vx")
    p.add("glow_30", flat(circle(x, y, 104, 28), h + 52, up=False), light="none"); return [p, Lamp(name + "_LIGHT", "area", (x, y, h + 46), lumen, 3000, size=(150, 150))]


def arm_lamp(name, x, y, z, deg, lumen=400, reach=430):
    """Slim working lamp: round foot, one upright, one arm with a flat light bar. deg = direction the arm points to (0 south, 90 east)."""
    p = made(name, f"working lamp with an arm, 464 high, reach {reach}"); a = math.radians(deg); d = np.array([math.sin(a), math.cos(a)]); q = np.array([d[1], -d[0]]); P = lambda u, v, h: (x + d[0] * u + q[0] * v, y + d[1] * u + q[1] * v, z + h)
    p.add("bronze", cyl(x, y, 82, z, z + 11, bevel=2, seg=36), tube([P(0, 0, 9), P(0, 0, 250), P(0, 0, 448)], 5, seg=10), tube([P(-64, 0, 424), P(150, 0, 440), P(reach, 0, 460)], 4.2, seg=10), cyl(x, y, 11, z + 418, z + 440, bevel=2, seg=16, skip=""), light="vx")
    bar = box(-13, 0, 0, 13, 340, 9, bevel=1.6, skip="").turn(deg, (0, 0)); o = P(reach - 250, 0, 444); p.add("bronze", bar.copy().move(*o), light="vx"); g = flat([-8.5, 8, 8.5, 332], -.4, up=False).turn(deg, (0, 0)).move(*o); p.add("glow_30", g, light="none"); c = P(reach - 80, 0, 436)
    return [p, Lamp(name + "_LIGHT", "area", c, lumen, 3000, size=(320, 16), along=(d[0], d[1], 0))]


def soft(path, n=14):
    """A line that lies as a cable lies: one smooth curve through the points, without overshooting."""
    p = np.array(path, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; t = np.unique(np.round(np.r_[np.linspace(0, s[-1], n), s], 3)); return np.stack([PchipInterpolator(s, p[:, k])(np.minimum(t, s[-1])) for k in range(3)], 1)


def cable(name, *path, r=2.1, n=14):
    p = Part(name); p.add("rubber", tube(soft(path, n), r, seg=6), light="vx"); return p


def dive(g, d, z, rim=33.):
    """The end of every cable: over the rim of the grommet g and down through its brush; d = direction it comes from, rim = outer radius."""
    at = lambda t, h: (*(np.array(g, float) - np.array(d) * t), z + h); return [at(rim + 11, 2.3), at(rim - 3, 4.5), at(rim * .5, 2.), at(4, -6)]


def wired(tag, x, y, deg, g, z, ring=True):
    """A monitor at x, y and its cable: down behind the neck, over the foot plate, across the top to the grommet g."""
    a = math.radians(deg); s, c = math.sin(a), math.cos(a); b = np.array((x - s * 66, y - c * 66)); d = np.array(g, float) - b; L = np.linalg.norm(d); d /= L; n = np.array([-d[1], d[0]]); du, dv = d[0] * c - d[1] * s, d[0] * s + d[1] * c
    e = min(124 / max(abs(du), 1e-6), (62 if dv < 0 else 128) / max(abs(dv), 1e-6)); f = lambda t, h, k=0.: (*(b + d * t + n * k), z + h); path = [f(0, 150), f(0, 18), f(min(20, e * .4), 9.8), f(e + 3, 9.7, 3)]           # e: where it leaves the plate
    if L - 44 > e + 40: path += [f(e + 17, 2.3, 7), f((e + L) / 2, 2.3, 13), *dive(g, d, z)]
    else: path += dive(g, d, z)[1:]
    out = [monitor(f"{tag}_MONITOR").at(x, y, deg, z), cable(f"{tag}_MONITOR_CABLE", *path)]
    if ring: p = Part(f"{tag}_GROMMET"); grommet(p, *g, z); out.append(p)
    return out


def lead(name, x, y, R, g, z, ring=False, bow=14):
    """The cable of a lamp or a telephone: from the rim of its foot (radius R) to the grommet g, with a little slack."""
    c = np.array((x, y), float); g = np.array(g, float); L = np.linalg.norm(g - c); d = (g - c) / L; n = np.array([-d[1], d[0]]); f = lambda t, b: c + d * (R + (L - R) * t) + n * b; k = .62 if ring else 1.
    p = cable(name, (*f(-.06, 0), z + 5), (*f(.1, 0), z + 2.2), (*f(.4, bow), z + 2.2), *([(*f(.62, bow * .4), z + 2.2)] if L - R > 120 else []), *dive(g, d, z, 33 * k), r=1.9)
    if ring: grommet(p, *g, z, k)
    return p


def spectacles(name):
    """Reading glasses lying open on a table: the front stands at y = 0, the sides point north."""
    p = Part(name); k = lambda m: m.tilt(-9, "x", (0, 0, 2)); t = np.linspace(0, 2 * math.pi, 20, endpoint=False); e = lambda v: np.sign(v) * np.abs(v) ** .8
    rim = lambda s: [(s * 34 + 25 * e(math.cos(a)), 0, 21 + 19.4 * e(math.sin(a))) for a in t]
    p.add("bronze", *[k(tube(rim(s), 1.5, seg=6, closed=True)) for s in (-1, 1)], k(tube([(-10, 0, 26), (-4, 1.5, 29.5), (4, 1.5, 29.5), (10, 0, 26)], 1.5, seg=6)), *[k(tube(bend([(s * 58, 0, 27), (s * 66, -1, 28), (s * 67, -9, 28), (s * 65, -96, 18), (s * 62, -138, 2)], 7, 2), 1.5, seg=6)) for s in (-1, 1)], light="vx")
    p.add("glass", *[k(upright(Polygon([(x, z) for x, _, z in rim(s)]), (0, 0), (1, 0), 0, 1, bevel=0, skip="BR")) for s in (-1, 1)], light="none"); return p


def valet(name, tint=.34):
    """Small leather tray with a fountain pen and a box of cards."""
    p = Part(name); o = lambda d: Polygon(rrect(-112 + d, -58 + d, 112 - d, 58 - d, 14 - d, 4)); p.add("leather_tan", prism(o(0).difference(o(4)), 3, 20, bevel=1.5, skip="B").tint(tint), prism(o(.8), 0, 4, bevel=1.2, skip="B").tint(tint), light="vx"); p.add("felt_dark", flat(o(4.2), 4.5, uv="local"), light="vx")
    p.add("bronze_brushed", spin(box(34, -26, 4.6, 92, 12, 13, bevel=1.4, skip="B"), 11, 63, -7), light="vx"); q = write("pen", "bronze").each(lambda m: m.turn(80, (0, 0)).move(-12, 26, 4.6)); p.items += q.items; return p


def mug(name, mat="ceramic", tint=1.):
    p = Part(name); p.add(mat, *[m.tint(tint) for m in (lathe(0, 0, [(0, 2), (28, 2), (31, 0), (38, 4), (40.5, 12), (41, 88), (40, 90), (38.4, 89), (37.6, 14), (0, 9)], 24, 40), tube(bend([(39, 0, 74), (68, 0, 72), (66, 0, 30), (39, 0, 24)], 18, 3), 5, seg=7, caps=False))], light="vx"); return p


def cup(name):
    """Coffee cup on its saucer."""
    p = Part(name); p.add("ceramic", lathe(0, 0, [(0, 2.5), (24, 2.5), (26, .6), (40, 2), (71, 9), (72.4, 10.4), (71, 11.2), (40, 5), (0, 4.4)], 30, 40), lathe(0, 0, [(0, 5), (20, 5), (22, 6.6), (33, 17), (40, 38), (42.4, 58), (41.2, 58.8), (39.6, 57), (37, 38), (29, 19), (0, 13)], 26, 45), tube(bend([(40.6, 0, 51), (60, 0, 50), (57, 0, 27), (36, 0, 24)], 12, 3), 3.4, seg=6, caps=False), light="vx"); p.add("bronze", disc(0, 0, 38.8, 50, 22), light="vx")
    p.add("steel", tube([(-48, -34, 13), (-20, -50, 11.6), (34, -56, 13), (52, -55, 15)], 1.5, seg=5), light="vx"); return p


def mobile(name):
    """A phone lying on its back."""
    p = made(name, "mobile phone, 73 x 150"); p.add("metal_dark", prism(rrect(-36.5, -75, 36.5, 75, 10, 4), .4, 8.2, bevel=1.4, skip="BT"), light="vx"); p.add("glass_black", flat(rrect(-35.1, -73.6, 35.1, 73.6, 8.6, 4), 8.2, uv="local"), light="vx"); return p


def folder(name, tint=.34):
    """Leather portfolio, A4, closed, with a tooled line."""
    p = Part(name); o = rrect(-119, -159, 119, 159, 7, 3); p.add("leather_tan", prism(o, .4, 4.6, bevel=1.4, skip="B").tint(tint), prism(o, 9.4, 13.6, bevel=1.4).tint(tint), box(-118.3, -157, 2, -114, 157, 12.2, bevel=1.6, skip="E").tint(tint), light="vx"); p.add("paper", box(-114, -154, 4.6, 114, 154, 9.4, bevel=0, skip="TB").tint(.9), light="vx")
    l = Polygon(o); p.add("leather_tan", flat(l.buffer(-9).difference(l.buffer(-10)), 13.9, uv="local").tint(np.array(tint) * .45), light="vx"); return p


def shade_lamp(name, x, y, z, lumen=420, a=168, b=142):
    """Table lamp with a linen shade, open above and below: its inside glows, two pools of light on desk and wall."""
    p = made(name, f"table lamp with a linen shade, diameter {2 * a} x 454"); lo, hi = z + 262, z + 452
    p.add("bronze", cyl(x, y, 80, z, z + 9, bevel=2, seg=36), cyl(x, y, 6, z + 150, hi - 8, bevel=0, seg=12, skip="TB"), *[tube([(x, y, hi - 12), (x + (b - 1) * math.cos(t), y + (b - 1) * math.sin(t), hi - 12)], 1.8, seg=5, caps=False) for t in (.4, 2.5, 4.6)], light="vx"); p.add("limestone", lathe(x, y, [(39, z + 9.4), (45, z + 15), (45, z + 150), (39, z + 157), (0, z + 157)], 30, 35), light="vx")
    p.add("fabric_sand", lathe(x, y, [(a, lo), (b, hi)], 44, 60), light="vx"); p.add("paper", lathe(x, y, [(a - 2.4, lo), (b - 2.4, hi)], 44, 60).flip(), light="vx"); p.add("bronze_brushed", *[lathe(x, y, [(r - 2.6, h - 1), (r + .8, h - 1), (r + .8, h + 1.6), (r - 2.6, h + 1.6)], 44, 30) for r, h in ((a, lo), (b, hi))], light="vx")
    p.add("glow_30", flat(circle(x, y, 62, 24), z + 352), flat(circle(x, y, 62, 24), z + 346, up=False), light="none"); return [p, Lamp(name + "_LIGHT", "area", (x, y, z + 340), lumen * .6, 3000, size=(110, 110)), Lamp(name + "_UPLIGHT", "area", (x, y, z + 358), lumen * .4, 3000, aim=(0, 0, 1), size=(110, 110))]


def potted(name, plant, variant, x, y, z, r=92, h=150, scale=1., turn=0, mat="pot", tint=1.):
    """A plant in a plain round pot."""
    p = Part(name); p.add(mat, lathe(x, y, [(0, z + .6), (r * .74, z + .6), (r * .8, z + 5), (r, z + h - 2), (r - 1.4, z + h), (r - 6, z + h), (r - 7, z + h - 2), (r - 9, z + h - 26)], 32, 40).tint(tint), light="vx"); p.add("soil", disc(x, y, r - 8, z + h - 20, 24), light="vx"); put(p, plant, x, y, z + h - 20, turn=turn, scale=scale, variant=variant); return p


def branch(name, x, y, z, stems, mat="leaf_b"):
    """Cut branches in a vase, stems = [(tip offset, leaves, length of a leaf)]."""
    s = Part(name)
    for k, (to, m, L) in enumerate(stems): bark, leaves = stem(x, y, z, (name, k), to, m, L); s.add("bark", bark); s.add(mat, *leaves)
    return s


def rail(name, F, u, w=560, z=1640):
    """Coat rail: a slim oak board on a bronze strip with four turned pegs."""
    p = made(name, f"coat rail with four pegs, {w} wide"); p.add("bronze", F.box(u - w / 2 + 12, u + w / 2 - 12, .5, 6, z - 24, z + 24, bevel=.5), light="vx"); p.add("oak_smoked", F.box(u - w / 2, u + w / 2, 6, 24, z - 32, z + 32, bevel=2, grain="x"), light="vx")
    for i in range(4): c = u - w / 2 + 70 + i * (w - 140) / 3; p.add("bronze", F.up(circle(0, 0, 8, 14), c, z, 62, 23.8, bevel=.6, skip="BT"), F.up(circle(0, 0, 15, 20), c, z, 11, 82, bevel=3, skip=""), light="vx")
    return p


def sit(p, z):
    """Put a thing down: its lowest point to the height z."""
    lo = min(m.P[..., 2].min() for _, m, _ in p.items) * 1000; return p.each(lambda m: m.move(0, 0, z - lo))


def waste_bin(name, x, y):
    p = made(name, "waste bin, diameter 252 x 320"); p.add("bronze", lathe(x, y, [(112, .5), (114, 2), (126, 318), (125, 320), (123.6, 318), (112, 8)], 32, 40), light="vx"); p.add("gap_dark", disc(x, y, 112, 9, 24), light="vx"); return p


def paper_tray(name, mat="leather_tan", tint=.55, sheets=3):
    """Flat leather tray 250 x 330 with a few sheets in it."""
    p = Part(name); o = sbox(-125, -165, 125, 165); p.add(mat, prism(o.difference(sbox(-120, -160, 120, 160)), 3, 30, bevel=1.4, skip="B").tint(tint), prism(o, 0, 4, bevel=1, skip="B").tint(tint), light="vx"); g = rng(name)
    for i in range(sheets): p.add("paper", spin(box(-105, -148, 4.4 + i * 3, 105, 148, 7 + i * 3, bevel=.3, skip="B"), g.random() * 3 - 1.5).tint(1 - .05 * (i % 2)), light="vx")
    return p


def phone(name):
    """Desk telephone: wedge with a small display, keys and the receiver on its left."""
    p = made(name, "desk telephone, 184 x 184"); w = lambda m: m.tilt(-14, "x", (0, 90, 0)).move(0, 0, 6)
    p.add("plastic_black", w(box(-92, -92, 0, 92, 92, 22, bevel=4, skip="B")), box(-80, -86, 0, 80, -64, 48, bevel=3, skip="B"), *[w(box(-84, v, 22, -34, v + 40, 48, bevel=8, skip="B")) for v in (-88, 48)], w(box(-80, -66, 36, -38, 66, 50, bevel=7, skip="")), light="vx"); p.add("glass_black", w(box(-16, -78, 22, 80, -26, 23.4, bevel=.6, skip="B")))
    p.add("metal_dark", w(caps([(-12 + c * 24, -12 + r * 21, 8 + c * 24, 4 + r * 21) for r in range(4) for c in range(3)] + [(64, -12 + r * 21, 80, 4 + r * 21) for r in range(4)], 22, 24.4, 1)), light="vx"); return p


# ------------------------------------------------------------------ the four cabins
def on_shelf(tag, F, us, n):
    """Four to six things on the wall shelf: never the same in two cabins."""
    z = LINE + .3; V = lambda u, v=PT: F.at(u, v); mid = lambda u, v: V(u, v); out = []
    def lean(i, motif, w, h, u, lay=0, **k): f = small_frame(f"{tag}_SHELF_FRAME_{i}", motif, w, h, **k); H = h + 2 * (k.get("edge", 10) + k.get("mount", 18)); x, y = V(u, lay or PT + 1 + H * math.sin(math.radians(7))); out.append(f.at(x, y, "N", z)); return y if lay else PT + 17 + H * math.sin(math.radians(7))
    def row(i, u, books): p = Part(f"{tag}_SHELF_BOOKS_{i}"); stand_row(p, lambda a, b: F.at(u + a, 116 - b), books, z); out.append(p)
    def prop(i, name, u, v=72, **k): p = Part(f"{tag}_SHELF_THING_{i}"); put(p, name, *V(u, v), z, **k); out.append(sit(p, z)); return p
    a, b = us[1], us[3]
    if n == 1: q = lean(1, "art_2", 190, 190, a + 210, mount=26); lean(2, "art_3", 98, 130, a + 356, q, edge=7, mount=12, mat="oak_light"); prop(1, "bowl_wood", a + 640, scale=.72, turn=20); prop(2, "vase_bottle", b - 250, scale=.46)
    if n == 2: prop(1, "jug_handle", a + 190, scale=.5, turn=150); pebbles(out, tag, V(a + 560, 74), z); lean(1, "art_4", 210, 150, b - 320, mount=22, mat="oak_light")
    if n == 3: lean(1, "art_1", 242, 140, a + 260, mount=22); prop(1, "vase_shoulder", a + 620, scale=.42); arch_(out, tag, V(b - 260, 72), z)
    if n == 4: q = lean(1, "art_3", 150, 200, b - 190, mount=24); lean(2, "art_2", 92, 92, b - 322, q, edge=7, mount=12, mat="oak_light"); prop(1, "vase_bottle", a + 250, scale=.46); prop(2, "bowl_wood", a + 440, scale=.7, turn=-25); pebbles(out, tag, V(b - 620, 74), z)
    return out


def pebbles(out, tag, at, z):
    """Three balanced river stones on a small bronze plate."""
    p = Part(f"{tag}_STONES"); x, y = at; p.add("bronze", box(x - 52, y - 34, z, x + 52, y + 34, z + 8, bevel=1.5, skip="B"), light="vx"); h = z + 8.2
    for i, (rx, ry, rz, dx, mat, c) in enumerate(((47, 31, 15, 0, "stone_brand", .8), (35, 25, 12.5, 6, "limestone", .95), (21, 17, 10, -3, "stone_top", .9))):
        t = np.linspace(0, 2 * math.pi, 22, endpoint=False); s = np.linspace(-math.pi / 2, math.pi / 2, 11); p.add(mat, skin([[(x + dx + rx * math.cos(b) ** .8 * math.cos(a), y + ry * math.cos(b) ** .8 * math.sin(a), h + rz + rz * math.sin(b)) for a in t] for b in s], True, 70).tint(c), light="vx"); h += 2 * rz - .6
    out.append(p)


def arch_(out, tag, at, z):
    """A small half ring of stone beside a bronze ball."""
    p = Part(f"{tag}_ARCH"); x, y = at; o = Polygon([(-62, 0), *[(-62 * math.cos(t), 42 + 62 * math.sin(t)) for t in np.linspace(0, math.pi, 17)], (62, 0), (30, 0), *[(30 * math.cos(t), 42 + 30 * math.sin(t)) for t in np.linspace(0, math.pi, 13)], (-30, 0)])
    p.add("limestone", upright(o, (x + 1, y - 22), (x, y - 22), z, 44, bevel=2, skip="", back=-44).tint(.9), light="vx"); r = 21; p.add("bronze_brushed", lathe(x + 104, y, [(0, z), (8, z + .8)] + [(r * math.cos(t), z + r + r * math.sin(t)) for t in np.linspace(-1.1, 1.45, 8)] + [(0, z + 2 * r)], 18, 70), light="vx"); out.append(p)


def cabin(n):
    tag = f"CABIN_0{n}"; id = f"CABIN-0{n}"; x0, y0, x1, y1 = pl.furn_rect(f"{id}-DESK"); chair = pl.FURN[f"{id}-CHAIR"]["center"][0]; z = DT + .3; zr = RT + .3; out = []; T = lambda s: f"{tag}_{s}"
    F, us, w = cabin_wall(tag, n); out += w + [desk(tag, f"{id}-DESK", chair, (GREIGE, ESPRESSO, ESPRESSO, GREIGE)[n - 1])] + ret(tag, f"{id}-RETURN", 1, 7163 - PT, reach=(265, 265, 265) if n < 4 else (240, 240, 206)) + on_shelf(tag, F, us, n); room = pl.ROOMS[id].bounds
    west = Face((x0, 7163), (x0, 4265)); east = Face((room[2], 4265), (room[2], 7163)); wy = lambda y: 7163 - y; rx, ry = x0 + 225, y1 + 498                # u on the west wall from a y; middle of the return
    out.append(waste_bin(T("BIN"), x1 - 250, y0 + 330)); tint = (1.1, .95, 1.)
    def screen(x, y, deg): out.extend(wired(tag, x, y, deg, (x0 + 168, y0 + 372), z, False))
    def type_(x, y, deg, **k): out.append(keyboard(T("KEYBOARD"), **k).at(x, y, deg, z)); out.append(mouse(T("MOUSE"), k.get("key", "plastic_black")).at(x + 290, y + 8, deg - 9, z))
    def books(x, y, h, turn, *q):
        p = Part(T("BOOKS"))
        for mat, w, d, t, deg, c in q: h = book(p, mat, w, d, t, x, y, h, deg, c, turn)
        out.append(p)
    def note(x, y, deg, *a, **k): out.extend(q.each(lambda m: m.turn(deg).move(x, y, z)) for q in notebook(T("NOTEBOOK"), *a, **k))
    def vase(name, x, y, h, scale, tint, mouth, stems, turn=0): v = Part(T("VASE")); put(v, name, x, y, zr, scale=scale, tint=tint, turn=turn); out.append(sit(v, zr)); out.append(branch(T("BRANCH"), x, y, zr + mouth, stems))
    if n == 1:
        screen(x0 + 470, y0 + 250, 36); type_(chair - 60, y1 - 196, 2); out.extend(arm_lamp(T("LAMP"), x0 + 1330, y0 + 138, z, -50)); note(x1 - 240, y1 - 250, -6, "book_c")
        out.extend(drinks(T("WATER"), rx + 6, ry + 230, zr, 30)); out.append(phone(T("PHONE")).at(x0 + 196, y0 + 590, 30, z)); out.append(lead(T("PHONE_CABLE"), x0 + 196, y0 + 590, 84, (x0 + 172, y0 + 376), z)); out.append(lead(T("LAMP_CABLE"), x0 + 1330, y0 + 138, 82, (x0 + 1204, y0 + 86), z, True, 5)); books(rx + 10, ry - 220, zr, "E", ("book_b", 260, 196, 30, 3, 1), ("book_c", 232, 168, 21, -5, 1.1)); out.append(art(T("ART"), west, wy(5820), 1500, "art_4", 840, 600, 78))
    if n == 2:
        out.append(laptop(T("LAPTOP")).at(x0 + 720, y0 + 300, 24, z)); type_(chair - 78, y1 - 190, -2, body="metal_white", key="plastic_white", tint=.62); out.extend(dome_lamp(T("LAMP"), x0 + 210, y0 + 190, z)); out.append(lead(T("LAMP_CABLE"), x0 + 210, y0 + 190, 85, (x0 + 170, y0 + 368), z, bow=6)); out.append(cable(T("LAPTOP_CABLE"), (x0 + 583, y0 + 268, z + 124), (x0 + 560, y0 + 279, z + 122), (x0 + 520, y0 + 300, z + 2.4), (x0 + 400, y0 + 372, z + 2.4), (x0 + 250, y0 + 362, z + 2.4), *dive((x0 + 168, y0 + 372), (-.99, .12), z), r=1.9, n=22)); books(rx, ry - 260, zr, "E", ("book_c", 262, 198, 31, 4, 1.1), ("book_b", 240, 176, 24, -3, .95), ("leather_tan", 214, 150, 19, 7, .5))
        vase("vase_shoulder", rx - 30, ry + 240, zr, .8, .9, 205, [((150, -70, 410), 20, 96), ((-60, 60, 350), 17, 88), ((70, 130, 330), 16, 84), ((10, -120, 300), 14, 80)]); note(x1 - 262, y1 - 246, 5, "book_c", open=True); out.append(cup(T("CUP")).at(x1 - 380, y0 + 190, 200, z)); out.append(art(T("ART"), west, wy(5850), 1500, "art_3", 570, 760, 90)); out.append(rail(T("COAT_RAIL"), east, 6560 - 4265))
    if n == 3:
        screen(x0 + 440, y0 + 280, 42); type_(chair - 20, y1 - 200, 1); out.extend(arm_lamp(T("LAMP"), x0 + 1560, y0 + 138, z, -62)); out.append(paper_tray(T("TRAY"), tint=ESPRESSO).at(rx, ry - 190, 92, zr)); out.append(potted(T("PLANT"), "fern_low", "d", rx - 10, ry + 250, zr, 84, 128, .5, 40)); note(x1 - 190, y1 - 196, -4, "book_b"); out.append(lead(T("LAMP_CABLE"), x0 + 1560, y0 + 138, 82, (x0 + 1434, y0 + 86), z, True, 5))
        out.append(mug(T("MUG"), tint=.3).at(x1 - 560, y0 + 196, 140, z)); out.append(folder(T("FOLDER"), GREIGE).at(x1 - 860, y0 + 190, 84, z)); out.append(art(T("ART"), west, wy(5840), 1500, "art_2", 640, 640, 84))
    if n == 4:
        screen(x0 + 575, y0 + 236, 48); type_(chair - 90, y1 - 212, 3); out.extend(dome_lamp(T("LAMP"), x0 + 186, y1 - 99, z)); out.append(lead(T("LAMP_CABLE"), x0 + 186, y1 - 99, 85, (x0 + 171, y0 + 378), z)); out.append(spectacles(T("GLASSES")).each(lambda m: m.turn(4).move(-78, 34, 9.3).turn(-9, (0, 0)).move(chair + 410, y1 - 236, z))); books(rx + 20, ry + 250, zr, "E", ("book_b", 268, 200, 28, 3, .9), ("book_c", 246, 182, 22, -4, 1.1), ("leather_tan", 208, 148, 17, 6, .5)); note(chair + 410, y1 - 236, -9, "book_c", open=True)
        out.append(cup(T("CUP")).at(chair + 130, y0 + 170, 250, z)); out.append(mobile(T("MOBILE")).at(x0 + 610, y1 - 270, 12, z)); vase("vase_shoulder", rx - 30, ry - 60, zr, .74, .42, 190, [((170, -60, 400), 21, 96), ((-40, 100, 360), 18, 90), ((90, 150, 320), 17, 84), ((30, -140, 330), 16, 82), ((-90, -20, 270), 13, 76)]); out.append(art(T("ART"), west, wy(5640), 1500, "art_1", 1040, 601, 84))
    return out


# ------------------------------------------------------------------ the two head cabins
def head_wall(tag, p0, p1, n, span, motif, u_art, w, h):
    """One ribbed field, beside it flat veneer standing 12 mm further out: the step hides a line of light that grazes the ribs."""
    F = Face(p0, p1); p = Part(f"{tag}_WALL", coll="SHELL"); a = span + 26; us = np.linspace(a, F.L - 2, 4); deep = 36; zs = (64, CH - 10)
    p.add("oak_smoked", ribs([F.at(.5, 11), F.at(span, 11)], zs, n, 11, 5, .07, tag), light="vx"); veneer(p, F, us, [zs], tag, deep); ground(p, F, us[1:3], wide=[(span - 6, a + 5)])
    p.add("bronze", F.box(a - 7, a + 1, 12, deep - 1, *zs, bevel=.8, skip="K"), light="vx"); s = Part(f"{tag}_LIGHT_LINE"); s.add("glow_30", wall(F.at(a - 8, 21), F.at(a - 8, 33), zs[0] + 4, zs[1] - 4), light="none")
    return F, us, [p, s, Lamp(f"{tag}_WALL_LIGHT", "area", (*F.at(a - 13, 28), sum(zs) / 2), 620, 3000, aim=(*(-F.d * .97 - F.o * .24), 0), size=(zs[1] - zs[0] - 20, 10), along=(0, 0, 1)), art(f"{tag}_ART", F, u_art if u_art else (us[1] + us[2]) / 2, 1500, motif, w, h, 84, deep + .5)]


def head_desk(tag, id, cx, top, tint):
    """Desk with two round corners: thin top with a leather field and a fine bronze line, below it a ribbed oak body that follows the corners."""
    x0, y0, x1, y1 = pl.furn_rect(id); p = drawn(f"{tag}_DESK", id, f"executive desk with round corners, {'stone' if top == 'stone_top' else 'smoked oak'} top with a leather field, ribbed oak body", DT); e = x1 - 1; ring = lambda d, r=100: rrect(x0 + d, y0 + d, e, y1 - d, [max(r - d, 1), 0, 0, max(r - d, 1)], 7); k = x0 + 268; u = DT - 24
    hole = inlay(p, cx, y1 - 478, y1 - 52, 800, DT, tint, tag); line = Polygon(ring(30)).difference(Polygon(ring(33))); p.add("bronze_brushed", flat(line, DT - .1, uv="local"), light="vx"); up, rim = slab(ring, DT, 24, 8, 15, holes=[hole, line], key=tag); p.add(top, up, light="lm"); p.add(top, rim, light="vx")
    frame = Polygon(ring(27)).difference(Polygon(ring(62)).union(sbox(e - 20, y0 + 62, e + 5, y1 - 62))); p.add("bronze_brushed", prism(frame, u - 7, u - .4, bevel=.6, skip="T"), light="vx"); q = 40; r = 60; z1 = u - 6
    path = [(e, y0 + q), (x0 + q + r, y0 + q)] + [(x0 + q + r - r * math.sin(t), y0 + q + r - r * math.cos(t)) for t in np.linspace(0, math.pi / 2, 9)[1:]] + [(x0 + q + r - r * math.cos(t), y1 - q - r + r * math.sin(t)) for t in np.linspace(0, math.pi / 2, 9)] + [(k, y1 - q)]
    L = sum(math.dist(a, b) for a, b in zip(path, path[1:])); p.add("oak_smoked", ribs(path, (70, z1), round(L / 30), 10, 5, .07, (tag, "body")), light="vx")
    body = Polygon(path + [(k, y0 + q + 30), (e, y0 + q + 30)]); p.add("bronze", prism(body.buffer(-9), 0, 71, bevel=0, skip="TB"), light="vx"); p.add("gap_dark", flat(body.buffer(-4), 70.4, up=False), light="vx")
    p.add("oak_smoked", box(k - 2, y0 + q + 30, 70, k + 14, y1 - q + 6, z1, bevel=1.5, skip="TBW", grain="z"), box(k + 14, y0 + q + 16, 70, e - 380, y0 + q + 30, z1, bevel=0, skip="TBNEW", grain="z"), light="lm")
    p.add("oak_smoked", box(e - 384, y0 + q + 16, 64, e - 10, y1 - 2, z1, bevel=1.5, skip="TNBE", grain="z", key=(tag, "box")), light="lm"); p.add("bronze", box(e - 350, y0 + q + 16, 0, e - 12, y1 + 2, 62, bevel=0, skip="TNBES"), light="vx"); return p


def storage(tag, id, bays, left=9):
    """Low storage under the windows: push-to-open doors and one open niche with its own light. bays = [(kind, width)] from the west; kinds: E, W = door and the side its leaf lies from the hinge, N = niche, F = fixed front; left = filler beside the west wall, wide enough for a door to pass the veneer."""
    x0, y0, x1, y1 = pl.furn_rect(id); p = drawn(f"{tag}_STORAGE", id, "low storage cabinet, smoked oak with a stone top", ST); zt, zb = ST - 28, 66; yf = y0 + 4; a, b = x0 + left, x1 - 9; f = (b - a) / sum(w for _, w in bays); out = [p]; F = Face((b, yf), (a, yf))
    p.add("stone_top", box(x0 + .5, y0, ST - 24, x1 - .5, y1 - 1, ST, bevel=2, skip="SBEW", key=(tag, "top")), light="lm"); p.add("stone_top", flat([x0 + .5, y0 + 2, x1 - .5, y0 + 40], ST - 24, up=False), light="vx"); p.add("gap_dark", box(a, y0 + 20, zt, b, y0 + 22, ST - 24, bevel=0, skip="TBSEW"), light="vx")
    p.add("bronze", box(x0 + 10, y0 + 46, 0, x1 - 10, y0 + 48, 62, bevel=0, skip="TBSEW"), light="vx"); p.add("gap_dark", flat([a, y0 + 6, b, y0 + 60], 63, up=False), light="vx"); u = a
    for x, y in ((x0 + 1, a - 2), (b + 2, x1 - 1)): p.add("oak_smoked", box(x, yf + 3, zb, y, yf + 20, zt, bevel=0, skip="TBS", grain="z"), light="vx")
    for i, (kind, w) in enumerate(bays):
        v = u + w * f; l, r = u + 2, v - 2; h = (zb + zt) / 2; n = f"{tag}_STORAGE_{i + 1}"; j = sum(k != "N" for k, _ in bays[:i])      # j counts the doors: 0 and 1, 2 and 3 open like a book
        panel = lambda: F.book(box(l, yf, zb, r, yf + 20, zt, bevel=1.5, grain="z"), b - (u if j % 2 else v), 1 if j % 2 else -1, tag, "doors", j // 2).vary(.025, tag, "door", i)
        if kind == "N":
            o = F.up(sbox(-(r - l) / 2, zb, (r - l) / 2, zt).difference(sbox(-(r - l) / 2 + 9, zb + 9, (r - l) / 2 - 9, zt - 9)), b - (l + r) / 2, 0, 24, -24, bevel=1); p.add("bronze", o, light="vx"); d = yf + 372; p.add("oak_smoked", hollow(l + 8, yf + 2, zb + 8, r - 8, d, zt - 8, "N"), light="lm")
            p.add("bronze", box(l + 8, yf + 34, h - 24, r - 8, d, h - 14, bevel=1, skip="SEW"), light="vx"); s = Part(f"{n}_LIGHT"); s.add("metal_dark", box(l + 20, yf + 28, zt - 15, r - 20, yf + 44, zt - 9.5, bevel=.5, skip="T"), light="vx"); s.add("glow_30", flat([l + 23, yf + 31, r - 23, yf + 41], zt - 15.5, up=False), light="none")
            out += [s, Lamp(f"{n}_LAMP", "area", ((l + r) / 2, yf + 36, zt - 21), 110, 3000, aim=(0, .35, -.94), size=(r - l - 50, 9), along=(1, 0, 0))]; out += niche(tag, l + 10, r - 10, yf + 60, zb + 9.3, h - 13.7)
        else:
            if kind == "F": p.add("oak_smoked", panel(), light="lm")
            else:
                d = made(f"{n}_DOOR", f"door of {id}", coll="FURNITURE", move=hinge(l if kind == "E" else r, yf, kind, "N", open=0.0, name=f"{n}_DOOR")); d.add("oak_smoked", panel()); out.append(d); p.add("oak_smoked", hollow(l + 7, yf + 23, zb, r - 7, y1 - 24, zt, "N"), light="vx")
                s = Part(f"{n}_INSIDE"); s.add("oak_smoked", box(l + 7, yf + 50, h - 9, r - 7, y1 - 24, h + 9, bevel=1, skip="SEW"), light="vx"); g = rng(tag, i); m = l + 16
                while m < r - 120: t = 34 + int(g.integers(3)) * 10; s.add(("book_c", "book_b")[int(g.integers(2))], box(m, yf + 66 + g.random() * 9, zb + .6, m + t, yf + 350, zb + 268, bevel=1.2, skip="B", grain="z").vary(.1, tag, m)); m += t + 1.5
                s.add(("fabric_taupe", "fabric_sand")[i % 2], box(l + 30, yf + 70, h + 9.6, l + 290, yf + 360, h + 160, bevel=3, skip="B")); s.add("bronze", box(l + 130, yf + 69, h + 92, l + 190, yf + 70.5, h + 110, bevel=.5, skip="S")); out.append(s)
                if r - l > 410: s.add("paper", spin(box(r - 110, yf + 90, h + 9.6, r - 22, yf + 300, h + 60, bevel=.8, skip="B"), -2, r - 66, yf + 200))
            p.add("oak_smoked", box(r - 7, yf + 22, zb, r + 11, yf + 23, zt, bevel=0, skip="TBSEW", grain="z"), light="vx")
        if i and bays[i - 1][0] == "N": p.add("oak_smoked", box(l - 11, yf + 21.5, zb, l + 7, yf + 22.5, zt, bevel=0, skip="TBSEW", grain="z"), light="vx")
        u = v
    return out


def niche(tag, l, r, y, z0, z1):
    """What stands in the open niche: books upright and lying, a bowl, two vessels."""
    b = Part(f"{tag}_NICHE_BOOKS"); g = rng(tag, "niche"); at = lambda u, v: (r - u, y + 10 + v); row = []; mats = (("book_b", 1.), ("book_c", 1.1), ("book_b", .8), ("leather_tan", .45), ("book_b", 1.12), ("book_c", .8))
    while sum(q[1] + .8 for q in row) < min(r - l - 330, 250): m, c = mats[int(g.integers(6))]; row.append((m, 17 + g.random() * 22, 205 + g.random() * 62, 150 + g.random() * 40, c))          # the lying ones need 290
    stand_row(b, at, row, z0); h = z0
    for m, w, d, t, deg, c in (("book_b", 258, 200, 27, 2, .92), ("book_c", 236, 176, 20, -4, 1.1)): h = book(b, m, w, d, t, l + 150, y + 125, h, deg, c, "N")
    v = Part(f"{tag}_NICHE_BOWL"); put(v, "bowl_wood", l + 150, y + 120, h, scale=.9, turn=30); sit(v, h); s = Part(f"{tag}_NICHE_VASE"); k = (r - l < 500) * 1; put(s, "vase_bottle", r - 120 + 40 * k, y + 120, z1, scale=.62, tint=.5); sit(s, z1); t = Part(f"{tag}_NICHE_THINGS"); h = z1
    x = l + 170 - 28 * k
    for m, w, d, e, deg, c in (("book_c", 250, 190, 24, -3, 1), ("book_b", 222, 164, 18, 5, 1)): h = book(t, m, w, d, e, x, y + 130, h, deg, c, "N")
    t.add("limestone", *[lathe(x, y + 130, [(0, h), (34, h), (40, h + 5), (46, h + 26), (40, h + 46), (34, h + 50), (29, h + 46), (34, h + 26), (0, h + 12)], 28, 50)], light="vx"); return [b, v, s, t]


def head(n):
    tag = f"HEAD_CABIN_0{n}"; id = f"HEAD-CABIN-0{n}"; x0, y0, x1, y1 = pl.furn_rect(f"{id}-DESK"); chair = pl.FURN[f"{id}-CHAIR"]["center"][0]; z = DT + .3; zr = RT + .3; zs = ST + .3; T = lambda s: f"{tag}_{s}"; out = []; q = pl.furn_rect(f"{id}-STORAGE"); rx, ry = x1 - 200, y1 + 450
    p0, p1 = [c[1:3] for c in pl.CLAD if c[0] == "cabins" and (c[1][0] == 15225 if n == 1 else c[1][0] == 15300)][0]
    def note(x, y, deg, *a, **k): out.extend(t.each(lambda m: m.turn(deg).move(x, y, z)) for t in notebook(T("NOTEBOOK"), *a, **k))
    def books(x, y, h, turn, *l, name="BOOKS"):
        p = Part(T(name))
        for mat, w, d, t, deg, c in l: h = book(p, mat, w, d, t, x, y, h, deg, c, turn)
        out.append(p); return h
    if n == 1:
        out += head_wall(tag, p0, p1, 26, 1090, "art_4", 0, 1120, 800)[2] + [head_desk(tag, f"{id}-DESK", chair, "stone_top", .42)] + ret(tag, f"{id}-RETURN", -1, reach=(172, 172, 138)) + storage(tag, f"{id}-STORAGE", [("N", 472), ("E", 313), ("F", 313), ("F", 313)])
        s = Face((13794, 23459), (12670, 23459)); out.append(art(T("ART_2"), s, 560, 1500, "art_3", 480, 640, 76)); out.extend(wired(tag, x1 - 330, y0 + 236, -34, (x1 - 150, y0 + 120), z)); out.append(keyboard(T("KEYBOARD")).at(chair + 10, y1 - 180, 1, z)); out.append(mouse(T("MOUSE")).at(chair + 300, y1 - 176, -8, z))
        out.extend(shade_lamp(T("LAMP"), rx - 41, ry + 230, zr, a=158, b=134)); out.append(lead(T("LAMP_CABLE"), rx - 41, ry + 230, 80, (x1 - 66, ry + 112), zr, True, 5)); out.append(valet(T("VALET")).at(x0 + 296, y1 - 396, 5, z)); note(x0 + 272, y1 - 190, 7, "book_c", pen=False); out.append(paper_tray(T("TRAY"), "leather_tan", .34).at(rx, ry - 220, 3, zr)); out.append(small_frame(T("FRAME"), "art_2", 130, 130, leg=True).at(x0 + 300, y0 + 200, 24, z)); out.append(cup(T("CUP")).at(chair - 60, y0 + 170, 200, z))
        out.append(potted(T("PLANT"), "anthurium_low", "e", q[0] + 1010, q[1] + 250, zs, 96, 150, .9, 30, "limestone", .92)); books(q[0] + 260, q[1] + 240, zs, "N", ("book_b", 290, 220, 30, 3, .95), ("book_c", 262, 190, 24, -4, 1.1)); v = Part(T("VASE")); put(v, "vase_bottle", q[0] + 560, q[1] + 260, zs, scale=.9, tint=.45); out.append(sit(v, zs))
    else:
        out += head_wall(tag, p0, p1, 27, 1144, "art_1", 24144 - 22195, 1000, 578)[2] + [head_desk(tag, f"{id}-DESK", chair, "oak_smoked", ESPRESSO)] + ret(tag, f"{id}-RETURN", -1, None, "oak_smoked", (172, 172, 138)) + storage(tag, f"{id}-STORAGE", [("E", 344), ("E", 344), ("N", 530), ("E", 344), ("E", 344)], 41)
        s = Face((17852, 23659), (17256, 23659)); out.append(art(T("ART_2"), s, 298, 1500, "art_2", 310, 310, 66)); out.extend(wired(tag, x1 - 168, y1 + 340, -86, (x1 - 62, y1 + 160), zr)); out.append(keyboard(T("KEYBOARD")).at(x1 - 318, y1 + 350, -88, zr)); out.append(mouse(T("MOUSE")).at(x1 - 322, y1 + 640, -80, zr))
        out.extend(shade_lamp(T("LAMP"), x1 - 190, y0 + 200, z)); out.append(lead(T("LAMP_CABLE"), x1 - 190, y0 + 200, 80, (x1 - 58, y0 + 316), z, True, 5)); out.append(valet(T("VALET"), ESPRESSO).at(x0 + 262, y1 - 250, 78, z)); note(chair - 90, y1 - 262, 8, "book_c", open=True); out.append(folder(T("FOLDER"), GREIGE).at(chair + 300, y1 - 250, -6, z)); out.append(small_frame(T("FRAME"), "art_4", 150, 107, leg=True).at(chair - 10, y0 + 150, -20, z))
        v = Part(T("DESK_PLANT")); put(v, "haworthia_desk", x1 - 170, y1 - 176, z, turn=35); out.append(sit(v, z)); out.append(potted(T("PLANT"), "anthurium_low", "c", q[0] + 364, q[1] + 268, zs, 104, 170, .8, 90)); h = books(q[0] + 1480, q[1] + 236, zs, "N", ("book_b", 300, 224, 32, 3, .95), ("book_c", 270, 196, 24, -4, 1.1))
        v = Part(T("BOWL")); put(v, "bowl_wood", q[0] + 1480, q[1] + 236, h, scale=1.05, turn=40); out.append(sit(v, h)); v = Part(T("VASE")); put(v, "vase_bottle", q[0] + 980, q[1] + 260, zs, scale=.95, tint=.12); out.append(sit(v, zs))
    return out


def build():
    return [t for n in (1, 2, 3, 4) for t in cabin(n)] + [t for n in (1, 2) for t in head(n) if t]
