"""Every ceiling of the office with everything that sits in it: gypsum with a true shadow gap, the unbroken line of light,
the collab coffer, downlights, slot diffusers, sprinklers, detectors, speakers, desk pendants, felt baffles, and the lamps for Cycles.
Nothing of this is on the drawing: it is a proposal that follows the drawn walls, desks and rugs."""
import math
import numpy as np
from shapely.geometry import Polygon, LineString, Point, box as sbox
from shapely.ops import unary_union
import kit
from kit import *
import plan as pl

F = pl.furn_rect
GAP, DEEP = 15, 20                                           # shadow gap: gypsum ends 15 mm before the wall, dark ground 20 mm higher
LINE_W, RIM = 60, 4                                          # line of light
LM_LINE = 1100                                               # lumen per metre of the unbroken line
Y_N, X_M, Y_S = 3594, 13144.5, 19199.5                       # axes of the unbroken line (middle of the drawn passages)
assert abs((pl.ZONES["PASSAGE-N"][1] + pl.ZONES["PASSAGE-N"][3]) / 2 - Y_N) < 1 and abs((pl.ZONES["PASSAGE-MAIN"][0] + pl.ZONES["PASSAGE-MAIN"][2]) / 2 - X_M) < 1 and abs((pl.ZONES["PASSAGE-S"][1] + pl.ZONES["PASSAGE-S"][3]) / 2 - Y_S) < 1
HOLE = dict(cap_style=2, join_style=2, mitre_limit=8)


# ---------------------------------------------------------------- helpers
def pick(m, q): return Mesh(m.P[q], m.N[q], m.UV[q], m.LM[q], m.CH[q], m.T[q])


def face_to(m, x, y, z):
    """Turn every single face so that it looks towards a point (things sunk into the ceiling are seen from below)."""
    bad = np.einsum("ij,ij->i", kit._flat(m.P)[0], B([x, y, z]) - m.P.mean(1)) < 0
    m = join([pick(m, ~bad), pick(m, bad).flip()], False); m.N = np.repeat(kit._flat(m.P)[0][:, None], 4, 1); return m


def longer(p, e):
    """Path with both ends pushed out by e."""
    p = [np.array(q, float) for q in p]; a, b = p[0] - p[1], p[-1] - p[-2]; return [tuple(p[0] + a / np.linalg.norm(a) * e), *map(tuple, p[1:-1]), tuple(p[-1] + b / np.linalg.norm(b) * e)]


def tidy(p): return p.buffer(.4, join_style=2, mitre_limit=3).buffer(-.4, join_style=2, mitre_limit=3).simplify(.3)
def shrink(p, d): return p.buffer(-d, join_style=2, mitre_limit=2.5)
def well(shape, z0, z1): return prism(shape, z0, z1, bevel=0, skip="TB").flip()     # upright faces that look into an opening
def rim(shape, z0, z1): return prism(shape, z0, z1, bevel=0, skip="TB")             # upright faces that look away from a slab


