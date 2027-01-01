"""The work areas: 37 desks on benches, three reading booths, the low cupboards between the benches and the copier.
Every drawn place comes from the drawing (pl.FURN, pl.JOINTS). The task chairs are the maker's files and are not built here.

    bench()    what several desks share: portal legs, rails, cable tray, felt screens
    desk()     one drawn place: veneered top with cable flap, screen on its arm, and what lies about (LIFE, TABLE)
    pedestal() three drawers on castors under about every second desk
    booths()   three seats of teal felt between four upright panels, with ledge and reading light
    cabinet()  low cupboards of smoked oak with doors that open
    copier()   the floor copier in the copy room

A desk is modelled in its own frame: the person sits at -y and looks along +y, the right hand is at -x, the top is W x D around (0, 0)."""
import math
from functools import lru_cache
import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import Polygon, box as sbox
from kit import *
from kit import _flat, _inset, _earcut_poly, _rings, _out, _take
import plan as pl

TOP = 735                                                    # upper face of every desk
OAK = (.95, .91, .85)                                        # the light oak, a little warmer in the strong light of the windows
IDS = [f"WS{i:02d}" for i in range(1, 38)]


# ------------------------------------------------------------------ helpers
def skin(rows, closed=True, smooth=40, turn=False, ref=None, key=None):
    """Surface through rows of points, turned so that it looks away from its own middle (or along ref, plan axes)."""
    m = grid(np.array(rows, float), closed_u=closed, smooth=0, uv_turn=turn, key=key); n, a = _flat(m.P); c = m.P.mean(1)
    r = c - c.mean(0) if ref is None else np.array(ref, float) * [1, -1, 1]
    if ((n * r).sum(1) * a).sum() < 0: m.flip()
    return m.smooth(smooth) if smooth else Mesh(m.P, None, m.UV, m.LM, m.CH, m.T)


def some(m, k):
    """The faces k of a mesh."""
    r = m.copy()
    for a in Mesh.__slots__: setattr(r, a, getattr(r, a)[k])
    return r


def bare(m, w, d, sides):
    """Take out the faces on those sides (N, E, S, W) of a block of +-w x +-d that stand against a wall."""
    k = np.ones(len(m.P), bool); q = m.P * [1000, -1000, 1000]
    for c in sides: k &= ~((q[..., 0 if c in "EW" else 1] * (1 if c in "ES" else -1)) > (w if c in "EW" else d) - 2.05).all(1)
    return some(m, k)


def prism0(shape, z0, z1, **k):
    """An outline pulled up with sharp edges (the empty bevel strips of prism() are taken out)."""
    m = prism(shape, z0, z1, bevel=0, **k); return some(m, _flat(m.P)[1] > 1e-9)


def board(p, mat, m, axis=2):
    """Large quiet faces across the axis take a lightmap, the narrow rims light per corner."""
    n = np.abs(_flat(m.P)[0][:, axis]) > .999; p.add(mat, some(m, n)); p.add(mat, some(m, ~n), light="vx"); return p


def pane(shape, y, look):
    """A flat face standing in the x-z plane at depth y. look -1: seen from the north (the person), 1: from the south."""
    out = []
    for q in polys(shape):
        if not q.interiors and q.convex_hull.area - q.area < .01:                                          # an outline without holes: strips from side to side, no splinters
            c = np.array(q.exterior.coords); z = np.unique(c[:, 1].round(3)); e = [[c[np.abs(c[:, 1] - k) < .01, 0].min(), c[np.abs(c[:, 1] - k) < .01, 0].max()] if (np.abs(c[:, 1] - k) < .01).sum() > 1 else None for k in z]
            e = [v if v else [q.intersection(sbox(-1e5, k - .005, 1e5, k + .005)).bounds[i] for i in (0, 2)] for v, k in zip(e, z)]; T = np.array([[(e[i][0], z[i]), (e[i][1], z[i]), (e[i + 1][1], z[i + 1]), (e[i + 1][0], z[i + 1])] for i in range(len(z) - 1)]); i4 = [0, 1, 2, 3]
        else: v, t = _earcut_poly(_rings(q)); T = v[t]; i4 = [0, 1, 2, 2]
        P = B(np.stack([T[..., 0], np.full(T.shape[:2], float(y)), T[..., 1]], 2))[:, i4]; ref = np.tile([0., -look, 0.], (len(P), 1)); o = _out(P, ref); U = (T * .001)[:, i4]
        out.append(Mesh(_take(P, o), np.repeat(ref[:, None], 4, 1), _take(U, o), _take(U, o), np.zeros(len(P), int)))
    return join(out)


def tiles(rects, z, up=1):
    """Many small flat rectangles [x0, y0, x1, y1] at height z: keys, socket faces, glowing strips."""
    r = np.array(rects, float).reshape(-1, 4); k = np.full(len(r), float(z)); P = B(np.stack([np.c_[r[:, a], r[:, b], k] for a, b in ((0, 1), (2, 1), (2, 3), (0, 3))], 1))
    ref = np.tile([0, 0, float(up)], (len(r), 1)); o = _out(P, ref); return Mesh(_take(P, o), np.repeat(ref[:, None], 4, 1), _take(P[..., :2], o))


def bar(a, b, w, h, w1=None, h1=None, r=.3, caps=True, key=None):
    """Straight bar with rounded edges from a to b: w across, h in height, may taper to w1 x h1."""
    a, b = np.array(a, float), np.array(b, float); d = (b - a) / np.linalg.norm(b - a); u = np.cross(d, [0, 0, 1.] if abs(d[2]) < .95 else [0, 1., 0]); u /= np.linalg.norm(u); v = np.cross(u, d)
    def ring(c, w, h): k = min(w, h) * r; return c + np.array([(sx * (w / 2 - (k if t else 0)), sy * (h / 2 - (0 if t else k))) for sx, sy, t in ((-1, -1, 0), (-1, -1, 1), (1, -1, 1), (1, -1, 0), (1, 1, 0), (1, 1, 1), (-1, 1, 1), (-1, 1, 0))]) @ np.array([u, v])
    rows = [ring(a, w, h), ring(b, w1 or w, h1 or h)]
    return skin([np.repeat(a[None], 8, 0), *rows, np.repeat(b[None], 8, 0)] if caps else rows, smooth=60, key=key)


def raised(m, y0, y1, h):
    """A wedge: everything above the ground rises by up to h from y0 to y1."""
    k = np.clip((-m.P[..., 1] * 1000 - y0) / (y1 - y0), 0, 1); m.P[..., 2] += np.where(m.P[..., 2] > 1e-6, k * h * .001, 0); return m


def disc(x, y, r, z, seg=16, up=True): return flat(circle(x, y, r, seg), z, up=up, uv="local")


def lay(p, things, x=0, y=0, deg=0, z=0):
    """Put a small thing, modelled around (0, 0, 0), somewhere. things = [(material, mesh[, light])]."""
    for t in things: p.add(t[0], t[1].copy().turn(deg).move(x, y, z), light=t[2] if len(t) > 2 else "vx")
    return p


def world(cx, cy, facing, x, y):
    """Point (x, y) of the own frame of a thing that stands at (cx, cy) and looks to facing."""
    a = math.radians(TURN[facing]); c, s = math.cos(a), math.sin(a); return cx + c * x + s * y, cy - s * x + c * y


def local(cx, cy, facing, X, Y):
    a = math.radians(TURN[facing]); c, s = math.cos(a), math.sin(a); X, Y = X - cx, Y - cy; return c * X - s * Y, s * X + c * Y


def against(r, side):
    """Does this side (N, E, S, W on the drawing) of a rectangle stand against a wall along its whole length?"""
    k = 0 if side in "EW" else 1; v = r[k] if side in "WN" else r[k + 2]
    return any(abs((q[k + 2] if side in "WN" else q[k]) - v) < 4 and q[1 - k] < r[1 - k] + 20 and q[3 - k] > r[3 - k] - 20 for q in [*pl.WALLS.values(), *pl.COLUMNS.values(), *[s[k] for s in pl.SHAFTS.values() for k in ("outer", "inner") if k in s]])


