"""Lift lobby, lifts, reception, waiting corner and the storage pieces beside them.
Drawn are the places and outlines (plan.py). Every height, joint, finish and light in here is a proposal."""
import math
import numpy as np
from shapely.geometry import Polygon, Point, box as sbox
import kit
from kit import *
import plan as pl
from gltf import put

F = pl.furn_rect
W = pl.WALLS


# ---------------------------------------------------------------- small helpers
def shrink(p, d): return p.buffer(-d, join_style=2, mitre_limit=8)
def upward(m):
    """Turn a mesh so that it looks up."""
    n, a = kit._flat(m.P); return m if (n[:, 2] * a).sum() >= 0 else m.flip()
def grain(m, k=.85, *key):
    """Tall veneer: stretch the figure along the grain (U), so that the one metre repeat of the map does not show, and start somewhere else."""
    m.UV = m.UV * [k, 1.]; return m.shift_uv(*key).vary(.05, *key) if key else m
def bar(a, b, z0, z1, **k): return box(min(a[0], b[0]), min(a[1], b[1]), z0, max(a[0], b[0]), max(a[1], b[1]), z1, **k)
def turned(letter, facing): return "SENW"[("SENW".index(letter) + "SENW".index(facing)) % 4]
def placed(x, y, X, Y, facing):
    """Plan point of a local point (x, y) of a thing whose front looks to facing (local frame: front looks south)."""
    return {"S": (X + x, Y + y), "E": (X + y, Y - x), "N": (X - x, Y - y), "W": (X - y, Y + x)}[facing]


def outlines(text, height, spacing=0.0):
    """Like kit.letters, but strokes that overlap in the font become one shape (kit.letters cuts holes there)."""
    from fontTools.pens.recordingPen import DecomposingRecordingPen
    kit.letters("A", 10); f, gs, cm, cap = kit._fonts["assets/fonts/letters.ttf"]; k = height / cap; x = 0.0; out = []; lerp = lambda a, b, t: (a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t)
    for ch in text:
        g = gs[cm[ord(ch)]]; pen = DecomposingRecordingPen(gs); g.draw(pen); rings = []; cur = []
        for op, a in pen.value:
            if op == "moveTo": cur = [a[0]]
            elif op == "lineTo": cur.append(a[0])
            elif op == "qCurveTo":
                for i, c in enumerate(a[:-1]): e = a[-1] if i == len(a) - 2 else lerp(c, a[i + 1], .5); q = cur[-1]; cur += [lerp(lerp(q, c, t), lerp(c, e, t), t) for t in np.linspace(0, 1, 7)[1:]]
            elif op == "curveTo": q = cur[-1]; b, c, d = a; cur += [lerp(lerp(lerp(q, b, t), lerp(b, c, t), t), lerp(lerp(b, c, t), lerp(c, d, t), t), t) for t in np.linspace(0, 1, 11)[1:]]
            elif op in ("closePath", "endPath"): rings.append(cur)
        rings = [r for r in rings if len(r) > 2]
        if rings:
            area = [sum(p[0] * q[1] - q[0] * p[1] for p, q in zip(r, r[1:] + r[:1])) / 2 for r in rings]; way = np.sign(area[int(np.argmax(np.abs(area)))]); one = lambda s: unary_union([Polygon(r).buffer(0) for r, a in zip(rings, area) if np.sign(a) == s]) if any(np.sign(a) == s for a in area) else Polygon()
            out += [Polygon([(p[0] * k + x, p[1] * k) for p in q.exterior.coords], [[(p[0] * k + x, p[1] * k) for p in h.coords] for h in q.interiors]) for q in polys(one(way).difference(one(-way)).simplify(cap * .0006))]
        x += g.width * k + spacing * height
    return out, x - spacing * height


def stone(m, key, s, t, ku=1.3, amp=1.0, dice=80):
    """Lay stone_brand on a slab so that its bands flow in slow waves like a real vein cut. s, t: functions of the corner places (metres) that give the run along the slab and the height; mirror t for a book match."""
    m = m.dice(dice); X = m.P; s, t = s(X), t(X); f = rng("stone", key).random(8) * 6.283; w = 2 * np.pi
    d = .052 * np.sin(w * s / 1.9 + f[0] + .6 * np.sin(w * t / 1.3 + f[1])) + .021 * np.sin(w * s / .83 + f[2] + 1.2 * np.sin(w * t / .7 + f[3])) + .008 * np.sin(w * s / .39 + f[4] + 1.4 * np.sin(w * t / .45 + f[5]))
    m.UV = np.stack([s * ku + f[6] + .05 * np.sin(w * t / .9 + f[7]), t + f[7] / 6.283 * 2.4 + d * amp], -1); return m


def spline(pts, n=5):
    """Smooth line through points (for turned profiles)."""
    p = np.array([pts[0], *pts, pts[-1]], float); out = []
    for a, b, c, d in zip(p, p[1:], p[2:], p[3:]): out += [tuple(.5 * (2 * b + (c - a) * t + (2 * a - 5 * b + 4 * c - d) * t * t + (3 * b - a - 3 * c + d) * t ** 3)) for t in np.linspace(0, 1, n, endpoint=False)]
    return out + [tuple(pts[-1])]


def leaf(at, way, L, w, key, droop=.35):
    """One narrow leaf from a point in a direction: folded a little along the middle, bent down at the tip."""
    d = np.array(way, float); d /= np.linalg.norm(d); g = rng("leaf", key); side = np.cross(d, [0, 0, 1.]); side = side / (np.linalg.norm(side) + 1e-9); up = np.cross(side, d); a = (g.random() - .5) * 1.4; side, up = side * math.cos(a) + up * math.sin(a), up * math.cos(a) - side * math.sin(a); G = []
    for t, k in ((0, .12), (.16, .62), (.42, 1), (.72, .74), (.93, .24), (1, .05)): c = np.array(at) + d * L * t + np.array([0, 0, -1.]) * droop * L * t * t; G.append([c - side * w / 2 * k + up * w * .16 * k, c, c + side * w / 2 * k + up * w * .16 * k])
    m = grid(np.array(G), smooth=60); n, ar = kit._flat(m.P); return m if (n[:, 2] * ar).sum() > 0 else m.flip()


def branch(part, x, y, z, h, key, lean=.4, heading=None, every=17, size=52, mat="leaf_b"):
    """One cut branch: a bent stem with side shoots and narrow leaves in pairs, denser at the ends."""
    g = rng("branch", key); a = g.random() * 6.283 if heading is None else math.radians(heading); n = 9; p = np.array([x, y, z], float); d = np.array([math.cos(a) * lean * .5, math.sin(a) * lean * .5, 1.]); pts = [p]; lines = []
    for i in range(n): d = d + np.array([math.cos(a) * lean * .22, math.sin(a) * lean * .22, -.055]) + g.normal(size=3) * .05; d /= np.linalg.norm(d); pts.append(pts[-1] + d * h / n)
    lines.append((pts, 2.4, .9, .45))
    for k in range(3): i = 3 + 2 * k; e = pts[i] - pts[i - 1]; b = a + (1 if k % 2 else -1) * (.9 + .5 * g.random()); q = [pts[i]]; v = e / np.linalg.norm(e) + np.array([math.cos(b), math.sin(b), .1]) * .75; [q.append(q[-1] + (v := (v + g.normal(size=3) * .06 + [0, 0, -.03])) / np.linalg.norm(v) * h * (.075 - .008 * k)) for _ in range(4)]; lines.append((q, 1.3, .7, .1))
    for j, (q, r0, r1, start) in enumerate(lines):
        part.add("bark", taper([tuple(c) for c in q], r0, r1, 6), light="vx"); q = np.array(q); L = np.linalg.norm(np.diff(q, axis=0), axis=1); S = np.r_[0, np.cumsum(L)]; u = S[-1] * start; side = 0
        while u < S[-1]:
            i = min(np.searchsorted(S, u, "right") - 1, len(L) - 1); c = q[i] + (q[i + 1] - q[i]) * (u - S[i]) / L[i]; t = (q[i + 1] - q[i]) / L[i]; o = np.cross(t, [0, 0, 1.]); o /= np.linalg.norm(o) + 1e-9; o2 = np.cross(o, t); th = side * 1.9 + g.normal() * .3; k = .75 + .45 * g.random()
            for sgn in (1, -1): part.add(mat, leaf(c, t * .75 + sgn * (o * math.cos(th) + o2 * math.sin(th)), size * k, size * .24 * k, (key, j, side, sgn), .12 + .4 * g.random()).tint(.8 + .45 * g.random()), light="vx")
            u += every * (.7 + .6 * g.random()); side += 1
        part.add(mat, leaf(q[-1], q[-1] - q[-2], size * .8, size * .2, (key, j, "tip"), .2), light="vx")