class Zone:
    """One ceiling: outline, height, everything cut into it."""
    def __init__(s, name, shape, z, mat="ceiling", kelvin=3500, beyond=()):
        s.name, s.shape, s.z, s.mat, s.k, s.beyond = name, tidy(shape), z, mat, kelvin, [sbox(*b) for b in beyond]; s.cuts, s.items, s.lamps, s.extra, s.split = [], {}, [], [], []; s.n = 0

    def add(s, mat, *m, light="vx"): s.items.setdefault((mat, light), []).extend(m)
    def lamp(s, what, kind, at, lumen, **k):
        s.n += 1; k.setdefault("kelvin", s.k); s.lamps.append(Lamp(f"CEIL_{s.name}_{what}_{s.n:02d}", kind, at, lumen, **k))
    def glow(s): return "glow_30" if s.k <= 3200 else "glow_35" if s.k <= 3700 else "glow_40"

    # ---- light
    def down(s, x, y, lumen=900, ies="downlight_29deg_3000k", white=True):
        """Deep small downlight: white trim 83, satin reflector that glows towards the lamp, small bright lens far up."""
        z = s.z; seg = 20; s.cuts.append(Polygon(circle(x, y, 38, seg)))
        s.add("metal_white" if white else "bronze", face_to(lathe(x, y, [(41.5, z - 1.2), (36.4, z - 1.2), (35.4, z + 1)], seg, 0), x, y, z - 400))
        for m, prof in (("low", [(35.4, z + 1), (34, z + 13)]), ("high", [(34, z + 13), (31, z + 28), (24, z + 46)])): s.add(s.glow().replace("glow", "downlight_" + m), face_to(lathe(x, y, prof, seg, 0), x, y, z - 400).smooth(50), light="none")
        s.add(s.glow(), flat(circle(x, y, 24, seg), z + 46, up=False), light="none")
        s.lamp("DOWN", "ies", (x, y, z - 26), lumen, ies=ies, radius=20)

    def downs(s, xs, ys, **k):
        for y in ys:
            for x in xs: s.down(x, y, **k)

    def line(s, paths, lm_per_m, w=LINE_W, maxlen=3000):
        """Recessed line of light with a mitred corner and T-joints: opal 6 mm above the ceiling, white rim of 4 mm."""
        z = s.z; h = w / 2; body = lambda d: unary_union([LineString(longer(p, d - h)).buffer(d, **HOLE) for p in paths])
        s.cuts.append(body(h + RIM - 1)); ring = body(h + RIM).difference(body(h)); s.add("metal_white", flat(ring, z - 1, up=False), well(body(h), z - 1, z + 6), rim(body(h + RIM), z - 1, z))
        for p in polys(body(h)): s.add(s.glow(), flat(p, z + 6, up=False), light="none")
        for p in paths:
            for (x0, y0), (x1, y1) in zip(p, p[1:]):
                L = math.hypot(x1 - x0, y1 - y0); n = math.ceil(L / maxlen); d = ((x1 - x0) / L, (y1 - y0) / L); part = L / n
                for i in range(n):
                    t = (i + .5) * part; s.lamp("LINE", "area", (x0 + d[0] * t, y0 + d[1] * t, z + 1), lm_per_m * part / 1000, size=(part - 4, w - 6), along=(d[0], d[1], 0))

    def wash_slot(s, p0, p1, width, lm_per_m, depth=130, kelvin=None, lean=.32):
        """Slot between ceiling and wall; the light is hidden on the room side and grazes the wall. p0 > p1 with the room on the right, as in kit.wall()."""
        z = s.z; p0, p1 = np.array(p0, float), np.array(p1, float); L = np.linalg.norm(p1 - p0); d = (p1 - p0) / L; r = np.array([-d[1], d[0]]); q = lambda a, b: tuple(p0 + d * a + r * b)
        box_ = Polygon([q(0, 0), q(L, 0), q(L, width), q(0, width)]); s.cuts.append(Polygon([q(0, -30), q(L, -30), q(L, width), q(0, width)])); s.slots = getattr(s, "slots", []) + [Polygon([q(-.5, -8), q(L + .5, -8), q(L + .5, width + .5), q(-.5, width + .5)])]
        s.add("ceiling", flat(box_, z + depth, up=False), wall(q(L, width), q(0, width), z, z + depth), wall(q(0, 2), q(L, 2), z + 1, z + depth), wall(q(0, width), q(0, 0), z, z + depth), wall(q(L, 0), q(L, width), z, z + depth), light="vx")
        s.add("glow_30" if (kelvin or s.k) <= 3200 else "glow_35", wall(q(L - 6, width - 1.5), q(6, width - 1.5), z + 44, z + 54), light="none")
        n = math.ceil(L / 2400)
        for i in range(n):
            t = (i + .5) * L / n; x, y = q(t, width - 14); s.lamp("SLOT", "area", (x, y, z + 49), lm_per_m * L / n / 1000, size=(L / n - 8, 10), along=(d[0], d[1], 0), aim=(-r[0] * lean, -r[1] * lean, -1), kelvin=kelvin or s.k)

    # ---- air, fire, sound
    def diffuser(s, x, y, L=1800, along="x"):
        """Linear slot diffuser: white frame 100 wide, two dark slots with a black blade in each."""
        z = s.z; a, b = (L / 2, 50) if along == "x" else (50, L / 2); R = lambda u0, v0, u1, v1: sbox(x + u0, y + v0, x + u1, y + v1) if along == "x" else sbox(x + v0, y + u0, x + v1, y + u1)
        slots = [R(-L / 2 + 16, c - 12, L / 2 - 16, c + 12) for c in (-21, 21)]; s.cuts.append(R(-L / 2 + 3, -47, L / 2 - 3, 47)); s.add("metal_white", prism(R(-L / 2, -50, L / 2, 50).difference(unary_union(slots)), z - 1.5, z + .5, bevel=.5, skip="T"))
        for q, c in zip(slots, (-21, 21)):
            u = q.bounds; s.add("gap_dark", box(u[0], u[1], z + .5, u[2], u[3], z + 34, bevel=0, skip="B").flip()); v = R(-L / 2 + 17, c - 3.5, L / 2 - 17, c + 3.5).bounds; s.add("plastic_black", box(v[0], v[1], z + 5, v[2], v[3], z + 9, bevel=1, skip="T"))

    def sprinkler(s, x, y):
        """Pendent sprinkler: escutcheon, frame arms, red glass bulb, deflector."""
        z = s.z; s.add("metal_white", face_to(lathe(x, y, [(31, z - .2), (30, z - 3), (24, z - 4.5), (10, z - 5)], 20, 0), x, y, z - 900).smooth(60))
        s.add("chrome", lathe(x, y, [(9, z - 17), (9, z - 5)], 12), flat(circle(x, y, 9, 12), z - 17, up=False)); s.add("chrome", *[tube([(x + i * 8, y, z - 16), (x + i * 9.5, y, z - 27), (x + i * 2.5, y, z - 39)], 1.6, 5) for i in (-1, 1)])
        s.add("plastic_white", lathe(x, y, [(0, z - 36), (2.2, z - 34), (2.4, z - 20), (0, z - 18)], 8).tint((.72, .05, .04))); s.add("chrome", cyl(x, y, 14, z - 41.5, z - 40, .4, 16, skip=""))

    def smoke(s, x, y):
        """Optical detector 100 x 46 on its base."""
        z = s.z; s.add("plastic_white", face_to(lathe(x, y, [(50, z), (50, z - 10), (48.5, z - 12)], 28, 0), x * 1 + 1e-3, y, z - 60).smooth(30) if False else lathe(x, y, [(46, z - 14), (50, z - 12), (50, z - .1)], 28).smooth(30))
        s.add("plastic_white", lathe(x, y, [(0, z - 46), (16, z - 45.4), (27, z - 42), (31, z - 36), (31, z - 34)], 28).smooth(60), lathe(x, y, [(41, z - 26), (46, z - 22), (46, z - 14)], 28).smooth(40), flat(Polygon(circle(x, y, 41, 28)).difference(Polygon(circle(x, y, 27, 28))), z - 26, up=False)); s.add("gap_dark", lathe(x, y, [(29, z - 34), (29, z - 26)], 20))

    def speaker(s, x, y):
        """Flat round ceiling speaker, 180."""
        z = s.z; s.add("metal_white", lathe(x, y, [(82, z - 4), (88, z - 3.4), (90, z - .1)], 36).smooth(50), flat(Polygon(circle(x, y, 82, 36)).difference(Polygon(circle(x, y, 79, 36))), z - 4, up=False)); s.add("metal_white", flat(circle(x, y, 79, 36), z - 2.2, up=False).tint(.82))

    def wifi(s, x, y):
        """White access point, 210 square with round corners."""
        z = s.z; s.add("plastic_white", prism(rrect(x - 105, y - 105, x + 105, y + 105, 38, 6), z - 34, z - 3, bevel=9, skip="T").smooth(60)); s.add("gap_dark", rim(Polygon(rrect(x - 92, y - 92, x + 92, y + 92, 30, 5)), z - 3, z))

    def emergency(s, x, y):
        """Small emergency spot, 85 square with a clear lens."""
        z = s.z; s.add("metal_white", prism(sbox(x - 42, y - 42, x + 42, y + 42).difference(Polygon(circle(x, y, 17, 16))), z - 3, z, bevel=.8, skip="T")); s.add("plastic_black", face_to(lathe(x, y, [(17, z - 2.5), (15, z + 4), (8, z + 9), (.01, z + 9)], 16, 0), x, y, z - 300)); s.cuts.append(Polygon(circle(x, y, 20, 16))); s.add("chrome", lathe(x, y, [(0, z - 1), (6, z + 1), (8, z + 6)], 12).smooth(60))

    def access(s, x, y, w=600, d=600):
        """Access panel: only a hair joint shows."""
        a = sbox(x - w / 2, y - d / 2, x + w / 2, y + d / 2); j = a.difference(shrink(a, 2.5)); s.cuts.append(j); s.add("gap_dark", flat(a.buffer(2, join_style=2).difference(shrink(a, 5)), s.z + 8, up=False), rim(shrink(a, 5), s.z, s.z + 8), well(a.buffer(2, join_style=2), s.z, s.z + 8))

    # ---- closing
    def finish(s):
        z = s.z; whole = tidy(unary_union([s.shape, *[b.buffer(.5, join_style=2) for b in s.beyond]])); own = s.shape; edge = shrink(whole, GAP).intersection(own).buffer(0); back = shrink(whole, GAP + 25).intersection(own).buffer(0)
        without = unary_union([*getattr(s, "slots", []), *[b.buffer(.5, join_style=2) for b in s.beyond]]); without = None if without.is_empty else without
        cuts = unary_union(s.cuts) if s.cuts else Polygon(); pieces = [tidy(edge.difference(cuts))]
        for c in s.split: pieces = [q for p in pieces for q in (p.intersection(c).buffer(0), p.difference(c).buffer(0)) if q.area > 1]
        p = Part("CEIL_" + s.name, coll="CEILING"); p.add(s.mat, *[flat(tidy(q), z, up=False) for a in pieces for q in polys(a) if q.area > 40], light="lm")
        wide = whole.buffer(4.5, join_style=2, mitre_limit=2); ring = wide.difference(back).difference(unary_union([b.buffer(5, join_style=2) for b in s.beyond]))
        if without is not None: ring = ring.difference(without)
        p.add(s.mat, *lines_rim(edge, without, z, z + DEEP), light="vx"); p.add("gap_dark", flat(ring.buffer(0), z + DEEP, up=False), *lines_rim(back, without, z, z + DEEP), light="vx")
        if z >= pl.WALL_H - 1: p.add("gap_dark", well(wide, z, z + DEEP), light="vx")
        fit = Part("CEIL_" + s.name + "_FITTINGS", coll="CEILING")
        for (mat, light), ms in s.items.items(): fit.add(mat, *ms, light=light)
        return [p, *([fit] if fit.items else []), *s.extra, *s.lamps]