def compass(letter, facing): return "SENW"[("SENW".index(letter) + TURN[facing] // 90) % 4]


# ------------------------------------------------------------------ benches
ROWS = [(("WS01", "WS03"), ("WS02", "WS04")), (("WS05", "WS07"), ("WS06", "WS08")), (("WS09", "WS11"), ("WS10", "WS12")), (("WS13", "WS14", "WS15", "WS16"), ()),
        (("WS17", "WS18", "WS19"), ("WS20", "WS21", "WS22")), (("WS23", "WS24", "WS25"), ("WS26", "WS27", "WS28")), (("WS29", "WS30"), ()), (("WS31", "WS32"), ()), (("WS33", "WS34"), ("WS35", "WS36", "WS37"))]


def bench(n, rows):
    """Portals, rails and cable tray for the desks that stand together. Own frame: the first row sits at -y, the middle line (or the wall) is y = 0."""
    f = pl.FURN[rows[0][0]]["facing"]; R = [pl.FURN[i]["desk"] for i in rows[0]]; u = (min(r[0] for r in R), min(r[1] for r in R), max(r[2] for r in R), max(r[3] for r in R))
    cx, cy = {"S": ((u[0] + u[2]) / 2, u[3]), "N": ((u[0] + u[2]) / 2, u[1]), "E": (u[2], (u[1] + u[3]) / 2), "W": (u[0], (u[1] + u[3]) / 2)}[f]
    def span(i): r = pl.FURN[i]["desk"]; a, b = local(cx, cy, f, r[0], r[1]), local(cx, cy, f, r[2], r[3]); return min(a[0], b[0]), max(a[0], b[0]), max(abs(a[1]), abs(b[1]))
    S = [sorted(span(i) for i in row) for row in rows]; deep = S[0][0][2]; double = bool(rows[1]); spots = []
    for side, row in zip((-1, 1), S):                                                                     # one portal at each end and one at each joint
        for k, (a, b, _) in enumerate(row): spots.append((a + 16.5 if k == 0 else (a + row[k - 1][1]) / 2, side, k > 0))
        if row: spots.append((row[-1][1] - 16.5, side, False))
    legs = []
    for x, side, joint in sorted(spots, key=lambda q: q[2]):
        twin = next((l for l in legs if abs(l[0] - x) < 6 and side not in l[1]), None)
        if twin: twin[1].append(side)
        else: legs.append([x, [side]])
    p = Part(f"WORK_BENCH_{n}", coll="FURNITURE"); back = 20 if not double else 0
    for x, sides in legs:
        a = -deep + 60 if -1 in sides else 24; b = deep - 60 if 1 in sides else (-back if not double else -24); H = TOP - 38
        p.add("bronze", *[bar((x, y, 12), (x, y, H), 25, 50, r=.08, caps=False) for y in (a + 25, b - 25)], box(x - 12.5, a + 50, H - 40, x + 12.5, b - 50, H, bevel=0, skip="TNS"), light="vx")
        p.add("rubber", *[cyl(x, y, 15, 0, 12, bevel=0, seg=6, skip="TB") for y in (a + 25, b - 25)])
    for side, row in zip((-1, 1), S):
        if not row: continue
        xs = sorted(l[0] for l in legs if side in l[1]); lo, hi = xs[0] + 12.5, xs[-1] - 12.5; ys = (side * 150,) if double else (-130, -deep + 150)
        p.add("bronze", *[box(lo, y - 15, TOP - 64, hi, y + 15, TOP - 26, bevel=0, skip="EWT") for y in ys], light="vx")
    lo, hi = min(l[0] for l in legs) + 40, max(l[0] for l in legs if -1 in l[1]) - 40; t = (-90, 90) if double else (-112, -24)
    p.add("metal_dark", box(lo, t[0], 592, hi, t[1], 655, bevel=0, skip="T"), light="vx")                  # tray for the cables, and the guide that brings them up from the floor
    for a, b, _ in S[0]: x = (a + b) / 2 + 330; y = sum(t) / 2; p.add("metal_dark", tube([(x, y, 6), (x, y, 592)], 15, seg=6, caps=False), box(x - 55, y - 40, 0, x + 55, y + 40, 6, bevel=0, skip="B"), light="vx")
    p.at(cx, cy, f); out = [p]
    if double:                                                                                             # low felt screens on the middle line
        for k, ((a, b, _), _o) in enumerate(zip(S[0], S[1])):
            q = Part(f"WORK_SCREEN_{n}_{k + 1}", coll="FURNITURE"); x = (a + b) / 2
            board(q, "felt_grey", upright(rrect(0, 0, 1160, 360, 30, 3), (x - 580, -12), (x + 580, -12), TOP + 40, 24, bevel=5, skip="").shift_uv(n, k), axis=1)
            q.add("bronze", *[box(x + s * 400 - 20, -17, TOP + 1, x + s * 400 + 20, 17, TOP + 48, bevel=1.5, skip="B") for s in (-1, 1)], light="vx"); q.at(cx, cy, f); out.append(q)
    return out


# ------------------------------------------------------------------ technology
@lru_cache(None)
def monitor(on):
    """27 inch, 611 x 355. Origin: middle of the glass, which looks to -y. Returns everything but the picture."""
    w, h = 305.5, 177.5; o = np.array(rrect(-w, -h, w, h, 5, 2)); row = lambda r, y: np.c_[np.array(r)[:, 0], np.full(len(r), float(y)), np.array(r)[:, 1]]; a, b = rrect(-175, -112, 175, 112, 26, 2), rrect(-138, -80, 138, 80, 20, 2)
    case = [skin([row(_inset(o, 1.2), 0), row(o, 1.2), row(o, 8), row(_inset(o, 3), 11)], smooth=50), pane(_inset(o, 3), 11, 1), skin([row(a, 11), row(a, 20), row(b, 34)], smooth=30), pane(b, 34, 1), box(-50, 34.5, -50, 50, 40, 50, bevel=0, skip="N")]
    face = Polygon(_inset(o, 1.2)); face = face.difference(sbox(-w + 7, -h + 15, w - 7, h - 7)) if on else face
    return [("plastic_black", join(case).tint(1.25)), ("plastic_black", pane(face, 0, -1).tint(.55))]


UI = dict(ink=(.01, .05, .06, .30), white=(.72, .325, .94, .365), sand=(.78, .64, .94, .73), ice=(.78, .47, .94, .57), grey=(.982, .1, .994, .9), wave=(.104, .085, .272, .378), bars=(.703, .085, .96, .378), all=(0, 0, 1, 1))      # plain areas of the laptop picture


def surface(kind, key):
    """What a screen shows, from the viewer's lower left: [(layer, x0, z0, x1, z1, area of UI)]. Only blocks and lines, nothing that can be read."""
    g = rng("surface", kind, key); line = lambda k, x, z, w, c="ink", h=.011: (k, x, z, x + w, z + h, c)
    if kind == "dash": return [(0, 0, 0, 1, 1, "all")]
    if kind == "page":                                                                                     # two pages side by side
        out = [(0, 0, 0, 1, 1, "grey"), (1, 0, .955, 1, 1, "ink"), (1, .13, .035, .53, .925, "white"), (1, .56, .035, .96, .925, "white"), (2, .59, .55, .93, .87, "wave"), line(2, .17, .85, .2, h=.02)]
        out += [(1, .025, .74 - .19 * k, .1, .9 - .19 * k, "white") for k in range(4)] + [line(2, .17, .78 - .047 * k, (.32 - .06 * g.random()) if k % 5 != 4 else .15 + .08 * g.random()) for k in range(15)]
        return out + [line(2, .6, .48 - .047 * k, (.32 - .06 * g.random()) if k % 4 != 3 else .17) for k in range(8)]
    if kind == "mail":                                                                                     # folders, a list, one open letter
        out = [(0, 0, 0, 1, 1, "white"), (1, 0, 0, .05, 1, "ink"), (1, .05, 0, .33, 1, "grey"), (2, .055, .7, .325, .8, "ice"), (1, .38, .1, .62, .24, "sand"), line(1, .38, .87, .26, h=.022)]
        for k in range(8): z = .93 - .115 * k; out += [line(3, .07, z, .1 + .06 * g.random(), h=.014), line(3, .07, z - .035, .18 + .05 * g.random(), "sand" if k != 1 else "ink", .009)]
        return out + [line(1, .38, .77 - .05 * k, (.5 + .06 * g.random()) if k % 5 != 4 else .24) for k in range(9)]
    out = [(0, 0, 0, 1, 1, "white"), (1, 0, .945, 1, 1, "ink"), (1, 0, .87, 1, .915, "ice"), (1, 0, 0, .05, .87, "grey"), (1, .69, .5, .97, .84, "bars"), (1, .05, .36, .66, .405, "sand")]            # a table with figures
    return out + [line(2, .08 + .15 * c, .82 - .052 * r, (.09 if c == 0 else .045) + .03 * g.random()) for r in range(13) for c in range(4) if r not in (4, 9) or c == 0]


SHOWS = dict(mat="wall", plain="mail", laptop="page", books="sheet", dock="wall", headset="mail", lamp="page", tray="dash", pair="dash", front="wall", bare="wall")


WALLPAPER = ("screen_desk", "screen_dunes", "screen_mist", "screen_rings")


def picture_of(i, kind):
    """The face of screen i: a wallpaper, each cut a little differently, or one of the work surfaces. Returns (material, mesh)."""
    w, h = 305.5, 177.5; X = lambda s: w - 7.3 - s * (2 * w - 14.6); Z = lambda t: -h + 15.3 + t * (2 * h - 22.6); g = rng("picture", i); show = SHOWS[kind]; out = []
    if show == "wall":
        m = picture((X(0), 0), (X(1), 0), Z(0), Z(1)); k = .72 + .26 * g.random(); u = m.UV.copy()
        if g.random() < .5: u[..., 0] = 1 - u[..., 0]
        m.UV = u * k + np.array([g.random(), g.random() * .5]) * (1 - k); return WALLPAPER[sum(map(ord, str(i))) % 4], m.tint(.9 + .2 * g.random())
    for k, x0, z0, x1, z1, c in surface(show, i): m = picture((X(x0), -1.0 * k), (X(x1), -1.0 * k), Z(z0), Z(z1)); u = UI[c]; m.UV = m.UV * [u[2] - u[0], u[3] - u[1]] + [u[0], u[1]]; out.append(m.tint(.74) if c == "ink" and k else m)
    return "screen_laptop", join(out).tint(.88 + .14 * g.random())


def soft(path, n=14):
    """A line that lies as a cable lies: one smooth curve through the points, without overshooting."""
    p = np.array(path, float); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]; t = np.linspace(0, s[-1], n); return np.stack([PchipInterpolator(s, p[:, k])(t) for k in range(3)], 1)


def arm(xb, yb, hx, hy, hz):
    """Post with clamp at the back edge and a sprung arm to the plate behind the screen."""
    z = TOP; return [("bronze", join([box(xb - 34, yb - 30, z + .4, xb + 34, yb + 30, z + 9, bevel=1.5), cyl(xb, yb, 14, z + 9, z + 152, bevel=0, seg=10, skip="TB"), cyl(xb, yb, 21, z + 152, z + 200, bevel=0, seg=12, skip=""),
        bar((xb, yb, z + 178), (hx, hy + 14, hz), 42, 36, 34, 28), cyl(hx, hy + 13, 18, hz - 24, hz + 24, bevel=0, seg=8, skip="")]))]


@lru_cache(None)
def keyboard(dark):
    rows = [[1] * 16, [1] * 13 + [2, 1], [1.5] + [1] * 12 + [1.5, 1], [1.75] + [1] * 11 + [2.25, 1], [2.25] + [1] * 10 + [1.75, 1, 1], [1.25] * 3 + [6.25] + [1] * 6]; keys = []
    for k, row in enumerate(rows):
        x, y = 148, 46.3 - k * 18.5
        for w in row: keys.append((x - w * 18.5 + 1.3, y - 7.8, x - 1.3, y + 7.8)); x -= w * 18.5
    deck = raised(prism(rrect(-153, -63, 153, 63, 9, 2), 0, 8.5, bevel=1.8, key="kb"), -63, 63, 6); caps = raised(tiles(keys, 9.6), -63, 63, 6)
    return [("plastic_black", deck), ("plastic_black", caps.tint(1.9))] if dark else [("plastic_white", deck.tint(.72)), ("plastic_white", caps)]


@lru_cache(None)
def mouse(dark):
    m = lathe(0, 0, [(.94, 0), (1, .3), (.9, .68), (.55, .93), (0, 1)], seg=12, smooth=0); m.P *= [30, 52, 33]; m.P[..., 2] *= 1 - .3 * (-m.P[..., 1] / .052).clip(-.4, 1); m.smooth(70); wheel = cyl(0, 0, 6.5, -3, 3, bevel=0, seg=8, skip="TB").tilt(90, "y").move(0, 23, 21.6)
    return [("plastic_black", m.tint(1.3)), ("gap_dark", wheel)] if dark else [("plastic_white", m), ("metal_dark", wheel)]


@lru_cache(None)
def laptop():
    """Open notebook computer, 312 x 221, the lid leans back by 18 degrees."""
    keys = [(x - 16.6, y - 7.6, x, y + 7.6) for k, y in enumerate((84, 65.5, 47, 28.5, 10)) for x in np.arange(139, -128, -18.55)] + [(139 - 51, -16.6, 139, 1.4 - 1), (-52, -16.6, 84, .4), (-139, -16.6, -56, .4)]
    lid = join([box(-156, 0, 0, 156, 5, 216, bevel=1.4, skip="N")]).tilt(-18).move(0, 104, 11); face = Polygon(rrect(-155, 1, 155, 215, 7, 2)); hole = sbox(-149, 12, 149, 207); pic = picture((149, 0), (-149, 0), 12, 207); pic.UV = pic.UV * [.9, 1] + [.05, 0]
    return [("metal_white", join([prism(rrect(-156, -110, 156, 110, 9, 2), 1.4, 11.5, bevel=1.6), lid, tiles([(-58, -98, 58, -24)], 11.9)]).tint([.60, .59, .57])), ("plastic_black", tiles(keys, 12.0)),
            ("plastic_black", pane(face.difference(hole), 0, -1).tilt(-18).move(0, 103.9, 11).tint(.6)), ("screen_laptop", pic.tilt(-18).move(0, 103.9, 11), "none"), ("plastic_black", box(-120, 98, 10, 120, 106, 15, bevel=0, skip="B"))]


@lru_cache(None)
def docked():
    """Closed notebook computer standing on its long edge in a small stand."""
    return [("metal_white", join([box(-8.5, -156, 9, -.6, 156, 230, bevel=2, skip="B"), box(.6, -156, 9, 8.5, 156, 230, bevel=2, skip="B")]).tint([.60, .59, .57])),
            ("metal_dark", join([box(-42, -60, 0, 42, 60, 9, bevel=1.5, skip="B"), box(-16, -60, 9, -9.5, 60, 62, bevel=1, skip="B"), box(9.5, -60, 9, 16, 60, 62, bevel=1, skip="B")]))]


@lru_cache(None)
def headset():
    t = np.radians(np.linspace(-14, 194, 11)); band = skin([[(r * math.cos(a), y, 188 + 92 * (r / 82) * math.sin(a)) for r, y in ((84, -9), (84, 9), (80, 9), (80, -9))] for a in t], smooth=35)
    cups = [lathe(0, 0, [(0, 0), (32, 1), (36, 9), (35, 20), (27, 27), (0, 27)], 10, 50).tilt(s * 84, "y").move(s * 74, 0, 166) for s in (-1, 1)]; mic = tube([(78, 0, 150), (84, -30, 118), (70, -66, 104)], 2, seg=4)
    return [("plastic_black", join([band, *cups, mic]).tint(1.2)), ("bronze", join([lathe(0, 0, [(52, .2), (52, 5.5), (50, 7), (0, 7)], 14, 30), tube([(0, 0, 7), (0, 0, 262)], 6, seg=6, caps=False), box(-28, -11, 262, 28, 11, 270, bevel=0, skip="")]))]


def cord(a, b, sag=(0, 0)):
    """A charging cable that lies on the desk: from a (height 9 above the top) to b at the flap, where it goes down."""
    a, b = np.array(a, float), np.array(b, float); m = a * .45 + b * .55 + np.array(sag, float); q = lambda p, z: (p[0], p[1], z)
    return [("rubber", tube([q(a, TOP + 8), q(a * .8 + m * .2, TOP + 2.6), q(m, TOP + 2.6), q(m * .3 + b * .7, TOP + 2.6), q(b, TOP + 2.6), (b[0], b[1] + 7, TOP - 6)], 2, seg=4, caps=False))]


@lru_cache(None)
def phone(): return [("metal_dark", prism(rrect(-36, -74, 36, 74, 10, 3), .4, 8, bevel=1.4, skip="TB")), ("glass_black", flat(_inset(np.array(rrect(-36, -74, 36, 74, 10, 3)), 1.4), 8, uv="local"))]


def lamp(reach):
    """Slim reading lamp: disc foot, post, flat head of 300 mm that reaches to the person's middle (reach = -1 or 1 along x)."""
    h = 430; return [("bronze", join([cyl(0, 0, 88, 0, 11, bevel=2, seg=24), tube([(0, 0, 11), (0, 0, h)], 6.5, seg=8, caps=False), bar((-reach * 22, 0, h + 5), (reach * 330, -40, h + 5), 26, 11)])), ("glow_40", tiles([(-112, -8, 112, 8)], 0, -1).turn(math.degrees(math.atan2(40, reach * 352))).move(reach * 200, -25, h - 1.2), "none")]


# ------------------------------------------------------------------ paper, cups and other small things
def book(w, d, h, mat, key):
    """A bound book lying down, spine at -x."""
    return [(mat, join([box(-w / 2, -d / 2, h - 2.5, w / 2, d / 2, h, bevel=.7, skip="B"), box(-w / 2 + 2.5, -d / 2, .4, w / 2, d / 2, 2.9, bevel=0, skip="TBW"), box(-w / 2, -d / 2, .4, -w / 2 + 2.5, d / 2, h - 2.5, bevel=0, skip="TBE")]).vary(.16, key)), ("paper", box(-w / 2 + 2.5, -d / 2 + 3, 2.9, w / 2 - 3, d / 2 - 3, h - 2.5, bevel=0, skip="TBW"))]


@lru_cache(None)
def pen(): return [("bronze", tube([(-66, 0, 4.4), (58, 0, 4.4)], 4, seg=6)), ("bronze_brushed", bar((58, 0, 4.4), (70, 0, 4.4), 7, 7, 1.6, 1.6))]


@lru_cache(None)
def notebook(mat):
    return book(148, 210, 15, mat, mat) + [("gap_dark", tiles([(54, -105, 59, 105)], 15.35))]


@lru_cache(None)
def open_book():
    u = np.array([0, 4, 20, 62, 145]); hgt = np.array([3, 7.4, 9.6, 8.8, 6.6]); out = [("book_c", box(-149, -107, .4, 149, 107, 2.4, bevel=0, skip="B"))]
    for s in (-1, 1): h = hgt - (1.2 if s < 0 else 0); out += [("paper", join([skin([[(s * a, v, c) for a, c in zip(u, h)] for v in (-104, 104)], False, 30, ref=(0, 0, 1), key=s), skin([[(s * 145, v, c) for v in (-104, 104)] for c in (2.4, h[-1])], False, 0, ref=(s, 0, 0)), *[skin([[(s * a, v, c) for a, c in zip(u, h)], [(s * a, v, 2.4) for a in u]], False, 0, ref=(0, v, 0)) for v in (-104, 104)]]))]
    return out


@lru_cache(None)
def mug():
    return [("ceramic", join([lathe(0, 0, [(30, .4), (39.5, 6), (41, 91), (39.4, 93), (37.8, 90), (36, 11), (0, 8)], 14, 50), tube(bend([(39, 0, 76), (66, 0, 76), (66, 0, 30), (39, 0, 30)], 18, 2), 5, seg=5, caps=False)]))]


@lru_cache(None)
def beaker(k=0):
    """Stoneware without a handle: sand, slate or sage."""
    return [("ceramic", lathe(0, 0, [(28, .4), (34.5, 84), (32.6, 85.5), (31, 82), (26, 9), (0, 8)], 14, 50).tint(([.50, .45, .38], [.115, .125, .13], [.25, .29, .26])[k]))]




@lru_cache(None)
def coaster(): return [("leather_tan", cyl(0, 0, 48, .4, 3.6, bevel=0, seg=18).tint(.5))]


@lru_cache(None)
def bottle(mat): return [(mat, lathe(0, 0, [(33, .4), (35.5, 4), (35.5, 168), (31, 190), (22.5, 203), (22.5, 212)], 12, 45)), ("bronze", cyl(0, 0, 24, 209, 240, bevel=2.5, seg=12))]


@lru_cache(None)
def spectacles():
    t = np.linspace(0, 2 * math.pi, 13)[:-1]; ring = lambda o: tube([(o + 24 * math.cos(a), 1.5 * math.sin(a), 21 + 19 * math.sin(a)) for a in t], 1.5, seg=3, closed=True)
    return [("plastic_black", join([ring(-32), ring(32), tube([(-8, 0, 26), (0, -1, 28), (8, 0, 26)], 1.4, seg=3), *[tube([(o * 56, 0, 27), (o * 58, 90, 20), (o * 56, 128, 3)], 1.4, seg=3) for o in (-1, 1)]]))]


@lru_cache(None)
def cup():
    pens = [tube([(0, 0, 12), (18 * math.cos(a), 18 * math.sin(a), h)], 3.4, seg=5) for a, h in ((.4, 148), (2.3, 140), (4.4, 152))]
    return [("ceramic", lathe(0, 0, [(35, .4), (37, 3), (37, 95), (34.6, 95.5), (33.6, 12), (0, 10)], 14, 45).tint([.62, .58, .53])), ("bronze", pens[0]), ("plastic_black", pens[1]), ("book_a", pens[2])]


@lru_cache(None)
def plant(kind, k, big=1.0):
    """A small pot plant. "blade": upright leaves with a light rim, "round": a bush of small oval leaves on thin stalks."""
    g = rng("plant", kind, k); R, H = (47, 88) if kind == "blade" else (50, 76); rim, dark, mid = [], [], []
    out = [("ceramic", lathe(0, 0, [(R - 9, .4), (R - 6, 2), (R, H), (R - 3.5, H), (R - 5, H - 12)], 13 if big == 1 else 20, 45).tint([.80, .77, .72] if kind == "blade" else [.34, .33, .32])), ("soil", disc(0, 0, R - 4.6, H - 11, 14))]
    if kind == "blade":
        for i in range(8):
            a = i * 2.4 + g.random() * .5; r = 5 + 2.9 * i; L = (232 - 13 * i) * (.85 + .3 * g.random()); lean = .05 + .022 * i + .05 * g.random(); w = 12.5 + 3 * g.random(); tw = g.random() * 2 - 1; rows = []
            for s, b in ((0, .66), (.3, .98), (.62, .92), (.86, .5), (1, 0)):
                f = a + 1.57 + tw * s; c = np.array([(r + lean * L * s ** 1.6) * math.cos(a), (r + lean * L * s ** 1.6) * math.sin(a), H - 12 + L * s]); e = np.array([math.cos(f), math.sin(f), 0]); n = np.array([math.cos(a), math.sin(a), 0]); rows.append([c + e * (v * b * w) - n * (3.2 * b * (1 - abs(v))) for v in (-1, -.74, 0, .74, 1)])
            rows = np.array(rows); ref = (math.cos(a), math.sin(a), .1); rim += [skin(rows[:, :2], False, 60, ref=ref), skin(rows[:, 3:], False, 60, ref=ref)]; dark.append(skin(rows[:, 1:4], False, 60, ref=ref).vary(.25, k, i))
        out += [("leaf_c", join(rim).tint(1.15)), ("leaf_b", join(dark))]
    else:
        for i in range(17):
            a = i * 2.4 + g.random() * .6; el = math.radians(78 - 4.1 * i + 10 * g.random()); d = 40 + 26 * g.random(); c0 = np.array([7 * math.cos(a), 7 * math.sin(a), H - 12.]); u = np.array([math.cos(a) * math.cos(el), math.sin(a) * math.cos(el), math.sin(el)]); c1 = c0 + u * d + [0, 0, 8]; L = 44 + 15 * g.random(); w = L * .34
            e = np.array([-math.sin(a), math.cos(a), 0]); u2 = u * [1, 1, .45] + [0, 0, .05]; u2 /= np.linalg.norm(u2); up = np.cross(u2, e); up = up if up[2] > 0 else -up
            rows = np.array([[c1 + u2 * (L * s) + e * (v * b * w) + up * (abs(v) * b * 5 - 26 * s * s * .5) for v in (-1, 0, 1)] for s, b in ((0, .12), (.28, .86), (.62, .92), (.88, .5), (1, 0))]); (mid if i % 3 else dark).append(skin(rows, False, 60, ref=tuple(up)).vary(.2, k, i))
            dark.append(skin(np.array([[c0 - e * 1.1, c0 + e * 1.1], [c1 - e * 1.1, c1 + e * 1.1]]), False, 0, ref=tuple(up)))
        out += [("leaf_a", join(mid)), ("leaf_b", join(dark).tint(1.2))]
    return [(a, m.scale(big)) for a, m in out]


@lru_cache(None)
def tray():
    """Two letter trays, one above the other, with a few sheets."""
    o = sbox(-170, -128, 170, 128); ring = o.difference(sbox(-166.5, -140, 166.5, 124.5)); out = []
    for z in (4, 74): out += [("metal_dark", join([prism0(ring, z, z + 42, skip=""), tiles([(-167, -127, 167, 125)], z + 1.5)]))]
    return out + [("metal_dark", join([box(x - 4, 117, .4, x + 4, 125, 75, bevel=0, skip="TB") for x in (-164, 164)] + [box(x - 4, -126, .4, x + 4, -118, 75, bevel=0, skip="TB") for x in (-164, 164)])), ("paper", join([box(-150, -108, 5.6, 148, 103, 19, bevel=0, skip="B").turn(1), box(-149, -106, 75.6, 149, 104, 82, bevel=0, skip="B").turn(-1.5)]))]


@lru_cache(None)
def folder(mat): return [(mat, join([box(-112, -156, .4, 112, 156, 2.2, bevel=0, skip="TB"), box(-112, -156, 9, 112, 156, 10.8, bevel=.6, skip="B"), box(-112, -156, 2.2, -110.5, 156, 9, bevel=0, skip="TBE")])), ("paper", box(-109, -150, 2.2, 108, 151, 9, bevel=0, skip="TBW"))]


@lru_cache(None)
def served():
    """Round-cornered tray with a carafe and three beakers."""
    o = Polygon(rrect(-190, -125, 190, 125, 34, 4)); i = Polygon(rrect(-187, -122, 187, 122, 31, 4)); b = beaker()[0][1]
    return [("bronze", join([prism0(o.difference(i), .4, 22, skip="B"), flat(i, 2.4, uv="local")])), ("ceramic", join([lathe(0, 0, [(40, .4), (46, 6), (47, 90), (38, 150), (21, 186), (20, 214), (24, 222), (20.5, 221), (17, 200)], 16, 50).move(-95, 22, 2.6), *[b.copy().move(x, y, 2.6) for x, y in ((28, 46), (104, 20), (52, -44))]]))]


@lru_cache(None)
def mat(kind):
    w, d = (390, 180) if kind == "felt_dark" else (360, 200); m = prism(rrect(-w, -d, w, d, 14, 3), .4, 3.4, bevel=1, key=kind).tint(1 if kind == "felt_dark" else .5); k = _flat(m.P)[0][:, 2] > .999
    return [(kind, some(m, k), "auto"), (kind, some(m, ~k))]


def life(kind, s, key):
    """What lies on a desk: [(things, x, y, turn, z)]. s = 1: the fuller side is on the person's left, -1 on the right."""
    g = rng("life", key); j = lambda a: (g.random() * 2 - 1) * a; tone = int(rng("beaker", key).integers(3)); dark = kind in ("mat", "dock", "lamp", "pair", "tray")
    type_ = [(keyboard(dark), j(14), -122 + j(9), j(2.2), 0), (mouse(dark), -222 + j(10), -118 + j(14), 4 + j(8), 0)]; lift = lambda q, z: [(a, x, y, d, zz + z) for a, x, y, d, zz in q]
    return {"plain": type_ + [(coaster(), s * 398, -30, 0, 0), (beaker(tone), s * 399, -29, 0, 3.6), (phone(), -s * 410, -110 + j(20), 7 * s, 0)],
            "mat": [(mat("felt_dark"), -s * 28, -104, j(.5), 0)] + lift(type_, 3.4) + [(notebook("book_c"), s * 470, -78, -6 * s, 0), (pen(), s * 463, -60, 74, 15.5), (mug(), s * 438, 104, 150 + j(30), 0)],
            "laptop": type_ + [(laptop(), s * 424, -18, s * 21, 0), (mug(), -s * 428, 46, 200 + j(40), 0)],
            "books": type_ + [(book(165, 235, 27, "book_b", key), s * 452, 118, 4, .0), (book(152, 222, 19, "book_a", key), s * 449, 121, -7, 27), *([] if key in PLANTS else [(book(140, 205, 15, "book_c", key), s * 455, 116, 9, 46)]), (phone(), s * 380, -128, -9 * s, 0)],
            "dock": type_ + [(docked(), s * 505, 74, 0, 0), (coaster(), -s * 412, 20, 0, 0), (beaker(tone), -s * 411, 21, 0, 3.6)],
            "headset": [(mat("leather_tan"), -s * 40, -96, j(.6), 0)] + lift(type_, 3.4) + [(headset(), s * 497, 168, s * 24, 0), (open_book(), s * 446, -84, -s * 5, 0), (pen(), s * 505, -60, 62, 10)],
            "bare": [(keyboard(False), j(8), 20 + j(8), j(1.2), 0), (mouse(False), -196, 26, 6, 0)],
            "lamp": type_ + [(lamp(-s), s * 498, 196, 0, 0), (notebook("book_a"), s * 436, -84, 5 * s, 0), (spectacles(), s * 430, -100, 196, 15.6), (pen(), s * 330, -96, 96, 0)],
            "front": [(laptop(), j(10), -92, j(2.5), 0), (mouse(True), -236, -96, 8, 0), (bottle("metal_white"), -s * 428, 96, 0, 0), (folder("book_b"), s * 424, -66, -5 * s, 0)],
            "tray": type_ + [(tray(), s * 418, 128, 0, 0), (cup(), -s * 462, 176, 30, 0)],
            "pair": type_ + [(book(160, 230, 24, "book_c", key), -s * 462, 106, 6, 0), (book(145, 210, 16, "book_b", key), -s * 459, 108, -4, 24), (spectacles(), -s * 458, 74, 170, 40.4), (mug(), s * 414, 8, 20, 0)]}[kind]


#        kind of place, fuller side, screen on, pedestal
TABLE = dict(WS01=("bare", 1, 0, 0), WS02=("books", -1, 1, 1), WS03=("front", 1, 1, 1), WS04=("plain", 1, 1, 0), WS05=("dock", 1, 1, 1), WS06=("lamp", 1, 1, 0), WS07=("bare", -1, 0, 0), WS08=("headset", 1, 1, 1),
             WS09=("tray", 1, 1, 0), WS10=("laptop", 1, 1, 1), WS11=("pair", -1, 0, 0), WS12=("mat", -1, 1, 1), WS13=("pair", 1, 1, 0), WS14=("headset", -1, 1, 1), WS15=("plain", 1, 0, 0), WS16=("books", 1, 1, 1),
             WS17=("dock", 1, 0, 1), WS18=("mat", -1, 1, 0), WS19=("bare", 1, 0, 1), WS20=("plain", -1, 1, 0), WS21=("laptop", 1, 1, 1), WS22=("books", 1, 0, 0), WS23=("mat", 1, 1, 1), WS24=("laptop", -1, 1, 0),
             WS25=("tray", 1, 1, 1), WS26=("front", -1, 1, 0), WS27=("lamp", 1, 1, 1), WS28=("bare", 1, 0, 0), WS29=("books", -1, 1, 1), WS30=("headset", 1, 1, 0), WS31=("plain", 1, 1, 0), WS32=("mat", 1, 1, 1),
             WS33=("laptop", 1, 1, 1), WS34=("bare", -1, 0, 0), WS35=("tray", -1, 1, 0), WS36=("pair", 1, 1, 1), WS37=("dock", -1, 1, 0))
PLANTS = dict(WS02=(1, 468, 172, "round"), WS16=(1, -470, 168, "blade"), WS22=(-1, -466, 180, "blade"), WS29=(1, 466, 120, "round"))                                   # where a small plant stands (x, y)


def beside(id, side):
    """How far away the next desk stands on the person's left (1) or right (-1). None at the end of a bench."""
    f = pl.FURN[id]; a = f["desk"]; dx, dy = world(0, 0, f["facing"], side, 0); k = 0 if abs(dx) > .5 else 1; up = (dx if k == 0 else dy) > 0
    for j in IDS:
        b = pl.FURN[j]["desk"]
        if j == id or pl.FURN[j]["facing"] != f["facing"] or min(a[3 - k], b[3 - k]) - max(a[1 - k], b[1 - k]) < 300: continue
        g = b[k] - a[k + 2] if up else a[k] - b[k + 2]
        if -6 < g < 14: return g
    return None


def desk(id):
    f = pl.FURN[id]; r = f["desk"]; look = f["facing"]; cx, cy = (r[0] + r[2]) / 2, (r[1] + r[3]) / 2; W, D = (r[2] - r[0], r[3] - r[1]) if look in "NS" else (r[3] - r[1], r[2] - r[0]); kind, s, on, ped = TABLE[id]; g = rng("desk", id); j = lambda a: (g.random() * 2 - 1) * a
    L, R = beside(id, 1), beside(id, -1); x1 = W / 2 - (2.4 if L is None else (3.4 - L) / 2); x0 = -W / 2 + (2.4 if R is None else (3.4 - R) / 2); y0, y1 = -D / 2, D / 2 - 1.7; side = -s if kind == "front" else s; xn = -side * 62
    # the top: 25 mm, its own piece of veneer, a black flap over the sockets at the back
    p = Part(f"WORK_{id}", id=f"{id}_DESK", coll="FURNITURE", stand_in=True); shape = Polygon(rrect(x0, y0, x1, y1, [16 if R is None else 0, 16 if L is None else 0, 0, 0], 3)).difference(Polygon(rrect(xn - 140, y1 - 95, xn + 140, y1 + 60, [13, 13, 0, 0], 3)))
    board(p, "oak_light", prism(shape, TOP - 25, TOP, bevel=2, key=id).tint(OAK).vary(.05, id)); p.add("metal_dark", prism(rrect(xn - 138, y1 - 93, xn + 138, y1 - 12, [11, 11, 0, 0], 3), TOP - 4, TOP - .6, bevel=.8), light="vx"); p.add("gap_dark", tiles([(xn - 139.5, y1 - 94.5, xn + 139.5, y1)], TOP - 7)); p.at(cx, cy, look); out = [p]
    # the screen
    t = Part(f"WORK_{id}_MONITOR"); low = 30 if kind == "front" else 0; mx = -s * (62 if kind == "laptop" else 12) + j(20); my = D / 2 - 196 + j(14) + low * .6; mz = 1080 + j(16) + low; lean, turn = 5.2 + j(2), (s * 4 if kind == "laptop" else 0) + j(4)
    stand = lambda m: m.copy().tilt(-lean).turn(turn).move(mx, my, mz)
    for a, m in monitor(bool(on)): t.add(a, stand(m), light="vx")
    if on: a, m = picture_of(id, kind); t.add(a, stand(m), light="none")
    a, b = math.radians(turn), math.radians(lean); q = 41 * math.cos(b); hx, hy, hz = mx + q * math.sin(a), my + q * math.cos(a), mz - 41 * math.sin(b); xb, yb = side * 172, D / 2 - 62; lay(t, arm(xb, yb, hx, hy, hz))
    px, py = xb - side * 19, yb + 7; t.add("rubber", tube(soft([(hx - side * 12, hy + 16, hz - 18), ((hx * 2 + px) / 3, (hy * 2 + py) / 3 + 12, min(hz, TOP + 178) - 52), (px, py, TOP + 132), (px, py, TOP + 60), (px, py, TOP + 9)], 18), 2.4, seg=6, caps=False), light="vx"); t.at(cx, cy, look); out.append(t)
    # what lies about
    q = Part(f"WORK_{id}_THINGS")
    for things, x, y, d, z in life(kind, s, id):
        y = max(y * D / 600, -D / 2 + 214) if things in (mat("felt_dark"), mat("leather_tan")) else y * D / 600; lay(q, things, x, y, d, TOP + z)
        if things is laptop(): e = -1 if x > xn else 1; c, n = math.cos(math.radians(d)), math.sin(math.radians(d)); u, v = e * 155, 62; lay(q, cord((x + c * u + n * v, y - n * u + c * v), (xn - e * 96, D / 2 - 9), (e * 16, -12)))      # its cable
    if id in PLANTS: _, x, y, a = PLANTS[id]; lay(q, plant(a, id), x, y, g.random() * 360, TOP)
    q.at(cx, cy, look); out.append(q)
    if kind == "lamp":
        x, y = world(cx, cy, look, s * 498 - s * 200, 171); d = world(0, 0, look, 1, 0); out.append(Lamp(f"WORK_{id}_LAMP", "area", (x, y, TOP + 423), 280, 4000, size=(220, 24), along=(*d, 0)))
    if ped: out += pedestal(id, cx, cy, look, D, -1 if L is None or (R is not None and s > 0) else 1)
    return out


def pedestal(id, cx, cy, look, D, side):
    """296 wide, 490 deep, on castors: narrow enough to leave the knees and the arms of the chair their room."""
    w, x = 148, side * 434; y0 = -D / 2 + 55; y1 = y0 + (490 if D > 580 else 440); p = Part(f"WORK_{id}_PEDESTAL", coll="FURNITURE"); z = [(50, 268), (272, 434), (438, 552)]; wheel = cyl(0, 0, 22, -14, 14, bevel=0, seg=9, skip="").tilt(90, "y")
    p.add("metal_dark", box(x - w, y0 + 20, 46, x + w, y1, 556, bevel=2, skip="NB")); p.add("gap_dark", pane(sbox(x - w + 1, 47, x + w - 1, 555), y0 + 22, -1)); p.add("plastic_black", *[wheel.copy().move(x + a * 112, y0 + 50, 22) for a in (-1, 1)], *[cyl(x + a * 112, y1 - 42, 18, 0, 46, bevel=0, seg=8, skip="TB") for a in (-1, 1)], light="vx")
    p.at(cx, cy, look); out = [p]; d = world(0, 0, look, 0, -1)
    for k, (a, b) in enumerate(z):
        q = Part(f"WORK_{id}_DRAWER_{k + 1}", coll="FURNITURE", move=slide(d[0] * 380, d[1] * 380, name="Drawer")); i, o = sbox(x - w + 20, y0 + 19, x + w - 20, y1 - 30), sbox(x - w + 14, y0 + 18.5, x + w - 14, y1 - 24); h = b - 40 if k else b - 90
        q.add("oak_smoked", box(x - w + 1, y0, a, x + w - 1, y0 + 18, b - 12, bevel=1.5, skip="T", grain="x", key=(id, "ped")).vary(.05, id, k), light="vx"); q.add("bronze", box(x - w + 1, y0 + 6, b - 12, x + w - 1, y0 + 18, b, bevel=0, skip="B"), light="vx")
        q.add("metal_dark", prism0(o.difference(i), a + 8, h), tiles([i.bounds], a + 10), light="vx")
        if k == 2: q.add("steel", cyl(0, 0, 7, 0, 2.4, bevel=0, seg=8, skip="B").tilt(90).move(x + w - 30, y0 - .1, b - 32), light="vx"); lay(q, notebook("book_c"), x - 30, y0 + 190, 92, a + 10)
        if k == 0: q.add("book_b", *[box(x - 118 + n * 31, y0 + 40, a + 11, x - 92 + n * 31, y0 + 300, h + 26, bevel=0, skip="B").vary(.3, id, n) for n in range(5)], light="vx")
        q.at(cx, cy, look); out.append(q)
    return out


# ------------------------------------------------------------------ booths
def slab(place, W, H, T, c, front, rear, zb=14, low=None):
    """An upholstered panel standing upright: u = 0..W across, w = through the thickness, upper corners of radius c, soft edge all round.
    front, rear = [(u, dent)] marks of stitched seams, or None for a face nobody sees. low = where the front begins if a seat hides its foot. place(u, w, z) -> plan point."""
    e = min(T / 2 - .5, 17); a = np.radians(np.linspace(0, 90, 5)); cu = c - (c - e) * np.cos(a); cz = H - c + (c - e) * np.sin(a); out = []
    for sign, marks in ((1, front), (-1, rear)):
        if marks is None: continue
        U = np.array([*cu, *[m[0] for m in marks], *(W - cu[::-1])]); Z = np.array([*cz, *[H - e] * len(marks), *cz[::-1]]); dent = np.array([0] * 5 + [m[1] for m in marks] + [0] * 5, float); z0 = low if low and sign > 0 else zb
        G = [[place(u, sign * (T / 2 - d), z0) for u, d in zip(U, dent)]] + [[place(u, sign * (T / 2 - d * f), z - r) for u, z, d in zip(U, Z, dent)] for r, f in ((46, 1), (0, 0))]
        out.append(skin(G, False, 40, turn=True, ref=np.subtract(place(0, sign, 0), place(0, 0, 0)), key=(W, sign)))
    path = [(e, zb), *zip(cu, cz), *zip(W - cu[::-1], cz[::-1]), (W - e, zb)]; nr = [(-1, 0), *zip(-np.cos(a), np.sin(a)), *zip(np.cos(a[::-1]), np.sin(a[::-1])), (1, 0)]
    ang = np.radians([0, 45, 90] if T / 2 - e < 1 else [0, 50, 90]); prof = [(T / 2 - e + e * math.cos(t), e * math.sin(t)) for t in ang]; prof += [(-w, o) for w, o in prof[::-1]][1 if T / 2 - e < 1 else 0:]
    R = [[place(u + n[0] * o, w, z + n[1] * o) for (u, z), n in zip(path, nr)] for w, o in prof]; m = skin(R, False, 50, key=(W, "rim")); out.append(m); return join(out)


def channels(W, c, pitch=62, dent=6.5):
    n = round((W - 2 * c) / pitch); p = (W - 2 * c) / n; out = []
    for k in range(n): u = c + k * p; out += [(u, dent), (u + .24 * p, 0), (u + .76 * p, 0)]
    return out + [(W - c, dent)]


def seams(*at): return [m for u in at for m in ((u - 8, 0), (u, 4), (u + 8, 0))]


def seat(p, x0, x1, yb, yf, key):
    """Seat cushion with a full front edge between two lines of piping: uneven gathers along the seams, a shallow hollow where people sit. Below it the upholstered base and the plinth."""
    W, D = x1 - x0, yf - yb; g = rng("seat", key); t = np.r_[0, np.cumsum(.55 + .9 * g.random(20))]; U = np.r_[0, 8, 26 + t / t[-1] * (W - 52), W - 8, W]; n = len(U); drop = np.r_[13, 5, .8, np.zeros(n - 6), .8, 5, 13]
    pull = np.array([(-1) ** k * (.7 + 1.3 * g.random()) for k in range(n)]); pull[[0, 1, 2, -3, -2, -1]] = 0; off = (g.random() - .5) * 90
    prof = [(0, 425, 0, 1, .4), (80, 431, 0, 1, .2), (200, 435, 0, 1, .05), (D - 210, 436.5, 0, 1, .2), (D - 104, 435, 0, 1, .7), (D - 54, 432, .1, 1, 1.3), (D - 22, 423, .45, .9, 1.4), (D - 6, 408, .85, .5, .9), (D, 388, 1, 0, 1.5), (D + 3, 354, 1, 0, .5), (D + 1, 322, 1, 0, 1.1), (D - 7, 303, .8, -.5, .8), (D - 20, 295, .2, -1, .2)]
    dip = lambda u, v: 6.5 * math.exp(-((u - W / 2 - off) / 215) ** 2 - ((v - D * .46) / 165) ** 2) + 1.9 * math.sin(u / 43 + key * 2 + v / 88) * math.sin(v / 83 + key)
    G = [[(x0 + u, yb + v - a * (d + q * s * 1.5), z - b * (d + dip(u, v) + q * s * 1.5)) for u, d, q in zip(U, drop, pull)] for v, z, a, b, s in prof]; p.add("fabric_teal", skin(G, False, 75, key=key), light="vx")
    p.add("fabric_teal", tube([(x, y + 1, z + 1.2) for x, y, z in G[7]], 3, seg=4, caps=False).tint(.8), tube([(x, y + 1, z - .5) for x, y, z in G[11][::2] + ([G[11][-1]] if n % 2 == 0 else [])], 3, seg=4, caps=False).tint(.8), light="vx")
    p.add("fabric_teal", box(x0, yb, 92, x1, yf - 12, 293, bevel=7, skip="NWEB", key=key).tint(.9), light="vx"); p.add("bronze", wall((x0, yf - 72), (x1, yf - 72), 0, 92), light="vx")


def loose(w, h, t, key):
    """A loose cushion with a sewn edge, standing: corners drawn out, sides pulled in between them, folds that run out of the corners, gathers along the seam, a soft dent in the upper edge.
    Middle at (0, 0, 0), front to +y."""
    g = rng("loose", key); U = np.array([-1, -.975, -.935, -.88, -.81, -.72, -.61, -.49, -.36, -.23, -.1, .03, .16, .28, .4, .52, .63, .73, .82, .89, .94, .977, 1]); V = np.array([-1, -.95, -.87, -.74, -.56, -.33, -.06, .2, .44, .64, .8, .91, .965, 1]); n, m = len(U), len(V)
    pu = [(-1) ** i * (.5 + g.random()) for i in range(n)]; pv = [(-1) ** i * (.5 + g.random()) for i in range(m)]; ph = g.random(8) * 6; chop = (11, 19, 7)[key]; mid = (g.random() - .5) * .3
    def at(i, k, side):
        u, v = U[i], V[k]; q = ((1 - abs(u) ** 3.2) * (1 - abs(v) ** 2.4)) ** .55; sag = chop * max(0, v) ** 3 * math.exp(-((u - mid) / .33) ** 2); x = u * w / 2 * (1 - .034 * (1 - v * v)); z = v * h / 2 * (1 - .085 * (1 - u * u)) - sag
        du, dv = (1 - abs(u)) * w / 2, (1 - abs(v)) * h / 2; rho = math.hypot(du, dv); c = (u > 0) + 2 * (v > 0); fold = 4.6 * math.sin(7.5 * math.atan2(dv, du + .01) + ph[c]) * (rho / 46) * math.exp(1 - rho / 46) * min(1, q * 2.4)
        y = t / 2 * q - .9 * sag * max(0, v) * q + fold + pu[i] * 2.8 * math.exp(-((1 - abs(v)) / .17) ** 2) * min(1, 9 * (1 - abs(v))) * (abs(u) < .85) + pv[k] * 2.3 * math.exp(-((1 - abs(u)) / .11) ** 2) * min(1, 12 * (1 - abs(u))) * (abs(v) < .8) + 3.4 * q * math.sin(u * 5.5 + ph[4] + v * 2.2) * math.sin(v * 3.4 + ph[5]); return x, side * y, z
    front = skin([[at(i, k, 1) for i in range(n)] for k in range(m)], False, 75, ref=(0, 1, 0), key=key); rear = skin([[at(i, k, -1) for i in range(0, n, 2)] for k in (0, 2, 5, 7, 10, 13)], False, 75, ref=(0, -1, 0), key=key); return join([front, rear])


def booths():
    F = pl.JOINTS["BOOTH-FIN-E"]; out = []; T = 35; H = 1500
    for i in range(3):
        x0, y0, x1, y1 = pl.furn_rect(f"BOOTH{i + 1}"); p = Part(f"WORK_BOOTH_{i + 1}", id=f"BOOTH{i + 1}", coll="FURNITURE", stand_in=True); d = y1 - y0; w = x1 - x0 - T; ch = channels(d, 80, 104, 9); xi = x0 + T; yb = y0 + 3 + 45
        p.add("felt_teal", slab(lambda u, v, z: (x0 + T / 2 + v, y0 + u, z), d, H, T, 80, ch, ch if i else seams(d * .5)), light="vx")                                         # the upright at the west side
        p.add("felt_teal", slab(lambda u, v, z: (xi - 1 + u, y0 + 3 + 22.5 + v, z), w + 2, H, 45, 72, channels(w + 2, 72, 104, 9), seams((w + 2) / 3, (w + 2) * 2 / 3), low=398), light="vx")       # the back
        p.add("bronze", box(x0 + 4, y0 + 4, 0, x0 + T - 4, y1 - 4, 16, bevel=0, skip="TB"), box(xi, y0 + 7, 0, x1, y0 + 30, 16, bevel=0, skip="TBEW"), light="vx"); seat(p, xi + 2, x1 - 2, yb + 1, y1 - 24, i); out.append(p)
        c = Part(f"WORK_BOOTH_{i + 1}_CUSHION"); c.add("fabric_teal", loose(690, 340, 118, i).tint(1.12).tilt(8).turn((1.5, -1, 2)[i]).move(xi + 262 + 345 + (6, -8, 3)[i], yb + 80, 434 + 166), light="vx"); out.append(c)
        # ledge of oak with a socket, on a bronze bracket, and the reading light above it
        l = Part(f"WORK_BOOTH_{i + 1}_LEDGE", coll="FURNITURE"); l.add("oak_light", prism(rrect(xi + 1, yb + 8, xi + 221, yb + 448, [0, 0, 46, 0], 5), 638, 660, bevel=2, skip="", grain="y", key=("ledge", i)).tint(OAK), light="vx")
        l.add("bronze", box(xi + 1, yb + 60, 560, xi + 9, yb + 396, 637, bevel=1, skip="WT"), box(xi + 9, yb + 210, 628, xi + 170, yb + 246, 637, bevel=1, skip="WT"), prism(rrect(xi + 32, yb + 34, xi + 88, yb + 90, 8, 3), 660.4, 661.6, bevel=.5), light="vx"); l.add("gap_dark", disc(xi + 60, yb + 62, 19, 662, 16)); out.append(l)
        h = Part(f"WORK_BOOTH_{i + 1}_LIGHT"); hx, hy, hz = xi + 128, yb + 92, 1262; tip = lambda m: m.tilt(-24).turn(14).move(hx, hy, hz)
        h.add("bronze", cyl(0, 0, 26, 0, 7, bevel=1, seg=16).tilt(-90).move(hx, yb - 1, hz + 46), tube(bend([(hx, yb + 5, hz + 46), (hx, hy, hz + 46), (hx, hy, hz + 34)], 20, 4), 5, seg=8), tip(cyl(0, 0, 19, -34, 36, bevel=2.5, seg=18, skip="B")), light="vx"); h.add("glow_30", tip(disc(0, 0, 17.5, -32, 16, up=False)), light="none"); out.append(h)
        out.append(Lamp(f"WORK_BOOTH_{i + 1}_LAMP", "spot", (hx + 3, hy + 18, hz - 38), 120, 3000, aim=(.1, .4, -.9), cone=84, blend=.8, radius=16))
    q = Part("WORK_BOOTH_FIN_E", coll="FURNITURE"); W = F[2] - F[0] - 2; d = F[3] - F[1]; q.add("felt_teal", slab(lambda u, v, z: (F[0] + W / 2 - v, F[1] + u, z), d, H, W, 80, channels(d, 80), None), light="vx"); q.add("bronze", box(F[0] + 4, F[1] + 4, 0, F[2] - 4, F[3] - 4, 16, bevel=0, skip="TBE"), light="vx"); out.append(q)
    x, y = pl.furn_rect("BOOTH2")[0] + T, pl.furn_rect("BOOTH2")[1] + 48; q = Part("WORK_BOOTH_THINGS"); lay(q, mug(), x + 146, y + 330, 205, 660.2); x = pl.furn_rect("BOOTH3")[0] + T; lay(q, book(140, 205, 17, "book_b", "booth"), x + 122, y + 290, 9, 660.2); out.append(q)
    return out


# ------------------------------------------------------------------ low cupboards
def cabinet(id, facing, doors, top="", span=None, cut=None):
    """Smoked oak on a bronze plinth. doors: letters from the left for the person in front of it, the side where each door has its hinge (L or R).
    span = part of the front (own x) that opens, the rest is a closed end. cut = rectangle on the drawing that is left out of the top (a column)."""
    r = pl.furn_rect(id); H = 1500 if id == "STOR-BOOTH" else 1200; cx, cy = (r[0] + r[2]) / 2, (r[1] + r[3]) / 2; w, d = (r[2] - r[0]) / 2, (r[3] - r[1]) / 2; zt = H - 24; f = d - 21; lo, hi = span or (-w, w)
    tag = "WORK_" + id.replace("-", "_"); wall_ = "".join(c for c in "NEW" if against(r, compass(c, facing))); p = Part(tag, id=id, coll="FURNITURE", stand_in=True)
    if cut: q = [local(cx, cy, facing, *cut[k:k + 2]) for k in (0, 2)]; q = sbox(min(q[0][0], q[1][0]) - 3, min(q[0][1], q[1][1]) - 3, max(q[0][0], q[1][0]) + 3, max(q[0][1], q[1][1]) + 3); p.add("oak_smoked", bare(prism(sbox(-w, -d, w, d).difference(q), zt, H, bevel=2, skip="", key=(id, "top")), w, d, wall_))
    else: p.add("oak_smoked", box(-w, -d, zt, w, d, H, bevel=2, skip=wall_, grain="x", key=(id, "top")))
    p.add("oak_smoked", box(-w, -d, 80, w, f, zt, bevel=1.5, skip="STB" + wall_, grain="z", key=(id, "body")).vary(.04, id)); p.add("bronze", box(-w + 14, -d + 4, 0, w - 14, d - 34, 82, bevel=0, skip="TB"), light="vx")
    i0, i1, zb, zi, yb = lo + 18, hi - 18, 98, zt - 18, -d + 10; inner = [wall((i0, f), (i0, yb), zb, zi, grain="y"), wall((i1, yb), (i1, f), zb, zi, grain="y"), wall((i0, yb), (i1, yb), zb, zi, grain="y"), flat([i0, yb, i1, f], zb), flat([i0, yb, i1, f], zi, up=False)]
    p.add("oak_smoked", *inner, pane(sbox(lo + 1, 81, hi - 1, zt).difference(sbox(i0, zb, i1, zi)), f, 1)); n = len(doors); bays = max(1, n // 2); g = rng("cabinet", id); wb = (hi - lo) / bays
    step = (zi - zb) / (4 if H > 1300 else 3); levels = [zb + k * step for k in range(4 if H > 1300 else 3)]
    for z in levels[1:]: p.add("oak_smoked", box(i0, yb, z - 18, i1, f - 14, z, bevel=0, skip="NEWB", grain="x"), light="vx")
    for k, z in enumerate(levels): files(p, i0 + 14, i1 - 14, yb, z, step - 26, g, k)
    gap = 22; out = [p]; a0, a1 = lo + 1.5, hi - 1.5; m = (a0 + a1) / 2                                     # one door or a pair of doors, with a recessed grip of bronze on the free edge
    spans = [(a0, a1 - gap, "L")] if doors == "L" else [(a0 + gap, a1, "R")] if doors == "R" else [(a0, m - gap / 2, "L"), (m + gap / 2, a1, "R")]
    for k, (a, b, h) in enumerate(spans):
        hx, hy = world(cx, cy, facing, a if h == "L" else b, d - 1); q = Part(f"{tag}_DOOR_{k + 1}", coll="FURNITURE", move=hinge(hx, hy, compass("E" if h == "L" else "W", facing), facing, open=0.0, angle=100, name="Cupboard"))
        if k == 0: q.add("bronze", box(b, d - 20, 84, b + gap - 3, d - 15, zt - 4, bevel=0, skip="W") if h == "L" else box(a - gap + 3, d - 20, 84, a, d - 15, zt - 4, bevel=0, skip="E"), light="vx")
        q.add("oak_smoked", box(a, d - 20, 84, b, d - 1, zt - 4, bevel=1.5, grain="z", key=(id, "front")).shift_uv(id, k // 2).vary(.04, id, k)); out.append(q.at(cx, cy, facing))
    p.at(cx, cy, facing); q = Part(tag + "_TOP")
    if top == "plant": lay(q, plant("blade", id, 1.34), -w * .42, -14, 30, H)
    if top == "tray": lay(q, served(), lo + (hi - lo) * .5, 16, 4, H)
    return out + ([q.at(cx, cy, facing)] if top else [])


def files(p, a, b, yb, z, room, g, k):
    """One shelf: upright box files, some of them leaning room, and a small pile. Nothing readable."""
    x = a + g.random() * 10; end = b - (0 if k % 2 == 0 else (b - a) * .42); d = min(285, 300)
    while x + 74 < end:
        t = 72 + 8 * int(g.integers(2)); h = min(room - 8, 318); m = ("book_c", "book_b", "felt_dark", "book_a")[int(g.choice(4, p=[.42, .28, .2, .1]))]; y = yb + 24 + g.random() * 12
        p.add(m, box(x, y, z + .5, x + t - 3, y + d, z + h, bevel=0, skip="BN").vary(.12, x, z), light="vx"); p.add("paper", wall((x + 14, y + d + 1), (x + t - 17, y + d + 1), z + h * .55, z + h * .82).tint(.9), light="vx"); x += t + (g.random() < .15) * 26
    if k % 2:                                                                                              # a pile of books lies beside the files
        c = (end + b) / 2 + 14; zz = z + .5
        for n in range(3 + int(g.integers(3))):
            h = 18 + g.random() * 16; lay(p, book(min(168, b - end - 40), 235, h, ("book_b", "book_a", "book_c")[n % 3], (c, z, n)), c, yb + 180, 90 * 0 + g.random() * 6 - 3, zz); zz += h + .4


# ------------------------------------------------------------------ copier
def copier():
    """Plain floor copier that fills its drawn place: four paper drawers, output space inside the body, scanner with document feeder, tilted touch panel over the front edge,
    two catch trays on the left and a floor-standing paper deck on the right, on which two reams lie ready."""
    r = pl.furn_rect("COPIER"); cx, cy = (r[0] + r[2]) / 2, (r[1] + r[3]) / 2; w, d = (r[2] - r[0]) / 2, (r[3] - r[1]) / 2; x0, x1, y0, y1 = -330, 288, -d + 2, d - 64; white, grey, dark = ("plastic_white", "metal_dark", "plastic_black")
    p = Part("WORK_COPIER", id="COPIER", coll="FURNITURE", stand_in=True); out = [p]
    p.add(dark, *[cyl(a, b, 27, 0, 54, bevel=4, seg=14) for a in (x0 + 60, x1 - 60) for b in (y0 + 60, y1 - 70)], light="vx"); p.add(grey, box(x0 + 8, y0 + 8, 50, x1 - 8, y1 - 34, 72, bevel=2, skip="T").tint(1.7), light="vx")
    p.add(white, box(x0, y0, 70, x1, y1 - 24, 704, bevel=7, skip="SBT")); p.add("gap_dark", pane(sbox(x0 + 2, 71, x1 - 2, 704), y1 - 26, 1))
    for k, (a, b) in enumerate(((74, 232), (236, 394), (398, 548), (552, 700))):
        q = Part(f"WORK_COPIER_DRAWER_{k + 1}", coll="FURNITURE", move=slide(dy=360, name="Paper drawer")); grip = Polygon(rrect(-92, b - 52, 72, b - 16, 9, 3)); q.add(white, upright(Polygon(rrect(x0 + 1, a, x1 - 1, b, 7, 3)).difference(grip), (0, y1 - 24), (1, y1 - 24), 0, 24, bevel=3, skip="B"), light="vx")
        q.add(grey, pane(grip.buffer(3), y1 - 16, 1).tint(.8), light="vx"); o, i = sbox(x0 + 24, y0 + 60, x1 - 24, y1 - 25), sbox(x0 + 30, y0 + 66, x1 - 30, y1 - 31); q.add(grey, prism0(o.difference(i), a + 10, b - 62).tint(2), tiles([i.bounds], a + 14).tint(2), light="vx")
        q.add("paper", box(x0 + 60, y0 + 120, a + 15, x1 - 190, y1 - 60, b - 74 - 18 * k, bevel=0, skip="B"), light="vx"); out.append(q.at(cx, cy))
    zc, ze = 746, 898                                                                                       # engine, output space, scanner
    p.add(grey, box(x0, y0, 704, x1, y1, zc, bevel=5, skip="B").tint(1.7), light="vx"); p.add(white, box(128, y0, zc, x1, y1, ze, bevel=5, skip="BT"), box(x0, y0, zc, 128, y0 + 130, ze, bevel=0, skip="BTE"), light="vx")
    slope = raised(box(x0 + 8, y0 + 130, zc + .5, 124, y1 - 20, zc + 10, bevel=2, skip="BN"), y1 - 20, y0 + 130, 46); p.add(grey, slope.tint(1.3), light="vx"); p.add("paper", raised(box(-150, y0 + 190, zc + 12, 62, y0 + 487, zc + 17, bevel=0, skip="B"), y1 - 20, y0 + 130, 46), light="vx")
    p.add(white, box(x0, y0, ze, x1, y1, 952, bevel=7, skip="")); p.add("glass_black", tiles([(x0 + 70, y0 + 90, x1 - 110, y1 - 90)], 953.2).tint(1.6), light="vx"); p.add(grey, prism(rrect(206, y1 - 90, 282, y1 - 20, 6, 2), 952, 956, bevel=1).tint(1.5), light="vx")
    lid = Part("WORK_COPIER_LID", coll="FURNITURE", move=flap((cx, cy + y0 + 16, 957), (1, 0, 0), 62, name="Copier lid")); lid.add(white, box(x0 + 4, y0 + 6, 957, 196, y1 - 10, 1004, bevel=9, skip=""), light="vx"); feed = lambda X, Y: [(X, y, z) for y, z in Y]
    sec = [(y0 + 20, 1004), (y0 + 24, 1070), (y0 + 50, 1092), (y0 + 90, 1099), (y1 - 110, 1099), (y1 - 60, 1090), (y1 - 34, 1066), (y1 - 28, 1004)]; lid.add(white, skin([feed(x0 + 14, [(y, 1004) for y, z in sec]), feed(x0 + 14, sec), feed(x0 + 218, [(y, min(z, 1090)) for y, z in sec]), feed(x0 + 236, [(y, 1004 + (z - 1004) * .55) for y, z in sec])], False, 30, ref=(0, 0, 1)), light="vx")
    lid.add(grey, bar((x0 + 228, -40, 1030), (188, -40, 1072), 330, 9, r=.4).tint(1.7), box(x0 + 30, -214, 1004, 190, 150, 1012, bevel=3, skip="B").tint(1.7), light="vx"); lid.add("paper", bar((x0 + 246, -36, 1040), (150, -36, 1076), 214, 4, r=.2), light="vx"); lid.add("gap_dark", tiles([(x0 + 40, y0 + 60, x1 - 130, y1 - 60)], 955.8, -1)); out.append(lid.at(cx, cy))
    tip = lambda m: m.tilt(-52).move(200, 0, 1000); face = tip(box(-118, 0, -78, 118, 15, 78, bevel=4, skip="")); dy = d - 1 - face.bounds()[4]
    p.add(dark, face.move(0, dy, 0), box(180, y1 - 40, 956, 220, y1 - 8, 1000, bevel=3, skip="B"), light="vx"); p.add("screen_laptop", tip(picture((-106, 15.4), (106, 15.4), -62, 66)).move(0, dy, 0), light="none")
    for z in (640, 790): p.add(grey, bar((x0 + 2, -30, z), (-w + 5, -30, z + 52), 318, 9, r=.4).tint(1.7), box(-w + 1, -180, z + 48, -w + 9, 120, z + 68, bevel=2, skip="").tint(1.7), light="vx")      # catch trays on the left
    p.add("paper", bar((x0 + 2, -24, 801), (-w + 22, -24, 845), 212, 7, r=.2), light="vx")
    a, b = -d + 60, d - 132; p.add(white, box(x1 + 3, a, 64, w - 1, b, 640, bevel=7, skip="WB")); p.add(grey, box(x1 + 3, a + 10, 40, w - 10, b - 10, 64, bevel=2, skip="T").tint(1.7), box(x1 + 40, b - .5, 596, w - 40, b + 1.5, 612, bevel=0, skip="NB").tint(.8), light="vx")      # the paper deck on the right
    p.add(dark, *[cyl(w - 44, y, 20, 0, 40, bevel=0, seg=12, skip="TB") for y in (a + 50, b - 50)], light="vx"); p.add("glow_exit", tiles([(262, y1 - 14, 272, y1 - 11)], 952.7), light="none")
    s = Part("WORK_COPIER_PAPER")
    for k in range(2): a = 1.5 - 5 * k; m = lambda q: q.turn(a).move((x1 + w) / 2 + 2, -40, 640.5 + 52.5 * k); s.add("paper", m(box(-105, -148, 0, 105, 148, 51, bevel=1.5, skip="B")), light="vx"); s.add("book_a", m(box(-106, -60, .1, 106, 60, 52, bevel=.4, skip="B")).tint(1.6), light="vx")
    return out + [s.at(cx, cy), p.at(cx, cy)][:1]


def build():
    out = []
    for n, rows in enumerate(ROWS): out += bench(n + 1, rows)
    for i in IDS: out += desk(i)
    out += booths(); out += cabinet("STOR-BOOTH", "N", "LR") + cabinet("STOR-N", "S", "LR") + cabinet("STOR-MID-N", "S", "L", "plant") + cabinet("STOR-MID-S", "N", "R") + cabinet("STOR-SE", "N", "LR", "tray", span=(0, pl.furn_rect("STOR-SE")[2] / 2 - pl.furn_rect("STOR-SE")[0] / 2), cut=pl.COLUMNS["COL8"])
    out += copier()
    for p in out:                                            # there are no maker's files for this furniture: every piece of it is marked as a stand-in
        if isinstance(p, Part) and p.coll == "FURNITURE": p.stand_in = True
    return out