def twig(part, x, y, z, h, key, lean=.18, shoots=4, mat="bark"):
    """One bare branch with buds: a bent stem, side shoots, small buds."""
    g = rng("twig", *([key] if isinstance(key, str) else key)); a = g.random() * 6.28; pts = []; px, py = x, y
    for i in range(7):
        t = i / 6; px += math.cos(a) * h * lean / 6 * (1 + t) + g.normal() * h * .008; py += math.sin(a) * h * lean / 6 * (1 + t) + g.normal() * h * .008; pts.append((px, py, z + h * t)); a += g.normal() * .35
    part.add(mat, taper(pts, 2.6, 1.1), light="vx"); ends = [pts[-1]]
    for k in range(shoots):
        i = 2 + k % 4; p = np.array(pts[i]) + (np.array(pts[i + 1]) - pts[i]) * g.random(); b = a + 2.4 * k + g.normal() * .4; L = h * (.34 - .05 * k) * (.8 + .4 * g.random()); q = [tuple(p + np.array([math.cos(b) * L * .55 * t, math.sin(b) * L * .55 * t, L * (t * .75 + .18 * t * t)])) for t in (0, .3, .65, 1)]
        part.add(mat, taper(q, 1.6, .8, 5), light="vx"); ends += [q[-1], q[2]]
    for i, e in enumerate(ends + pts[3:6]):
        part.add(mat, lathe(e[0], e[1], [(0, e[2] - 5), (2.9, e[2] + 1), (2.5, e[2] + 6), (0, e[2] + 13)], 6).smooth(80).tint(1.25), light="vx")


def taper(path, r0, r1, seg=6):
    """Thin round bar that gets thinner."""
    p = np.array(path, float); d = np.gradient(p, axis=0); d /= np.linalg.norm(d, axis=1)[:, None]; u = np.cross(d[0], [1., .2, 0]); u /= np.linalg.norm(u); t = np.linspace(0, 2 * math.pi, seg, endpoint=False); G = []
    for i in range(len(p)):
        u = u - d[i] * np.dot(u, d[i]); u /= np.linalg.norm(u); v = np.cross(d[i], u); r = r0 + (r1 - r0) * i / (len(p) - 1); G.append(p[i] + r * (np.cos(t)[:, None] * u + np.sin(t)[:, None] * v))
    G = np.array(G); G = np.concatenate([G, np.repeat(p[-1:, None], seg, 1)], 0); m = grid(G, closed_u=True, smooth=0, uv_turn=True); n, a = kit._flat(m.P); c = B(p.mean(0)); out = np.einsum("ij,ij->i", n, m.P.mean(1) - c) * a
    return (m if out.sum() > 0 else m.flip()).smooth(70)


def book(part, x, y, z, w, d, t, turn, cover, key=None):
    """Closed book lying flat: covers with a small overhang, block of paper set back, round spine."""
    q = Part("x"); q.add(cover, box(-w / 2, -d / 2, 0, w / 2, d / 2, 2.6, bevel=.8, skip="B"), box(-w / 2, -d / 2, t - 2.6, w / 2, d / 2, t, bevel=.8), box(-w / 2 - 1.5, -d / 2, .4, -w / 2 + 2, d / 2, t - .4, bevel=1.2, skip="E"))
    q.add("paper", box(-w / 2 + 3, -d / 2 + 3.5, 2.7, w / 2 - 3.5, d / 2 - 3.5, t - 2.7, bevel=0, skip="TBW")); q.at(x, y, 0, z).each(lambda m: m.turn(turn, (x, y)))
    for a, m, l in q.items: part.add(a, m, light="vx")


# ---------------------------------------------------------------- lifts
LIFT_CLEAR, BAR, PORTAL_H = 50, 120, 2400                      # the drawn opening is 1000 wide, the doors leave 900 clear
PIER = 30                                                      # stone between the portals: front 30 mm in front of the wall


def lift(n, id):
    l = pl.LIFTS[id]; x0, y0, x1, y1 = l["opening"]; c = (x0 + x1) / 2; a, b = x0 + LIFT_CLEAR, x1 - LIFT_CLEAR; top = PORTAL_H - BAR; out = []; N = f"LIFT_{n}_"
    # portal: three mitred plates on a dark recessed base
    w = b - a + 2 * BAR; p0, p1 = (b + BAR, y0), (a - BAR, y0); p = Part(N + "PORTAL", coll="DOORS")
    bars = [Polygon([(0, 2), (BAR, 2), (BAR, top), (0, PORTAL_H)]), Polygon([(w - BAR, 2), (w, 2), (w, PORTAL_H), (w - BAR, top)]), Polygon([(0, PORTAL_H), (BAR, top), (w - BAR, top), (w, PORTAL_H)])]
    for i, q in enumerate(bars):
        m = upright(shrink(q, .5), p0, p1, 0, 17, bevel=1.5, back=8); m = m.turn_uv() if i < 2 else m; p.add("bronze_brushed", m.shift_uv("portal", n, i).vary(.04, "portal", n, i))
    p.add("gap_dark", upright(shrink(bars[0].union(bars[1]).union(bars[2]).buffer(.01), 9), p0, p1, 0, 8, bevel=0, skip="TB")); out.append(p)
    # lining of the drawn opening
    p = Part(N + "LINING", id=id, coll="DOORS"); s = 6
    p.add("bronze_brushed", box(x0 + 1, y0 + .4, 2, a - s, y1 + 3, top + s, bevel=1.5, skip="BT"), box(b + s, y0 + .4, 2, x1 - 1, y1 + 3, top + s, bevel=1.5, skip="BT"), box(x0 + 1, y0 + .4, top + s, x1 - 1, y1 + 3, PORTAL_H - 20, bevel=1.5, skip="T"), light="lm"); out.append(p)      # reaches from the wall face into the dark pocket: closed all round
    # sill with grooves: landing sill, gap, car sill
    pr = [(0, -2), (0, 1), (34, 1)]
    for i in range(6): pr += [(36 + i * 11, 1), (37 + i * 11, -.8), (40 + i * 11, -.8), (41 + i * 11, 1)]
    pr += [(124, 1), (124, -9), (138, -9), (138, 1), (152, 1), (152, -14), (164, -14), (164, 1), (172, 1), (172, -9), (184, -9), (184, 1), (199, 1)]
    out.append(Part(N + "SILL", coll="DOORS").add("bronze_brushed", upward(sweep([(x0 + 1, y0 + 4.5), (x1 - 1, y0 + 4.5)], pr, smooth=0, key=("sill", n))), light="vx"))
    # two leaves
    for s, k, other in ((-1, "W", "E"), (1, "E", "W")):
        p = Part(N + "LEAF_" + k, coll="DOORS", move=slide(dx=s * (b - a) / 2, click=True, name=f"Lift {n}", pair=N + "LEAF_" + other)); u, v = (a - 24, c - 13) if s < 0 else (c + 13, b + 24); e = (c - 12, c - 1.5) if s < 0 else (c + 1.5, c + 12)
        p.add("steel", box(u, y1 + 7, 4, v, y1 + 33, top + 14, bevel=1.5, skip="SB" + ("W" if s < 0 else "E"), grain="z", key=("leaf", n, k)).tint((.96, .86, .75)).vary(.03, "leaf", n, k)); p.add("bronze", box(e[0], y1 + 5, 4, e[1], y1 + 33, top + 14, bevel=1.5, skip="SB", grain="z"), light="vx"); out.append(p)
    return out + [pocket(n, c, x0, x1, y1, top)] + car(n, c, a, b, y1, top)