def lines_rim(shape, without, z0, z1):
    """Upright edge of a slab, left out where a slot takes its place."""
    if without is None: return [rim(shape, z0, z1)]
    out = []
    for p in polys(shape):
        for r in kit._rings(p):
            q = LineString(np.concatenate([r, r[:1]])).difference(without.buffer(.6))
            for g in (q.geoms if hasattr(q, "geoms") else [q]):
                c = list(g.coords)
                for a, b in zip(c, c[1:]):
                    if math.dist(a, b) > .5: out.append(wall(b, a, z0, z1))          # rings run with the slab on their left, so the way back has the room outside on its right
    return out


# ---------------------------------------------------------------- hanging things
def pendant(name, x, y0, y1, along="y", z=2050, top=2700, lm=2000, kelvin=4000, hang=None):
    """Long linear pendant 60 x 80: two bronze-black cheeks, end caps, opal below and above, thin steel cables with roses. Half the light up, half down."""
    L = y1 - y0; w, h, t = 60, 80, 2.5; p = Part(name, coll="CEILING"); c = (y0 + y1) / 2; P = lambda u, v: (x + v, c + u) if along == "y" else (c + u, x + v)
    def bx(u0, v0, za, u1, v1, zb, **k): (a, b), (d, e) = P(u0, v0), P(u1, v1); return box(a, b, za, d, e, zb, **k)
    p.add("bronze", bx(-L / 2, -w / 2, z, L / 2, -w / 2 + t, z + h, bevel=.8), bx(-L / 2, w / 2 - t, z, L / 2, w / 2, z + h, bevel=.8), bx(-L / 2, -w / 2 + t, z, -L / 2 + t, w / 2 - t, z + h, bevel=.6, skip="EW" if along == "y" else "NS"), bx(L / 2 - t, -w / 2 + t, z, L / 2, w / 2 - t, z + h, bevel=.6, skip="EW" if along == "y" else "NS"), light="vx")
    q = [P(-L / 2 + t, -w / 2 + t), P(L / 2 - t, w / 2 - t)]; r = [min(q[0][0], q[1][0]), min(q[0][1], q[1][1]), max(q[0][0], q[1][0]), max(q[0][1], q[1][1])]
    p.add("glow_40" if kelvin > 3700 else "glow_35", box(r[0] + 1.2, r[1] + 1.2, z - 10, r[2] - 1.2, r[3] - 1.2, z + 3, bevel=2, skip="T"), flat(r, z + h - 2, up=True), light="none")   # the opal stands 10 mm below the cheeks, so the lamp looks lit from the side too
    n = max(2, round(L / 2000) + 1); hang = hang or [-L / 2 + 220 + i * (L - 440) / (n - 1) for i in range(n)]
    for i, u in enumerate(hang):
        a, b = P(u, 0); p.add("steel", tube([(a, b, z + h - 1), (a, b, top - 14)], .9, 6), light="vx"); p.add("metal_white", lathe(a, b, [(4, top - 16), (22, top - 15), (24, top - 13), (24, top - .2)], 20).smooth(40), light="vx"); p.add("bronze", lathe(a, b, [(5, z + h - 3), (5, z + h + 8), (1, z + h + 11)], 10), light="vx")
    out = [p]; m = math.ceil(L / 3000)
    for i in range(m):
        a, b = P(-L / 2 + (i + .5) * L / m, 0); al = (0, 1, 0) if along == "y" else (1, 0, 0); f = lm * L / m / 2000
        out += [Lamp(f"{name}_DOWN_{i}", "area", (a, b, z - 14), f, kelvin=kelvin, size=(L / m - 10, 52), along=al), Lamp(f"{name}_UP_{i}", "area", (a, b, z + h + 4), f, kelvin=kelvin, size=(L / m - 10, 52), along=al, aim=(0, 0, 1))]
    return out