def car(n, c, a, b, y1, door):
    """Lift car, seen when the doors stand open: oak panels, mirror above the rail, stone floor, one line of light that runs into the mirror."""
    N = f"LIFT_{n}_CAR"; x0, x1, f, r, H, J = c - 800, c + 800, y1 + 89, y1 + 1489, 2350, 2; p = Part(N, coll="DOORS")
    p.add("limestone_entry", flat([x0, f, x1, r], 0)); g = 10                                  # g: panels stand 10 mm in front of the car shell
    p.add("gap_dark", wall((x0, r), (x0, f), 0, H), wall((x1, f), (x1, r), 0, H), wall((x1, r), (x0, r), 0, H))
    d = (r - f) / 3
    for s, x in ((1, x0), (-1, x1)):
        for i in range(3): p.add("oak_smoked", grain(box(x + s * 1, f + i * d + J, 84, x + s * (g + 10), f + (i + 1) * d - J, H - 8, bevel=1.5, skip="W" if s > 0 else "E", grain="z"), .85, "car", n, s, i))
        p.add("bronze", bar((x + s * 1, f + 1), (x + s * g, r - 1), 0, 80, bevel=1, skip="B" + ("W" if s > 0 else "E")))
    for i in range(3):
        u = x0 + 22 + i * (x1 - x0 - 44) / 3; v = u + (x1 - x0 - 44) / 3; p.add("oak_smoked", grain(box(u + J, r - 20, 84, v - J, r - 1, 872, bevel=1.5, skip="S", grain="z"), .85, "carback", n, i))
    p.add("bronze", box(x0 + 22, r - 10, 0, x1 - 22, r - 1, 80, bevel=1, skip="BS")); p.add("mirror", box(x0 + 23, r - 18, 878, x1 - 23, r - 12, H - 8, bevel=1.5, skip="S"), light="vx")
    p.add("bronze_brushed", tube([(x0 + 70, r - 62, 905), (x1 - 70, r - 62, 905)], 16, 12), *[tube(bend([(u, r - 19, 872), (u, r - 62, 872), (u, r - 62, 892)], 18), 6, 8) for u in (x0 + 260, c, x1 - 260)], light="vx")
    p.add("steel", wall((x0, f), (a - 5, f), 0, H, grain="z").tint((.96, .86, .75)), wall((b + 5, f), (x1, f), 0, H, grain="z").tint((.96, .86, .75)), wall((a - 5, f), (b + 5, f), door + 12, H).tint((.96, .86, .75)))
    p.add("bronze", wall((a - 5, f), (a - 5, y1 + 36), 1, door + 12), wall((b + 5, y1 + 36), (b + 5, f), 1, door + 12), flat([a - 5, y1 + 36, b + 5, f], door + 12, up=False), light="vx")
    slot = [c - 25, f + 90, c + 25, r]; t = Part(N + "_CEILING", coll="CEILING"); t.add("ceiling", flat(sbox(x0, f, x1, r).difference(sbox(*slot)), H, up=False)); t.add("metal_white", wall((slot[0], f + 90), (slot[0], r), H, H + 6).flip(), wall((slot[2], r), (slot[2], f + 90), H, H + 6).flip(), wall((slot[2], f + 90), (slot[0], f + 90), H, H + 6).flip(), light="vx")
    t.add("glow_35", flat(slot, H + 6, up=False), light="none"); out = [p, t, Lamp(N + "_LIGHT", "area", (c, (f + r) / 2 + 40, H - 1), 1500, 3500, size=(1250, 44), along=(0, 1, 0))]
    # car panel on the east wall beside the door
    q = Part(N + "_PANEL", coll="DOORS"); X = x1 - g - 11; P0, P1 = (X, f + 95), (X, f + 275)
    q.add("steel", upright(sbox(0, 0, 180, 1180), P0, P1, 780, 5, bevel=1.2).turn_uv().tint((.96, .86, .75))); q.add("glass_black", upright(sbox(25, 1000, 155, 1130), P0, P1, 780, 1.2, bevel=.4, back=5)); two, tw = outlines("2", 62); q.add("glow_letters", *[upright(k, (X, f + 95 + 90 - tw / 2), P1, 780 + 1034, .8, 0, skip="BR", back=6.4) for k in two], light="none")
    for i in range(5):
        for j in (0, 1): m = (58 + 64 * j, 380 + 100 * i); q.add("chrome", upright(Polygon(circle(*m, 15, 20)), P0, P1, 780, 3, bevel=.8, back=5), light="vx"); q.add("plastic_black", upright(Polygon(circle(*m, 17.5, 20)).difference(Polygon(circle(*m, 15.4, 20))), P0, P1, 780, .6, 0, skip="BR", back=5), light="vx")
    q.add("glow_35", upright(Polygon(circle(122, 580, 17.4, 24)).difference(Polygon(circle(122, 580, 15.6, 24))), P0, P1, 780, 1.4, 0, skip="BR", back=5), light="none"); out.append(q)
    return out


def pocket(n, c, x0, x1, y1, top):
    """Dark box round the way of the leaves: no daylight from outside the model through the gaps beside them."""
    X0, X1, Y0, Y1, Z0, Z1 = c - 965, c + 965, y1 + 2, y1 + 88, -15, top + 70; p = Part(f"LIFT_{n}_POCKET", coll="DOORS"); d = "gap_dark"
    p.add(d, wall((X0, Y1), (X0, Y0), Z0, Z1), wall((X1, Y0), (X1, Y1), Z0, Z1), wall((X0, Y0), (x0 + 2, Y0), Z0, Z1), wall((x1 - 2, Y0), (X1, Y0), Z0, Z1), wall((X1, Y1), (X0, Y1), Z0, Z1, holes=[(X1 - c - 456, X1 - c + 456, Z0, top + 13)]), flat([X0, Y0, X1, Y1], Z1, up=False), flat([X0, Y0, x0 + 2, Y1], Z0), flat([x1 - 2, Y0, X1, Y1], Z0), light="vx"); return p


def lifts():
    out = []; L = list(pl.LIFTS); y = pl.LIFTS[L[0]]["opening"][1]
    for n, id in enumerate(L, 1): out += lift(n, id)
    # stone between the portals, floor number, call plate
    u, v = pl.LIFTS[L[0]]["opening"][2] - LIFT_CLEAR + BAR, pl.LIFTS[L[1]]["opening"][0] + LIFT_CLEAR - BAR; m = (u + v) / 2; p0, p1 = (v - 6, y), (u + 6, y); w = v - u - 12
    p = Part("LIFT_STONE", coll="DETAIL"); a0, a1 = pl.LIFTS[L[0]]["opening"][0] + LIFT_CLEAR - BAR, pl.LIFTS[L[1]]["opening"][2] - LIFT_CLEAR + BAR; S = lambda P: P[..., 0]; T = lambda P: P[..., 2]; top = pl.ceiling("LIFT-LOBBY") - 12
    for q in [(u + 6, 4, v - 6, 1298.5), (u + 6, 1301.5, v - 6, PORTAL_H + 3), (a0, PORTAL_H + 6, u + 1.5, top), (u + 4.5, PORTAL_H + 6, v - 4.5, top), (v - 1.5, PORTAL_H + 6, a1, top)]: p.add("stone_brand", stone(box(q[0], y - PIER, q[1], q[2], y - 8.6, q[3], bevel=1.5, skip="S"), "pier", S, T))        # the bands run on from slab to slab
    p.add("gap_dark", box(u + 14, y - 8, 4, v - 14, y - 1, PORTAL_H - 30, bevel=0, skip="NS"), wall((a1 - 9, y - 8.6), (a0 + 9, y - 8.6), PORTAL_H - 24, top + 31), wall((a1 - 9, y), (a1 - 9, y - 8.6), PORTAL_H, top + 31), light="vx"); out.append(p)
    f0, f1 = (v, y - PIER), (u, y - PIER); at = lambda x: v - x                                 # local x of a plan x on the pier
    two, tw = outlines("2", 600); b = two[0].bounds; p = Part("LIFT_FLOOR_NUMBER"); p.add("bronze_brushed", *[upright(q, (m + (b[0] + b[2]) / 2, f0[1]), f1, 1450, 12, bevel=1.2, back=6).turn_uv() for q in two], light="vx"); p.add("gap_dark", *[upright(shrink(q, 14), (m + (b[0] + b[2]) / 2, f0[1]), f1, 1450, 6, 0, skip="TB") for q in two], light="vx"); out.append(p)
    p = Part("LIFT_CALL_PLATE"); q0 = (m + 50, f0[1]); p.add("bronze_brushed", upright(Polygon(rrect(0, 0, 100, 260, 3, 3)), q0, f1, 930, 6, bevel=1.2).turn_uv())
    for i, z in enumerate((90, 170)):
        ring = Polygon(circle(50, z, 21, 32)).difference(Polygon(circle(50, z, 19, 32))); p.add("glow_35", upright(ring, q0, f1, 930, .8, 0, skip="BR", back=6), light="none"); p.add("chrome", upright(Polygon(circle(50, z, 17.5, 28)), q0, f1, 930, 4, bevel=1, back=6), light="vx")
        s = 1 if i else -1; p.add("plastic_black", upright(Polygon([(44, z - 3 * s), (56, z - 3 * s), (50, z + 5 * s)]), q0, f1, 930, .5, 0, skip="BR", back=10), light="vx")
    out += [p, Lamp("LIFT_CALL_GLOW", "area", (m, f0[1] - 14, 1060), 6, 3500, aim=(0, -1, 0), size=(40, 130), along=(1, 0, 0))]
    for n, id in enumerate(L, 1):
        o = pl.LIFTS[id]["opening"]; c = (o[0] + o[2]) / 2; yf = y - PIER; q0, q1 = (c + 120, yf), (c - 120, yf); p = Part(f"LIFT_{n}_INDICATOR"); p.add("bronze", upright(Polygon(rrect(0, 0, 240, 80, 3, 3)), q0, q1, 2510, 12, bevel=1.2)); p.add("glass_black", upright(sbox(7, 7, 233, 73), q0, q1, 2510, 1.5, .5, back=12)); two, tw = outlines("2", 40)
        p.add("glow_letters", *[upright(q, (c + 14, yf), q1, 2530, .8, 0, skip="BR", back=14) for q in two], upright(Polygon([(60, 36 if n == 1 else 48), (84, 36 if n == 1 else 48), (72, 52 if n == 1 else 32)]), q0, q1, 2510, .8, 0, skip="BR", back=14), light="none"); out += [p, Lamp(f"LIFT_{n}_INDICATOR_GLOW", "area", (c, yf - 22, 2550), 5, 3000, aim=(0, -1, -.4), size=(200, 40))]
    return out


# ---------------------------------------------------------------- lift lobby, north wall
def relief():
    """Plaster field in long, flat layers, like the bands of the stone. Every layer swells slowly outwards and falls back under a sharp lip: the slot above draws the lips."""
    y = W["LOBBY-N"][3]; x0 = W["STUB-4"][2] + 110; x1 = min(pl.leaf_rect(l, 1)[0] for l in pl.door_leaves("D20")) - 117; z0, z1 = 76, 2688; g = rng("strata", 3); x = np.linspace(x0, x1, 53); u = (x - x0) / 1000
    gaps = np.array([150, 235, 165, 270, 190, 145, 285, 205, 160, 250, 180, 225, 152.]); gaps *= (z1 - z0) / gaps.sum(); base = z1 - np.cumsum(gaps)[:-1]; n = len(gaps); lines = [np.full_like(x, z1)]
    for i, b in enumerate(base): lines.append(b + 40 * np.sin(2 * np.pi * u / 4.6 + .4 + .34 * i) + 15 * np.sin(2 * np.pi * u / 1.9 + 1.1 + .55 * i) + 14 * (g.random() - .5))
    lines.append(np.full_like(x, z0)); rows = []; low = 5.; e = np.clip(np.minimum(x - x0, x1 - x) / 620, 0, 1); calm = .08 + .92 * e * e * (3 - 2 * e)     # towards both ends the layers get flatter and run into a metal edge that is deeper than they are
    for i in range(n):
        U, V = lines[i], lines[i + 1]; lip = low + .6 + calm * (5.4 + 24 * (.5 + .5 * np.sin(2 * np.pi * u / 3.4 + 1.9 * i + .8)) ** 1.1); top = U - (4 if i else 0)
        for t in (0, .14, .34, .54, .72, .87, .96, 1): rows.append((top + (V - top) * t, low + (lip - low) * t ** 1.5))
        if i < n - 1: rows.append((V - 1.4, lip - .4 - 1.2 * calm))
    Z = np.array([r[0] for r in rows]); D = np.array([r[1] for r in rows]); X = np.broadcast_to(x, Z.shape); G = np.stack([X, y + D, Z], 2); m = grid(G, smooth=0, key="relief")
    if kit._flat(m.P)[0][:, 1].mean() > 0: m.flip()
    m.UV = np.stack([m.P[..., 0], m.P[..., 2]], -1); p = Part("LOBBY_RELIEF"); p.add("plaster", m.smooth(32), light="vx")
    p.add("bronze_brushed", box(x0 - 5, y + 1, z0, x0 + .5, y + 28, z1, bevel=1, skip="N"), box(x1 - .5, y + 1, z0, x1 + 5, y + 28, z1, bevel=1, skip="N"), light="vx")
    return [p]


# ---------------------------------------------------------------- brand wall
_, BW0, BW1, _, WALL_Z = pl.CLAD[0]; BX = BW0[0]                # x of the wall line
GROUND, FRONT = 8, 32                                          # dark ground and stone front, mm in front of the wall line
COURSE = 750
ALC = 30                                                       # front of the oak panels in front of the wall line


def brand_wall():
    out = []; xf = BX - FRONT; ya, yb = BW0[1] + ALC + 3, BW1[1] - 14; p = Part("REC_BRAND_WALL"); p.add("gap_dark", wall((BX - GROUND, BW0[1] + GROUND), (BX - GROUND, yb + 1), 0, 3100), light="vx")
    for i in range(4):                                                                             # every course is a slab of its own: a mirrored pair read as a repeat
        z0, z1 = (60 if i == 0 else i * COURSE + 1.5), ((i + 1) * COURSE - 1.5 if i < 3 else 3092)
        p.add("stone_brand", stone(box(xf, ya, z0, xf + 20, yb, z1, bevel=1.2, skip="ENT" if i == 3 else "EN", grain="y"), ("brand", i), lambda P: -P[..., 1] - ya * .001, lambda P: P[..., 2]).vary(.03, "brand", i))
    p.add("bronze", box(BX - 22, ya, 0, BX - GROUND - 1, yb, 56, bevel=0, skip="EBNT"), light="vx")
    p.add("bronze", box(xf - 2, yb + 3, 0, BX - 1, yb + 13, 2999, bevel=1.2, skip="EBT"), light="vx"); out.append(p)
    # letters with a halo
    cap = 132; ls, w = outlines("ACE INSURANCE", cap, spacing=.05); yc = 13889; z = 1875 - cap / 2; p0, p1 = (xf, yc - w / 2), (xf, yc + w / 2); p = Part("REC_LETTERS")
    p.add("bronze", *[upright(q, p0, p1, z, 18, bevel=1.0, skip="", back=25) for q in ls], light="vx"); p.add("glow_letters", *[upright(shrink(q, 3.5), p0, p1, z, 1, 0, skip="TR", back=23.5) for q in ls if not shrink(q, 3.5).is_empty], light="none")
    out.append(p); k = 0
    for q, ch in zip(ls, "ACEINSURANCE"):
        for (u0, v0), (u1, v1) in strokes(ch, q.bounds, cap):
            L = math.hypot(u1 - u0, v1 - v0); k += 1; out.append(Lamp(f"REC_HALO_{k:02d}", "area", (xf - 21, yc - w / 2 + (u0 + u1) / 2, z + (v0 + v1) / 2), .042 * L, 3500, aim=(1, 0, 0), size=(L * .94, 9), along=(0, u1 - u0, v1 - v0)))
    return out