def baffles(name, boards, mats, z0=2420, h=200, t=24, top=2700, wires=2):
    """Felt boards hung on thin wires. boards = [(x0, y0, x1, y1)] centre lines, axis-parallel."""
    p = Part(name, coll="CEILING")
    for i, (x0, y0, x1, y1) in enumerate(boards):
        ax = abs(x1 - x0) > abs(y1 - y0); r = (x0, y0 - t / 2, x1, y0 + t / 2) if ax else (x0 - t / 2, y0, x0 + t / 2, y1); m = mats[i % len(mats)]
        p.add(m, box(r[0], r[1], z0, r[2], r[3], z0 + h, bevel=2.5, grain="x" if ax else "y", key=(name, i)).dice(90 if top > 2800 else 125).vary(.05, name, i), light="vx"); L = (x1 - x0) if ax else (y1 - y0)
        for k in range(wires):
            u = 260 + k * (L - 520) / max(1, wires - 1); a, b = (x0 + u, y0) if ax else (x0, y0 + u); p.add("steel", tube([(a, b, z0 + h - 1), (a, b, top)], .8, 5), light="vx")
    return p


# ---------------------------------------------------------------- the open floor
def open_floor():
    A = tidy(pl.OPEN.buffer(.5, join_style=2)); s = Zone("OPEN", A, pl.ceiling("OPEN"), beyond=[(4493, 20026, 4593, 21796), (4493, 20026, 5196, 20126)]); z = s.z; out = []; Zn = pl.ZONES
    s.line([[(400, Y_N), (X_M, Y_N), (X_M, Y_S)], [(3900, Y_S), (17600, Y_S)]], LM_LINE)
    # collab coffer
    R = pl.COLLAB_RUG; rr = lambda d: Polygon(rrect(R[0] - d, R[1] - d, R[2] + d, R[3] + d, 300 + d, 14)); s.cuts.append(rr(0)); zc = pl.ceiling("COLLAB"); co = Part("CEIL_COLLAB_COFFER", coll="CEILING"); T = 125
    co.add("ceiling", flat(rr(T), zc, up=False), light="lm"); co.add("ceiling", well(rr(T), z + 1, zc), light="lm"); co.add("ceiling", well(rr(0), z, z + 80), light="vx"); out.append(co)
    for x0, y0, x1, y1 in ((R[0] - 62, R[1] + 300, R[0] - 62, R[3] - 300), (R[2] + 62, R[1] + 300, R[2] + 62, R[3] - 300), (R[0] + 300, R[1] - 62, R[2] - 300, R[1] - 62), (R[0] + 300, R[3] + 62, R[2] - 300, R[3] + 62)):
        L = math.hypot(x1 - x0, y1 - y0); n = math.ceil(L / 2400); d = ((x1 - x0) / L, (y1 - y0) / L)
        for i in range(n): s.lamp("COVE", "area", (x0 + d[0] * (i + .5) * L / n, y0 + d[1] * (i + .5) * L / n, z + 40), 1000 * L / n / 1000, size=(L / n + (500 if n == 1 else 200), 12), along=(d[0], d[1], 0), aim=(0, 0, 1), kelvin=3000)
    inner = Polygon(rrect(R[0], R[1], R[2], R[3], 300, 14)).buffer(-120); n = int((R[3] - R[1] - 240 - 60) // 200); y0 = (R[1] + R[3]) / 2 - n * 100; b = []
    for i in range(n + 1):
        y = y0 + i * 200; q = LineString([(R[0], y), (R[2], y)]).intersection(inner.intersection(sbox(R[0], y - 13, R[2], y + 13)))
        if q.length > 500: b.append((q.bounds[0], y, q.bounds[2], y))
    out.append(baffles("CEIL_COLLAB_BAFFLES", b, ["felt_light"], z0=2600, h=250, top=zc))
    # desks: pendants and baffles
    mid = lambda a, b: (F(a)[1] + F(a)[3] + F(b)[1] + F(b)[3]) / 4
    nw = [(f"CEIL_PENDANT_NW{i + 1}", x) for i, x in enumerate((1913, 4765, 7613))]
    for name, x in nw: out += pendant(name, x, 250, 2550, "y")
    for i, y in enumerate((4733, 7585)): out += pendant(f"CEIL_PENDANT_NE{i + 1}", y, 14300, 17750, "x")
    out += pendant("CEIL_PENDANT_SE", 17959, 14300, 17750, "x", lm=1500); out += pendant("CEIL_PENDANT_NWALL", 2184, 12620, 17320, "x", lm=1500)
    for i, y in enumerate((7514, 9554)): out += pendant(f"CEIL_PENDANT_MID{i + 1}", y, 9560, 11860, "x", lm=1500)
    g = ["felt_grey", "felt_light", "felt_grey"]
    for i, x in enumerate((690, 3339, 6189, 8900)): out.append(baffles(f"CEIL_BAFFLES_NW{i + 1}", [(x + k * 250, 260, x + k * 250, 2540) for k in (-2, -1, 0, 1, 2) if x + k * 250 > 160], g))
    for i, y in enumerate((3280, 6159, 8640)): out.append(baffles(f"CEIL_BAFFLES_NE{i + 1}", [(a, y + k * 250, b_, y + k * 250) for k in (-2, -1, 0, 1, 2) if not (i == 0 and k == -2) for a, b_ in ((14330, 15980), (16040, 17690))], g))
    out.append(baffles("CEIL_BAFFLES_MID", [(9620, 8534 + k * 250, 11820, 8534 + k * 250) for k in (-1.5, -.5, .5, 1.5)], g)); out.append(baffles("CEIL_BAFFLES_SE", [(a, y, b_, y) for y in (16980, 17230) for a, b_ in ((14330, 16000),)] + [(a, y, b_, y) for y in (18680, 18930) for a, b_ in ((14330, 15980), (16040, 17690))], g))
    # downlights beside the lines
    s.downs((16757,), (10400, 11600, 12800, 14000, 15200), lumen=600); s.downs((12043.5,), (20600, 21700), lumen=600); s.downs((3100, 4030), (21291,), lumen=500); s.downs((4250,), (20450,), lumen=500); s.downs((10150, 11500), (17914,), lumen=600); s.downs((9880, 10780), (2300,), lumen=600)
    for y in (15100, 16150): s.down(12950 - 620, y, lumen=700) if A.buffer(-150).contains(Point(12330, y)) else None
    # air, fire, sound on one line beside the light
    for x in (1625, 4704, 7762, 10825): s.sprinkler(x, Y_N + 330); s.speaker(x - 1400, Y_N + 330)
    for x in (3164, 9292): s.smoke(x, Y_N + 330)
    s.wifi(6233, Y_N + 330)
    for y in (5400, 8400, 11400, 14400, 17400): s.sprinkler(X_M + 400, y)
    for y in (6900, 12900): s.smoke(X_M + 400, y)
    for x in (5200, 8200, 11200, 15200): s.sprinkler(x, Y_S + 420)
    for x in (6700, 14200): s.smoke(x, Y_S + 420)
    for w, (a, b_) in {"WIN1": (300, 9250), "WIN2": (12620, 17320)}.items():
        n = round((b_ - a) / 2400); y = 114 + 130 if w == "WIN1" else 1884 + 130
        for i in range(n): s.diffuser(a + (i + .5) * (b_ - a) / n, y, 1800, "x")
    for y in (4733, 7000): s.diffuser(17852 - 130, y, 1800, "y")
    s.access(X_M - 400, 9900); s.access(9292, Y_S + 420)
    # seams of the big field: along the lines of light and where the ceiling narrows
    s.split = [sbox(-500, Y_N, X_M, 30000), sbox(-500, -500, 10593, Y_N), sbox(X_M, 9872, 30000, 16557), sbox(X_M, 16557, 30000, Y_S), sbox(-500, Y_S, X_M, 30000), sbox(-500, 9829, X_M, Y_S), sbox(6234, Y_N, X_M, 5000)]
    return s.finish() + out


# ---------------------------------------------------------------- rooms
def room(id, **k):
    if id == "CAFETERIA": k["beyond"] = [(4393, 20026, 4493, 21796), (4493, 19926, 5196, 20026)]
    return Zone(id, pl.ROOMS[id].difference(pl.SOLID).difference(pl.CURVED), pl.ceiling(id), **k)


def rooms():
    out = []
    # lift lobby
    s = room("LIFT-LOBBY", kelvin=3500); x0, y0, x1, y1 = s.shape.bounds; yc = 12852; s.line([[(2800, yc), (7500, yc)]], 850); s.wash_slot((x0 + 15, y0), (x1 - 15, y0), 120, 400)
    for l in pl.LIFTS.values():
        a, _, b, y = l["opening"]; c = (a + b) / 2; s.downs((c - 300, c + 300), (y1 - 420,), lumen=500)
    s.sprinkler(3750, yc + 620); s.sprinkler(6550, yc + 620); s.smoke(5153.5, yc + 620); s.speaker(5153.5, yc - 620); s.diffuser(3700, yc - 620, 1200); s.diffuser(6607, yc - 620, 1200); out += s.finish()
    # reception
    s = room("RECEPTION", kelvin=3500); d = F("REC-DESK"); sofa = F("REC-SOFA"); s.wash_slot((11792, 12770), (11792, 15010), 150, 900)
    s.downs(((d[0] + d[2]) / 2,), (d[1] + 250, (d[1] + d[3]) / 2, d[3] - 250), lumen=700); s.downs(((sofa[0] + sofa[2]) / 2,), (sofa[1] + 300, sofa[3] - 300), lumen=750); s.down(9238, 15370, lumen=700)
    s.downs((8300, 9100), (12300,), lumen=600); s.downs((d[0] - 430,), (d[1] + 375, d[3] - 375), lumen=650); s.sprinkler(8700, 13600); s.sprinkler(11200, 13505); s.smoke(9600, 13505); out += s.finish()   # the pair before the desk grazes its ribs
    # west common
    s = room("WEST-COMMON"); x0, y0, x1, y1 = s.shape.bounds; c = (x0 + x1) / 2; s.downs((c,), [y0 + 700 + i * (y1 - y0 - 1400) / 4 for i in range(5)], lumen=700)
    for y in (y0 + 1400, y1 - 1400): s.sprinkler(c, y + 100)
    s.smoke(c, (y0 + y1) / 2 + 500); out += s.finish()
    # cabins
    for i in range(4):
        id = f"CABIN-0{i + 1}"; s = room(id); x0, y0, x1, y1 = s.shape.bounds; c = (x0 + x1) / 2; m = (y0 + y1) / 2; s.line([[(c - 1000, m + 76), (c + 1000, m + 76)]], 1050); s.downs((c - 700, c + 700), (y1 - 520,), lumen=700); s.downs((c - 700, c + 700), (y0 + 760,), lumen=500)
        s.diffuser(c, y0 + 190, 1800); s.sprinkler(c, y1 - 900); s.smoke(c, y0 + 760); out += s.finish()
    # head cabins
    for i in (1, 2):
        id = f"HEAD-CABIN-0{i}"; s = room(id); x0, y0, x1, y1 = s.shape.bounds; d = [f for f in pl.FURN if f.startswith("HC") and False]; xa = 13794 if i == 1 else x0; c = (xa + x1) / 2 if i == 1 else (x0 + x1) / 2; ym = 22283
        s.line([[(c - (650 if i == 1 else 900), ym), (c + (650 if i == 1 else 900), ym)]], 1000); s.downs((c - 480, c + 480), (y1 - 750,), lumen=700); s.downs((c - 480, c + 480), (y0 + 900,), lumen=500); s.diffuser((x0 + x1) / 2 + (0 if i == 2 else 250), y0 + 190, 1800); s.sprinkler(c, ym - 800); s.smoke(c, ym + 700); out += s.finish()
    # meeting rooms
    s = room("MEETING-01"); x0, y0, x1, y1 = s.shape.bounds; t = F("M1-TABLE"); c, m = (t[0] + t[2]) / 2, (t[1] + t[3]) / 2; s.line([[(c - 900, m), (c + 900, m)]], 1000); s.downs((x0 + 420,), (m - 600, m + 600), lumen=500); s.downs((x1 - 500,), (m - 600, m + 600), lumen=500); s.diffuser(c, y0 + 170, 1500); s.sprinkler(c, y1 - 500); s.smoke(c, y0 + 620); out += s.finish()
    s = room("MEETING-02"); x0, y0, x1, y1 = s.shape.bounds; t = F("M2-TABLE"); c, m = (t[0] + t[2]) / 2, (t[1] + t[3]) / 2; s.line([[(c - 1192, m), (c + 1192, m)]], 1400); s.downs((x0 + 420,), (m - 700, m + 700), lumen=500); s.downs((x1 - 620,), (m - 700, m + 700), lumen=600); s.diffuser(9900, y1 - 150, 1800); s.diffuser(11700, y1 - 150, 1200); s.sprinkler(c, m - 750); s.sprinkler(x1 - 620, m); s.smoke(c + 1400, m - 750); out += s.finish()
    # conference
    s = room("CONFERENCE"); x0, y0, x1, y1 = s.shape.bounds; t = F("CONF-TABLE"); c = (t[0] + t[2]) / 2; m = (t[1] + t[3]) / 2
    s.downs((c - 1080, c + 1080), (m - 2700, m - 900, m + 900, m + 2700), lumen=550)
    for bx in ("CONF-BENCH-N", "CONF-BENCH-S"):
        if bx in pl.FURN: q = F(bx); s.downs((q[0] + 150,), [q[1] + (k + .5) * (q[3] - q[1]) / 3 for k in range(3)], lumen=450)
    tv = F("CONF-TV"); s.downs([tv[0] + (k + .5) * (tv[2] - tv[0]) / 3 for k in range(3)], (tv[1] - 350,), lumen=500)
    for a, b in ((10480, 13390), (14085, 16730)): s.diffuser(x1 - 110, (a + b) / 2, 2400, "y")
    for y in (m - 1800, m + 1800): s.sprinkler(c, y); s.speaker(c - 1080, y); s.speaker(c + 1080, y)
    s.smoke(c, m - 2700); s.wifi(c, m + 2700); out += s.finish()
    # cafeteria
    s = room("CAFETERIA"); q = F("CAFE-COUNTER-N"); t = F("CAFE-TABLE"); h = F("CAFE-HIGH"); p = F("PANTRY-COUNTER"); x0, y0, x1, y1 = s.shape.bounds
    s.line([[(q[0], q[3] - 60), (q[2], q[3] - 60)]], 900); s.downs((p[2] - 200,), [p[1] + (k + .5) * (p[3] - p[1]) / 3 for k in range(3)], lumen=600); s.downs([h[0] + (k + .5) * (h[2] - h[0]) / 3 for k in range(3)], (h[1] + 100,), lumen=600); s.downs((5600, 7395), (21350, 23750), lumen=600)
    for a, b in ((5300, 8550),): s.diffuser((a + b) / 2, y1 - 110, 2400)
    s.sprinkler(5600, 22585); s.sprinkler(7395, 21900); s.sprinkler(7395, 23300); s.smoke(5600, 20700); s.speaker(5600, 22000); out += s.finish()
    # toilets
    for id, v in (("FEMALE-TOILET", "F-VANITY"), ("MALE-TOILET", "M-VANITY")):
        s = room(id, kelvin=3500); x0, y0, x1, y1 = s.shape.bounds; q = F(v)
        if id[0] == "F": s.wash_slot((q[0] + 15, q[1]), (q[2] - 15, q[1]), 120, 600); s.downs((700, 1740, 2850), (19700,), lumen=500); s.downs((615, 1628), (21150,), lumen=350); s.sprinkler(1740, 20200); s.smoke(2850, 20200)
        else: s.wash_slot((q[2], q[1] + 15), (q[2], q[3] - 15), 120, 600); s.downs((700, 1740, 2850), (23150,), lumen=500); s.downs((615, 1628), (24420,), lumen=350); s.sprinkler(1740, 22700); s.smoke(2850, 22700)
        out += s.finish()
    # plain rooms: tile ceiling, surface battens
    for id in ("SERVER", "BATTERY-UPS", "STORE", "SERVICE-NW", "SERVICE-SW", "STAIR"):
        s = room(id, mat="ceiling_tile" if id != "STAIR" else "ceiling", kelvin=4000); b = shrink(s.shape, 10); x0, y0, x1, y1 = s.shape.bounds
        if id == "STAIR": s.shape = tidy(s.shape); x0 = pl.STAIR["treads_x"][-1]
        if id == "STAIR": batten(s, (pl.ROOMS[id].bounds[0] + pl.STAIR["treads_x"][0]) / 2, (y0 + y1) / 2, 1200, "y")   # the other landing
        if id == "STAIR": z, s.z = s.z, 11 * 150 - 180; batten(s, (pl.ROOMS[id].bounds[0] + pl.STAIR["treads_x"][0]) / 2, (pl.STAIR["flight_down"][1] + pl.STAIR["divider"][1]) / 2, 1200, "x", 2400); s.z = z   # under the upper half landing, for the flight that goes down
        c, m = (x0 + x1) / 2, (y0 + y1) / 2; batten(s, c, m, 1200, "y" if y1 - y0 > x1 - x0 else "x"); s.sprinkler(c + (450 if y1 - y0 > x1 - x0 else 0), m + (0 if y1 - y0 > x1 - x0 else 450)); s.smoke(c - (450 if y1 - y0 > x1 - x0 else 0), m - (0 if y1 - y0 > x1 - x0 else 450)); out += s.finish()
    return out


def batten(s, x, y, L, along, lumen=3600):
    """Plain surface LED batten with end caps."""
    z = s.z; r = (x - L / 2, y - 32, x + L / 2, y + 32) if along == "x" else (x - 32, y - L / 2, x + 32, y + L / 2); s.add("metal_white", box(r[0], r[1], z - 34, r[2], r[3], z - .5, bevel=2, skip="TB")); q = [r[0] + 2, r[1] + 2, r[2] - 2, r[3] - 2]
    s.add("glow_40", flat(q, z - 34, up=False), light="none"); s.lamp("BATTEN", "area", (x, y, z - 40), lumen, size=(L - 10, 56), along=(1, 0, 0) if along == "x" else (0, 1, 0), kelvin=4000)


def build(): return open_floor() + rooms()