def strokes(ch, b, h):
    """Centre lines of the strokes of a letter, for the light behind it."""
    x0, y0, x1, y1 = b; w = .125 * h; l, r, m = x0 + w / 2, x1 - w / 2, (x0 + x1) / 2; o, t = y0 + w / 2, y1 - w / 2; e = lambda cx, cy, rx, ry, a, k: [(cx + rx * math.cos(math.radians(i)), cy + ry * math.sin(math.radians(i))) for i in np.linspace(a[0], a[1], k + 1)]; ln = lambda p: list(zip(p, p[1:])); cy = (y0 + y1) / 2
    if ch == "A": return [((l, o), (m - 3, t)), ((m + 3, t), (r, o)), ((x0 + .24 * (x1 - x0), .31 * h), (x0 + .76 * (x1 - x0), .31 * h))]
    if ch == "C": return ln(e(x0 + .57 * (x1 - x0), cy, .57 * (x1 - x0) - w / 2, (y1 - y0) / 2 - w / 2, (48, 312), 6))
    if ch == "E": return [((l, o), (l, t)), ((l + w, o), (r, o)), ((l + w, cy), (r - 4, cy)), ((l + w, t), (r, t))]
    if ch == "I": return [((m, o), (m, t))]
    if ch == "N": return [((l, o), (l, t)), ((r, o), (r, t)), ((l + 5, t - 8), (r - 5, o + 8))]
    if ch == "S": rx = (x1 - x0) / 2 - w / 2; ry = (y1 - y0) / 4 - w / 4; return ln(e(m, y1 - w / 2 - ry, rx * .9, ry, (35, 200), 3)) + ln(e(m, y0 + w / 2 + ry, rx, ry, (75, -160), 4))
    if ch == "U": rx = (x1 - x0) / 2 - w / 2; return [((l, y0 + rx + w / 2), (l, t)), ((r, y0 + rx + w / 2), (r, t))] + ln(e(m, y0 + rx + w / 2, rx, rx, (180, 360), 3))
    if ch == "R": ry = .27 * h - w / 2; c = t - ry; return [((l, o), (l, t)), ((l + w, t), (m, t))] + ln(e(m, c, r - m - 4, ry, (90, -90), 3)) + [((l + w, c - ry), (m, c - ry)), ((m, c - ry), (r, o))]
    return []


def wall_lamp(name, X, Y, facing, a=1150, b=2150, lm=135):
    """Slim upright wall lamp: bronze bar in front of an opal rod, so only the wall beside it is lit."""
    p = Part(name); p.add("bronze", box(-9, 62, a, 9, 72, b, bevel=1.5, skip=""), *[box(-7, 1, k - 14, 7, 61, k + 14, bevel=1.5, skip="NS") for k in (a + 160, b - 160)], light="vx"); p.add("glow_35", box(-6, 54, a + 4, 6, 61, b - 4, bevel=0, skip="S"), light="none")
    return [p.at(X, Y, facing)] + [Lamp(f"{name}_{k}", "area", (*placed(sx * 9, 55, X, Y, facing), (a + b) / 2), lm, 3500, aim=(*placed(sx, -.9, 0, 0, facing), 0), size=(b - a - 20, 8), along=(0, 0, 1)) for k, sx in (("A", -1), ("B", 1))]


# ---------------------------------------------------------------- alcove walls
def alcoves():
    """Smoked oak panels, four of the same width on both sides, one joint at the height of the top stone joint. They run on round the corner beside the desk, up to door D13. North: cut around the desk. South: two fluted fields."""
    out = []; (xw, yn), (xe, _) = pl.CLAD[1][1:3]; ys = pl.CLAD[2][1][1]; w = (xe - xw) / 4; X0, Y0, X1, Y1 = F("REC-DESK"); zj = 3 * COURSE; zt = 2988; J = 2; yd = pl.DOORS["D13"]["opening"][3]
    for side, y, s in (("N", yn, 1), ("S", ys, -1)):
        p = Part("REC_PANELS_" + side); a, b = (xw - GROUND, xe - GROUND) if side == "N" else (xe - 1, xw + 1); p.add("gap_dark", wall((a, y + s * GROUND), (b, y + s * GROUND), 0, 2999), light="vx"); p0, p1 = ((xw, y), (xe, y)) if side == "N" else ((xe, y), (xw, y))
        for i in range(4):
            u, v = i * w + (J if i else (-17 if side == "N" else 12 + J)), (i + 1) * w - (J if i < 3 else (FRONT + 3 if side == "N" else 12 + J)); low = sbox(u, 63, v, zj - J); hi = sbox(u, zj + J, v, zt); fl = side == "S" and i >= 2
            if side == "N": low = low.difference(sbox(X0 - 3 - xw, -10, X0 + 264 - xw, 1103)).difference(sbox(X0 + 200 - xw, -10, X1 + 1 - xw, 743))
            for k, q in enumerate((low, hi)):
                if fl:                                                                            # fluted field: ribs 26 deep in all, a board behind them
                    a1, a0 = xe - q.bounds[0], xe - q.bounds[2]; p.add("oak_smoked", grain(fluted([(a1, y - 19), (a0, y - 19)], q.bounds[1], q.bounds[3], pitch=29.8, depth=11, seg=6, dice=250, key=("flute", i, k)), .85, "flute", i, k), light="vx"); p.add("oak_smoked", box(a0, y - 20, q.bounds[1], a0 + 3, y - 9, q.bounds[3], bevel=0, skip="SE"), box(a1 - 3, y - 20, q.bounds[1], a1, y - 9, q.bounds[3], bevel=0, skip="SW"), light="vx")
                else: p.add("oak_smoked", *[grain(upright(r, p0, p1, 0, 18, bevel=1.5, back=ALC - 18).turn_uv(), .85, side, i, k) for r in polys(q)])
        p.add("bronze", bar((xw - GROUND - 1, y + s * (GROUND + 1)) if side == "N" else (a, y + s * (GROUND + 1)), (b, y + s * 20), 0, 59, bevel=0, skip="BTEW" + ("N" if s > 0 else "S")), light="vx")
        e = [(xw + .5, xw + 11), (xe - 11, xe - 1)] if side == "S" else []
        for c0, c1 in e: p.add("bronze", bar((c0, y + s * 1), (c1, y + s * (ALC + 2)), 0, 2999, bevel=1.2, skip="BTS"), light="vx")
        out.append(p)
    p = Part("REC_PANELS_W"); p0, p1 = (xw, yd), (xw, yn); L = yn - yd; p.add("gap_dark", wall((xw - GROUND - .6, yd), (xw - GROUND - .6, yn + GROUND), 62, 2999), light="vx"); m = (12 + L + 17) / 2
    for i, (u, v) in enumerate(((12, m - J), (m + J, L + 17))):
        for k, (z0, z1) in enumerate(((63, zj - J), (zj + J, zt))): p.add("oak_smoked", grain(upright(sbox(u, z0, v, z1), p0, p1, 0, 18, bevel=1.5, back=ALC - 18).turn_uv(), .85, "W", i, k))
    p.add("bronze", box(xw - 20, yd, 0, xw - GROUND - 1, yn + 20, 59, bevel=0, skip="BTE"), light="vx")
    p.add("bronze", box(xw - ALC - 1, yn + ALC - 11, 0, xw - ALC + 11, yn + ALC + 1, 2999, bevel=1.2, skip="BT"), light="vx"); return out + [p] + wall_lamp("REC_WALL_LAMP", xw - ALC, yd + (m + J + L + 17) / 2, "W", lm=200)      # in the middle of the panel beside the desk


# ---------------------------------------------------------------- reception desk
def monitor(part, x, y, facing, z, w=540, h=325, stem=120):
    """Slim screen on an arm. z = desk top. The picture faces the user."""
    q = Part("x"); q.add("metal_dark", upright(Polygon(rrect(0, 0, w, h, 11, 5)), (w / 2, 0), (-w / 2, 0), stem, 11, bevel=3, skip="B"), upright(Polygon(rrect(0, 0, 230, 150, 16, 5)), (115, -11), (-115, -11), stem + 82, 17, bevel=6, skip="B").tint(.8), light="vx")
    q.add("glass_black", upright(Polygon(rrect(.6, .6, w - .6, h - .6, 10.6, 5)), (-w / 2, 0), (w / 2, 0), stem, .9, bevel=0, skip="BR"), light="vx"); q.add("screen_desk", picture((-w / 2 + 7, 2.0), (w / 2 - 7, 2.0), stem + 16, stem + h - 7), light="vx")
    q.add("metal_dark", cyl(0, -96, 15, 8, stem + 175, 2, 20), cyl(0, -96, 42, 0, 8, 2, 28), box(-14, -84, stem + 142, 14, -27, stem + 172, bevel=3, skip="NS"), cyl(0, -96, 21, stem + 118, stem + 164, 2, 20, skip=""), light="vx")
    q.at(x, y, facing, z)
    for a, m, l in q.items: part.add(a, m, light=l)


def keyboard(part, x, y, facing, z, turn=0):
    q = Part("x"); q.add("metal_white", box(-215, -58, 0, 215, 58, 8, bevel=2.5, skip="B").tint(.86), light="vx"); g = []
    for r, (n, off) in enumerate(((14, 0), (14, 0), (13, .3), (12, .6), (9, 0))):
        yy = -48 + r * 21; wide = {4: [1.2, 1.2, 1.2, 5.6, 1.2, 1.2, .95, .95, .95]}.get(r); xs = -208.
        if wide:
            for k in wide: g.append(box(xs + .8, yy, 8.2, xs + k * 28.6 - 1.4, yy + 18.5, 10.6, bevel=.7, skip="B")); xs += k * 28.6
        else:
            k = (416 - off * 29.7) / n
            for i in range(n): g.append(box(-208 + i * k + (off * 14.8) + .8, yy, 8.2, -208 + (i + 1) * k + (off * 14.8) - 1.4, yy + 18.5, 10.6, bevel=.7, skip="B"))
    q.add("plastic_white", *g, light="vx"); q.at(x, y, facing, z).each(lambda m: m.turn(turn, (x, y)))
    for a, m, l in q.items: part.add(a, m, light="vx")


def phone(part, x, y, facing, z, turn=0):
    """Plain desk telephone: wedge, handset on its cradle, keys, small display."""
    q = Part("x"); G = []
    q.add("plastic_black", box(-95, -90, 3, 95, 90, 22, bevel=5, skip="B"), box(-34, -82, 22, 88, 70, 40, bevel=5, skip="B").tilt(6, "x", (0, 70, 22)))
    q.add("glass_black", box(-22, -70, 41, 78, -28, 44, bevel=1, skip="B").tilt(6, "x", (0, 70, 22))); q.add("plastic_white", *[box(-14 + i * 28, -14 + j * 19, 41, 6 + i * 28, -2 + j * 19, 44.5, bevel=1, skip="B").tilt(6, "x", (0, 70, 22)) for i in range(3) for j in range(4)])
    q.add("plastic_black", tube(bend([(-66, -76, 36), (-66, -58, 58), (-66, 48, 58), (-66, 66, 36)], 16), 15, 10), cyl(-66, -72, 24, 24, 44, 6, 20), cyl(-66, 62, 24, 24, 44, 6, 20)); q.at(x, y, facing, z).each(lambda m: m.turn(turn, (x, y)))
    for a, m, l in q.items: part.add(a, m, light="vx")


def desk():
    X0, Y0, X1, Y1 = F("REC-DESK"); N = Y0 + 10; R = 150; TOP, T = 1100, 25; CW, CS = 300, 289; WT = 740; out = []; wall_f = Y0 + ALC + 2     # the counter runs through the panels to 10 mm before the wall line
    line = lambda d, end: [(X0 + d, N + 2), *arc(X0 + R, Y1 - R, R - d, 180, 90, 12), *arc(X1 - R, Y1 - R, R - d, 90, 0, 12), (X1 - d, end)]       # visitor side, d mm inside the drawn outline
    p = Part("REC_DESK", id="REC-DESK", coll="FURNITURE"); outline = Polygon(rrect(X0, N, X1, Y1, [0, 0, R, R], 14)); top = outline.difference(Polygon(rrect(X0 + CW, N - 60, X1 + 60, Y1 - CS, [0, 0, 0, 120], 12)))
    st = prism(top, TOP - T, TOP, bevel=1.5, skip="B", grain="y"); p.add("stone_top", st)
    ye = Y1 - 250; ribs = grain(fluted(line(15, ye + 20), 92, 1046, pitch=29.5, depth=11, seg=6, dice=240, key="deskfront"), .9, "deskfront"); p.add("oak_smoked", ribs, light="vx")
    p.add("bronze_brushed", sweep(line(15, ye + 20), [(-12, 1047), (11.6, 1047), (11.6, 1054), (-12, 1054), (-12, 1047)], smooth=30), light="vx"); p.add("bronze", sweep(line(26, ye + 20), [(0, 1054), (0, TOP - T)], smooth=40), light="vx"); p.add("bronze", sweep(line(55, ye + 20), [(0, 0), (0, 92)], smooth=40), light="vx")
    xi = X0 + 261; ox = lambda *a, k=None, **kw: grain(box(*a, **kw), .85, "desk", k)
    p.add("oak_smoked", ox(xi - 18, wall_f, WT + 2, xi, ye, TOP - T, k=1, bevel=0, skip="WTBNS", grain="y"), ox(xi - 18, Y0 + 418, 92, xi, ye, WT - 27, k=2, bevel=0, skip="WTNS", grain="y"), ox(xi + 1, ye, 92, X1 - 4, ye + 18, TOP - T, k=3, bevel=1.5, skip="WTB", grain="z"))
    p.add("oak_smoked", ox(xi + 1, wall_f, WT - 25, X1 - 2, ye - 1, WT, k=4, bevel=2, skip="NWSB", grain="y"), ox(xi + 1, Y0 + 398, 92, X1 - 40, Y0 + 416, WT - 26, k=5, bevel=1.5, skip="NWTB", grain="z"))
    p.add("bronze", wall((X1 - 80, Y0 + 405), (X1 - 80, wall_f), 0, 92), wall((xi, Y0 + 405), (X1 - 80, Y0 + 405), 0, 92), wall((xi - 30, ye), (xi - 30, Y0 + 405), 0, 92), wall((X1 - 56, ye + 24), (xi - 30, ye + 24), 0, 92), light="vx"); p.add("gap_dark", wall((xi + 3, Y0 + 397), (xi + 3, wall_f), 93, WT - 26), light="vx"); out.append(p)
    # three drawers in the north pedestal
    y0, y1 = wall_f + 2, Y0 + 416
    for i, (a, b) in enumerate(((96, 343), (347, 597), (601, WT - 29))):
        d = Part(f"REC_DESK_DRAWER_{i + 1}", coll="FURNITURE", move=slide(dx=310, name="Drawer")); xf = X1 - 20; d.add("oak_smoked", ox(xf - 18, y0, a, xf, y1, b, k=("front", i), bevel=1.5, grain="y")); d.add("bronze_brushed", box(xf + .5, (y0 + y1) / 2 - 70, b - 14, xf + 7, (y0 + y1) / 2 + 70, b - 11, bevel=.8, skip="W"), light="vx")
        u0, u1, v0, v1, h = xi + 24, xf - 19, y0 + 14, y1 - 32, (b - a) * .72; d.add("oak_light", box(u0, v0, a + 8, u1, v0 + 12, a + h, bevel=.8, skip="EB", grain="x"), box(u0, v1 - 12, a + 8, u1, v1, a + h, bevel=.8, skip="EB", grain="x"), box(u0, v0 + 13, a + 8, u0 + 12, v1 - 13, a + h, bevel=.8, skip="BNS", grain="y"), flat([u0 + 12, v0 + 12, u1, v1 - 12], a + 14, grain="y", uv="local"), light="vx")
        if i == 2: d.add("paper", box(u0 + 40, v0 + 40, a + 15, u0 + 250, v0 + 188, a + 27, bevel=.5, skip="B").turn(3, (u0 + 150, v0 + 100)), light="vx")
        if i == 1: [d.add(["book_a", "book_b", "book_c", "book_b", "book_b"][k], box(u0 + 20, v0 + 24 + k * 34, a + 15, u0 + 250, v0 + 54 + k * 34, a + 160, bevel=1.5, skip="B"), light="vx") for k in range(5)]
        out.append(d)
    # what lies on it
    cy = pl.FURN["REC-CHAIR"]["center"][1]; q = Part("REC_DESK_WORK"); monitor(q, X0 + 440, cy, "E", WT, 500, 282, 20); keyboard(q, X1 - 90, cy + 6, "E", WT, 1.5); q.add("plastic_black", cushion(X1 - 145, cy - 318, WT, X1 - 40, cy - 256, WT + 32, r=22, puff=3, n=5, skip="B"), light="vx"); phone(q, X0 + 440, ye - 130, "E", WT, -9)
    q.add("leather_tan", prism(rrect(X1 - 190, cy - 420, X1 - 8, cy + 260, 6, 4), WT, WT + 2.4, bevel=.8).tint(.42)); book(q, X1 - 120, cy + 372, WT, 148, 210, 13, 86, "book_a"); q.add("bronze", tube([(X1 - 175, cy + 330, WT + 17), (X1 - 70, cy + 390, WT + 17)], 3.6, 8), light="vx")
    q.add("plastic_black", cyl(X0 + 320, cy + 190, 30, WT, WT + 2.5, 1, 28), light="vx"); q.add("rubber", tube(bend([(X0 + 344, cy + 8, WT + 150), (X0 + 332, cy + 60, WT + 30), (X0 + 322, cy + 170, WT + 6), (X0 + 320, cy + 188, WT + 1)], 25), 2.6, 6), light="vx"); out.append(q)
    q = Part("REC_DESK_COUNTER"); tx, ty = X0 + 150, cy + 250; tray = Polygon(rrect(tx - 60, ty - 130, tx + 60, ty + 130, 12, 5)); q.add("bronze", prism(tray.difference(shrink(tray, 2.4)), TOP + .4, TOP + 13, bevel=.8, skip=""), prism(shrink(tray, 2.4), TOP + .4, TOP + 3, bevel=0, skip="BR"), light="vx")
    q.add("bronze_brushed", tube([(tx - 26, ty - 80, TOP + 7.2), (tx - 14, ty + 58, TOP + 7.2)], 4, 10), light="vx"); q.add("paper", box(tx - 4, ty - 30, TOP + 3.4, tx + 44, ty + 56, TOP + 12, bevel=.4, skip="B").turn(-4, (tx + 20, ty)), light="vx")
    vx, vy = X0 + 150, wall_f + 210; q.add("pot", lathe(vx, vy, [(r, TOP + z) for r, z in spline([(40, 0), (62, 14), (82, 50), (76, 88), (50, 113), (34, 122), (33, 133)], 4)] + [(31.5, TOP + 134.5), (29.5, TOP + 133), (30, TOP + 121), (44, TOP + 110)], 48, 60), light="vx")
    branch(q, vx + 10, vy - 6, TOP + 108, 470, "desk1", .42, 200); branch(q, vx - 8, vy + 8, TOP + 108, 400, "desk2", .5, 40); branch(q, vx + 2, vy + 10, TOP + 108, 330, "desk3", .75, 110); out.append(q)
    # light: hidden line at the foot, hidden line under the counter on the staff side
    L = Y1 - R - N - 30; out += [Lamp("REC_DESK_FOOT_W", "area", (X0 + 34, N + 25 + L / 2, 90), 380, 3500, aim=(-.35, 0, -1), size=(L, 10), along=(0, 1, 0)), Lamp("REC_DESK_FOOT_S", "area", ((X0 + X1) / 2, Y1 - 34, 90), 110, 3500, aim=(0, .35, -1), size=(X1 - X0 - 2 * R + 60, 10)), Lamp("REC_DESK_FOOT_SW", "area", (X0 + 78, Y1 - 78, 90), 50, 3500, aim=(-.25, .25, -1), size=(150, 10), along=(.7, .7, 0)), Lamp("REC_DESK_FOOT_SE", "area", (X1 - 78, Y1 - 78, 90), 50, 3500, aim=(.25, .25, -1), size=(150, 10), along=(.7, -.7, 0))]
    out.append(Lamp("REC_DESK_TASK", "area", (X0 + CW - 14, (wall_f + ye) / 2 - 20, TOP - T - 4), 260, 3500, aim=(.25, 0, -1), size=(ye - wall_f - 120, 8), along=(0, 1, 0))); return out


# ---------------------------------------------------------------- lounge
def lounge():
    out = []; tl, ts = pl.FURN["REC-TABLE-L"], pl.FURN["REC-TABLE-S"]; (xl, yl), rl = tl["center"], tl["diameter"] / 2; (xs, ys), rs = ts["center"], ts["diameter"] / 2; H, h = 400, 322
    p = Part("REC_TABLE_L", id="REC-TABLE-L", coll="FURNITURE"); p.add("stone_top", lathe(xl, yl, [(rl - 24, H - 20), (rl - 3, H - 7), (rl, H - 5), (rl, H - 2), (rl - 1.5, H)], 84, 50), flat(circle(xl, yl, rl - 1.5, 84), H, uv="local", key="tl"), flat(circle(xl, yl, rl - 24, 84), H - 20, up=False, uv="local"))
    rr = 168; p.add("bronze", fluted(circle(xl, yl, rr, 96), 16, H - 28, pitch=22, depth=7, seg=5, dice=200, closed=True, key="drum"), cyl(xl, yl, rr - 14, H - 28, H - 20, 0, 48, skip="TB"), cyl(xl, yl, rr - 12, 0, 16, 0, 48, skip="TB"), flat(circle(xl, yl, rr, 60), H - 28, uv="local"), light="vx"); out.append(p)
    p = Part("REC_TABLE_S", id="REC-TABLE-S", coll="FURNITURE"); p.add("bronze", lathe(xs, ys, [(rs - 16, h - 8), (rs - 2, h - 8), (rs, h - 6), (rs, h + 8.4), (rs - 1.6, h + 10), (rs - 3.4, h + 8.4), (rs - 3.6, h + 1.6), (rs - 6, h)], 80, 40), flat(circle(xs, ys, rs - 6, 80), h, uv="local"), flat(circle(xs, ys, rs - 16, 80), h - 8, up=False), light="vx")
    p.add("bronze", cyl(xs, ys + 46, 16, 9, h - 8, 0, 28, skip="TB"), lathe(xs, ys + 46, [(150, 0), (150, 5), (147, 8), (24, 9.4), (17, 13), (16, 18)], 56, 50), light="vx"); out.append(p)
    p = Part("REC_TABLE_THINGS"); book(p, xl - 118, yl + 62, H, 245, 310, 26, 17, "book_b"); book(p, xl - 112, yl + 66, H + 26, 210, 265, 18, 11, "book_c"); put(p, "bowl_wood", xl + 150, yl - 105, H, turn=35, scale=1.45); put(p, "vase_bottle", xs + 28, ys + 96, h, turn=20, scale=.62); branch(p, xs + 28, ys + 96, h + 190, 420, "lounge", .35, 150, size=46); out.append(p)
    # artwork in a shadow frame
    x = pl.ROOMS["RECEPTION"].bounds[0]; s = F("REC-SOFA"); c = (s[1] + s[3]) / 2; w2, z0, z1 = 950, 1150, 2250; p0, p1 = (x, c + w2 + 12), (x, c - w2 - 12); fw = 2 * w2 + 24; fh = z1 - z0 + 24; p = Part("REC_ART")
    p.add("bronze", upright(sbox(0, 0, fw, fh).difference(sbox(5, 5, fw - 5, fh - 5)), p0, p1, z0 - 12, 42, bevel=1), light="vx"); p.add("gap_dark", upright(sbox(5, 5, fw - 5, fh - 5).difference(sbox(16, 16, fw - 16, fh - 16)), p0, p1, z0 - 12, 14, 0, skip="BR"), light="vx"); p.add("art_1", picture((x + 34, c + w2), (x + 34, c - w2), z0, z1)); p.add("book_b", upright(sbox(12, 12, fw - 12, fh - 12), p0, p1, z0 - 12, 20, 0, skip="TB", back=14), light="vx"); out.append(p)
    # ring pendant
    R, zr, zc = 550, 2250, pl.ceiling("RECEPTION"); p = Part("REC_RING", coll="CEILING"); p.add("bronze", lathe(xl, yl, [(R - 25, zr), (R - 2, zr), (R, zr + 2), (R, zr + 38), (R - 2, zr + 40), (R - 25, zr + 40), (R - 25, zr + 36)], 120, 40), lathe(xl, yl, [(R - 25, zr + 4), (R - 25, zr)], 120, 40), light="vx")
    p.add("glow_35", inward(lathe(xl, yl, [(R - 23, zr + 4), (R - 23, zr + 36)], 120, 60), xl, yl), light="none")
    for i in range(3):
        a = math.radians(30 + 120 * i); X, Y = xl + (R - 12) * math.cos(a), yl + (R - 12) * math.sin(a); p.add("steel", tube([(X, Y, zr + 40), (X, Y, zc - 14)], .8, 6), light="vx"); p.add("bronze", cyl(X, Y, 5, zr + 40, zr + 52, 1, 12), lathe(X, Y, [(3, zc - 16), (14, zc - 16), (16, zc - 14), (16, zc - .5)], 24, 40), light="vx")
        if i == 0: p.add("rubber", tube([(X + 7, Y, zr + 39), (X + 7, Y, zr + 90), (X + 5, Y, zc - 60), (X + 5, Y, zc - 14)], 1.5, 6), light="vx")
    out.append(p)
    for i in range(8): a = math.pi / 4 * i; cs, sn = math.cos(a), math.sin(a); out.append(Lamp(f"REC_RING_{i + 1}", "area", (xl + (R - 32) * cs, yl + (R - 32) * sn, zr + 20), 300, 3500, aim=(-cs, -sn, -.45), size=(400, 30), along=(-sn, cs, 0)))
    return out


def inward(m, x, y):
    """Faces look at the axis."""
    n = kit._flat(m.P)[0]; d = B([x, y, 0])[:2] - m.P.mean(1)[:, :2]; return m if (n[:, :2] * d).sum() > 0 else m.flip()


# ---------------------------------------------------------------- closed joinery in the drawn boxes
def closet(name, id, facing, zd, ztop, ceiling_z, shelves=5, things=True):
    """Cupboard that fills a niche between walls. facing: side of the front. Below zd a fixed panel (0: none), above two doors that open on a push."""
    r = F(id); w = (r[2] - r[0]) if facing in "NS" else (r[3] - r[1]); D = (r[3] - r[1]) if facing in "NS" else (r[2] - r[0]); X, Y = {"N": ((r[0] + r[2]) / 2, r[1]), "S": ((r[0] + r[2]) / 2, r[3]), "E": (r[2], (r[1] + r[3]) / 2), "W": (r[0], (r[1] + r[3]) / 2)}[facing]
    h = w / 2 - 1; t = 19; s = 14; zp = 80; J = 2; p = Part(name, id=id, coll="FURNITURE"); f = -1                                                 # s: stiles left and right, flush with the doors
    p.add("oak_smoked", box(-h, f - t, zp + 4, -h + s, f, ztop, bevel=1.2, skip="WB", grain="z", key=(name, 1)), box(h - s, f - t, zp + 4, h, f, ztop, bevel=1.2, skip="EB", grain="z", key=(name, 2)), light="vx")
    p.add("oak_smoked", grain(box(-h + s + J, f - t, ztop - 60, h - s - J, f, ztop, bevel=1.2, skip="", grain="x"), .85, name, "head"), light="vx"); p.add("bronze", wall((-h, f - 42), (h, f - 42), 0, zp + 4), light="vx"); p.add("gap_dark", wall((-h, f - t - 6), (h, f - t - 6), ztop - 60, ceiling_z - 1), light="vx")
    lo = zp + 4
    if zd:
        for i in (0, 1): a, b = (-h + s + J, -J) if i == 0 else (J, h - s - J); p.add("oak_smoked", grain(box(a, f - t, lo, b, f, zd - J, bevel=1.5, skip="N", grain="z"), .85, name, "low", i))
        p.add("gap_dark", wall((-h, f - t - 2), (h, f - t - 2), lo, zd), light="vx"); lo = zd + J
    hi = ztop - 60 - 2 * J; a0, a1, b0 = -h + s, h - s, f - t - 2; back = -D + 2; mat = "paint_plain"
    p.add(mat, wall((-h + 1, back), (h - 1, back), lo, hi), wall((-h + 1, b0), (-h + 1, back), lo, hi), wall((h - 1, back), (h - 1, b0), lo, hi), flat([-h + 1, back, h - 1, b0], lo, uv="local"), flat([-h + 1, back, h - 1, b0], hi, up=False, uv="local"), light="vx"); n = shelves; zs = [lo + (hi - lo) * k / n for k in range(1, n)]
    p.add("oak_smoked", *[box(-h + 2, back + 1, z - 9, h - 2, b0 - 24, z + 9, bevel=1.2, skip="NEW", grain="x", key=(name, k)) for k, z in enumerate(zs)], light="vx")
    if things:
        g = rng("closet", name)
        for k, z in enumerate([lo] + [z + 9 for z in zs][:-1]):
            x = -h + 30 + g.random() * 40
            while x < h - 150 and g.random() < .86:
                q = g.random(); bw = 34 + 8 * g.integers(0, 3)
                if q < .55:
                    for _ in range(int(g.integers(2, 6))):
                        if x + bw < h - 30: p.add(["book_b", "book_c", "book_a"][int(g.choice(3, p=[.6, .3, .1]))], box(x, back + 40, z + .6, x + bw, back + 40 + 275, z + 300 if (hi - lo) / n > 330 else z + (hi - lo) / n - 60, bevel=1.5, skip="B").vary(.08, name, k, round(x)), light="vx"); x += bw + 2
                else: L = 200 + 30 * g.integers(0, 4); p.add("book_b", box(x, back + 40, z + .6, min(x + L, h - 30), back + 300, z + 110 + 20 * g.integers(0, 4), bevel=2, skip="B").vary(.08, name, k, round(x)), light="vx") if x + 120 < h - 30 else None; x += L
                x += 40 + g.random() * 90
    out = [p.at(X, Y, facing)]
    for i, (a, b, sd) in enumerate(((-h + s + J, -J, "E"), (J, h - s - J, "W"))):
        hx = a if i == 0 else b; hp = placed(hx, f, X, Y, facing); d = Part(f"{name}_DOOR_{i + 1}", coll="FURNITURE", move=hinge(*hp, turned(sd, facing), facing, open=0, name="Cupboard")); d.add("oak_smoked", grain(box(a, f - t, lo, b, f, hi, bevel=1.5, grain="z"), .85, name, "door", i)); out.append(d.at(X, Y, facing))
    return out


def storage():
    zo = pl.ceiling("OPEN"); top = zo - 22
    return closet("REC_STORAGE", "REC-STORAGE", "E", 0, top, zo, 6) + closet("REC_STORAGE_S", "REC-STORAGE-S", "E", 1100, top, zo, 4) + closet("REC_BOX_1", "BOX-1", "N", 0, top, zo, 6) + closet("REC_BOX_2", "BOX-2", "S", 1100, top, zo, 4)


# ---------------------------------------------------------------- waiting corner
def waiting():
    out = []; z = pl.ZONES["WAITING"]; y = z[1]; x0, x1 = z[0], F("BOX-2")[0]; c = (x0 + x1) / 2; s = 500; z0 = 1150; fw = 2 * s + 24; p0, p1 = (c - fw / 2, y), (c + fw / 2, y); p = Part("WAIT_ART")
    p.add("bronze", upright(sbox(0, 0, fw, fw).difference(sbox(5, 5, fw - 5, fw - 5)), p0, p1, z0 - 12, 38, bevel=1), light="vx"); p.add("gap_dark", upright(sbox(5, 5, fw - 5, fw - 5).difference(sbox(16, 16, fw - 16, fw - 16)), p0, p1, z0 - 12, 12, 0, skip="BR"), light="vx"); p.add("art_2", picture((c - s, y + 30), (c + s, y + 30), z0, z0 + 2 * s)); p.add("paper", upright(sbox(12, 12, fw - 12, fw - 12), p0, p1, z0 - 12, 18, 0, skip="TB", back=12), light="vx"); out.append(p)
    out += wall_lamp("WAIT_WALL_LAMP", x1 - 150, y, "S")
    return out


def build(): return lifts() + relief() + brand_wall() + alcoves() + desk() + lounge() + storage() + waiting()
