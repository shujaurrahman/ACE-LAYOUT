"""The board room: table with power track, window benches, TV niche, the teal wall, the pendant and the few things that lie about.
Every drawn place comes from the drawing (pl.FURN, pl.CLAD). The 11 chairs are the maker's files and are not built here.

    table()    top 740, book-matched veneer, slim undercut edge, two ribbed oval drums; track() is the drawn slot
    benches()  two drawn benches between the columns, loose cushions against the windows
    niche()    drawn TV niche: ribbed smoked oak, screen in a shallow reveal, video bar, four doors that open, hidden light at the sides
    felt()     north wall of teal wool felt with clock and room controls
    pendant()  one 3 m line of light over the table
    life()     what people left on the table"""
import math
import numpy as np
from scipy.interpolate import PchipInterpolator
from shapely.geometry import Polygon, box as sbox
from kit import *
from kit import _flat, _inset, _earcut_poly, _rings
import plan as pl

T = pl.furn_rect("CONF-TABLE"); S = pl.furn_rect("CONF-TABLE-SLOT"); TV = pl.furn_rect("CONF-TV")
AX, AY = (T[0] + T[2]) / 2, (T[1] + T[3]) / 2                # axis and middle of the table
TOP = 740                                                    # table top
CH = pl.ceiling("CONFERENCE")                                # 2850
UP = CH + 17                                                 # wall surfaces run on into the shadow gap of the ceiling


# ------------------------------------------------------------------ helpers
def skin(rows, closed=True, smooth=40, turn=False, ref=None, key=None):
    """Surface through rows of points, turned so that it looks away from its own middle (or along ref, plan axes)."""
    m = grid(np.array(rows, float), closed_u=closed, smooth=0, uv_turn=turn, key=key); n, a = _flat(m.P); c = m.P.mean(1)
    r = c - c.mean(0) if ref is None else np.array(ref, float) * [1, -1, 1]
    if ((n * r).sum(1) * a).sum() < 0: m.flip()
    return m.smooth(smooth) if smooth else Mesh(m.P, None, m.UV, m.LM, m.CH, m.T)


def ribs(path, zs, n, depth=11, seg=6, closed=False, tone=.05, key=None):
    """n half-round ribs along a line on the plan, standing to the right of the walking direction, with rows of points at the heights zs.
    Every rib is its own lath: another cut of the wood and a slightly different tone."""
    p = np.array(path, float)
    if closed: p = np.concatenate([p, p[:1]])
    sl = np.linalg.norm(np.diff(p, axis=0), axis=1); s = np.r_[0, np.cumsum(sl)]; w = s[-1] / n
    sh = [(t, depth * math.sin(math.pi * t) ** .75) for t in np.linspace(0, 1, seg + 1)[:-1]]
    at = np.array([(i + t) * w for i in range(n) for t, _ in sh] + ([] if closed else [s[-1]])); off = np.array([d for _ in range(n) for _, d in sh] + ([] if closed else [0.]))
    k = np.clip(np.searchsorted(s, at, "right") - 1, 0, len(sl) - 1); f = ((at - s[k]) / sl[k])[:, None]; d = (p[k + 1] - p[k]) / sl[k][:, None]
    nr = np.stack([-d[:, 1], d[:, 0]], 1); q = p[k] * (1 - f) + p[k + 1] * f + nr * off[:, None]
    ref = None if closed else (*nr.mean(0), 0); m = skin([np.c_[q, np.full(len(q), z)] for z in zs], closed, 50, True, ref, key)
    rib = (np.arange(len(m)) % (n * seg)) // seg; g = rng("ribs", key)                                             # faces come row after row
    m.UV = m.UV + (g.random((n, 2)) * 7)[rib][:, None]; m.T = m.T * (1 + tone * (g.random(n) * 2 - 1))[rib][:, None]; return m


def keep(m, test):
    """Only the faces whose middle (plan mm) passes the test."""
    k = test(m.P.mean(1) * [1000, -1000, 1000]); r = m.copy()
    for a in Mesh.__slots__: setattr(r, a, getattr(r, a)[k])
    return r


def curve(pts, n):
    """n points along a smooth line through the given profile points (radius, height)."""
    p = np.array(pts, float); s = np.r_[0, np.cumsum(np.hypot(*np.diff(p, axis=0).T))]; t = np.linspace(0, s[-1], n)
    return [(float(a), float(b)) for a, b in zip(PchipInterpolator(s, p[:, 0])(t), PchipInterpolator(s, p[:, 1])(t))]


def disc(x, y, r, z, seg=16): return flat(circle(x, y, r, seg), z, uv="local")
def slot(x, y, w, h, r, z, seg=3): return flat(rrect(x - w / 2, y - h / 2, x + w / 2, y + h / 2, r, seg), z, uv="local")
def spin(m, deg, x, y): return m.turn(deg, (x, y))


# ------------------------------------------------------------------ table
def table():
    x0, y0, x1, y1 = T; p = Part("CONF_TABLE", id="CONF-TABLE", coll="FURNITURE")
    n = 8; xs = np.linspace(x0, x1, n + 1); ring = np.array(rrect(*T, 200, 14))                                    # 8 veneer leaves, joined in pairs like an open book
    prof = [(2, TOP), (.6, TOP - .6), (0, TOP - 2), (0, TOP - 12.5), (.5, TOP - 13.7), (1.6, TOP - 14.4), (60, TOP - 43)]     # inset, height: 14 mm edge, then undercut to 43
    lev = [_inset(ring, d) if d else ring for d, _ in prof]; new = [[] for _ in prof]
    for i in range(len(ring)):                                                                                    # the edge gets a point wherever a veneer joint meets it
        j = (i + 1) % len(ring); a, b = lev[0][i], lev[0][j]; t = [0.]
        for v, k in [(x, 0) for x in xs[1:-1]] + [(AY, 1)]:
            if abs(b[k] - a[k]) > 1e-9 and 1e-6 < (v - a[k]) / (b[k] - a[k]) < 1 - 1e-6: t.append((v - a[k]) / (b[k] - a[k]))
        for l, o in zip(lev, new): o += [l[i] * (1 - f) + l[j] * f for f in sorted(t)]
    lev = [np.array(o) for o in new]; p.add("oak_table", skin([np.c_[l, np.full(len(l), z)] for l, (_, z) in zip(lev, prof)], key="edge"), light="vx")
    cut = ((.10, .885), (.55, .560), (1.45, .890), (1.90, .556))                                                   # where each pair is cut out of the veneer: inside one board, the figure beside the seam
    face = Polygon(lev[0]).difference(sbox(S[0] - 1, S[1] - 1, S[2] + 1, S[3] + 1)); out = []
    for i in range(n):
        for j in (0, 1):
            c = face.intersection(sbox(xs[i], [y0, AY][j], xs[i + 1], [AY, y1][j])); u0, v0 = cut[i // 2]
            for q in polys(c):
                v, t = _earcut_poly(_rings(q)); q = v[t]; seam = xs[i // 2 * 2 + 1]
                P = B(np.concatenate([q, np.full((*q.shape[:2], 1), TOP)], 2)); U = np.stack([np.abs(q[..., 1] - AY) / 1500 + u0, np.abs(q[..., 0] - seam) / 1000 + v0], 2); L = (q - (x0, y0)) * .001
                bad = _flat(P[:, [0, 1, 2, 2]])[0][:, 2] < 0; o = np.where(bad[:, None], [[2, 1, 0, 0]], [[0, 1, 2, 2]]); k = lambda A: np.take_along_axis(A, o[:, :, None], 1)
                tone = 1 + .014 * (rng("tone", i, j).random() * 2 - 1) + (.024 if i % 2 else -.024); m = Mesh(k(P), np.tile([0, 0, 1.], (len(P), 4, 1)), k(U), k(L), np.zeros(len(P), int), np.full((len(P), 3), tone)); out.append(m)
    p.add("oak_table", join(out, False), light="lm")
    p.add("felt_dark", flat(Polygon(lev[-1]).buffer(1.6).simplify(1.5), TOP - 43.4, up=False), light="vx")
    for k, cy in enumerate((AY - 975, AY + 975)):                                                                  # two drums stand well inside: 380 mm free at the sides, 500 at the heads
        r = 196; o = rrect(AX - r, cy - 450, AX + r, cy + 450, r, 12)[::-1]
        p.add("oak_smoked", ribs(o, [64, 220, 380, 540, TOP - 62], 84, 9, 5, True, key=("drum", k)), light="vx")
        inner = rrect(AX - r + 20, cy - 430, AX + r - 20, cy + 430, r - 20, 8)
        p.add("bronze", prism(inner, 0, 66, skip="TB"), prism(inner, TOP - 63, TOP - 43, skip="TB"), light="vx")
    return [p]


def track():
    """The drawn slot: a flush power track. Four lids are shut, two modules are open."""
    x0, y0, x1, y1 = S; p = Part("CONF_TABLE_TRACK", id="CONF-TABLE-SLOT", coll="FURNITURE"); f, g = 5, 1.4; a, b = x0 + f, x1 - f; cx = (x0 + x1) / 2
    p.add("bronze", prism(sbox(*S).difference(sbox(a, y0 + f, b, y1 - f)), 714, TOP, bevel=.8, skip="B"))
    p.add("gap_dark", flat([a, y0 + f, b, y1 - f], 717), light="vx"); shade = Part("CONF_TABLE_TRACK_GAP", coll="DETAIL").add("gap_dark", flat(sbox(*S).buffer(9, join_style=2).difference(sbox(*S)), TOP - 1.7), light="vx"); L = (y1 - y0 - 2 * f - 7 * g) / 6
    for i in range(6):
        u = y0 + f + g + i * (L + g); v = u + L
        if i not in (1, 4):
            p.add("metal_dark", box(a + g, u, 730, b - g, v, TOP - .3, bevel=.8, skip="B", grain="y").vary(.05, "lid", i).tint(.75))
            for x, s in ((a + g, 1), (b - g, -1)): p.add("gap_dark", slot(x + s * 5.2, (u + v) / 2, 8, 46, 3, TOP + .1))            # brush slot where a cable can come out
            continue
        z = 727.5; p.add("metal_dark", box(a + g, u, 718, b - g, v, z, bevel=.8, skip="B", grain="y").tint(.75))
        for k in (0, 1):                                                                                          # sockets: three round pins
            y = u + 36 + k * 56; p.add("plastic_black", cyl(cx, y, 23, z, z + 1.6, bevel=.6, seg=28)); e = z + 2.0
            p.add("gap_dark", disc(cx - 10.5, y, 3.9, e, 12), disc(cx + 8, y - 9.6, 2.9, e, 10), disc(cx + 8, y + 9.6, 2.9, e, 10))
        for k, y in enumerate((u + 140, u + 163)): p.add("steel", slot(cx - 14, y, 4.4, 10.6, 2.2, z + .5), slot(cx + 14, y, 4.4, 10.6, 2.2, z + .5)); p.add("gap_dark", slot(cx - 14, y, 2.8, 8.8, 1.4, z + .9), slot(cx + 14, y, 2.8, 8.8, 1.4, z + .9))
        p.add("steel", slot(cx, u + 196, 6.6, 16.6, 1.2, z + .5)); p.add("gap_dark", slot(cx, u + 196, 4.6, 14.4, .9, z + .9))      # HDMI
        p.add("plastic_black", box(cx - 9, u + 219, z, cx + 9, u + 236, z + 1.4, bevel=.5, skip="B")); p.add("gap_dark", slot(cx, u + 227.5, 12, 12.6, 1, z + 1.8))                       # network
        p.add("glow_40", disc(cx + 26, u + 259, 1.3, z + .5, 8), light="none")
    q = Part("CONF_TABLE_CABLES", coll="DETAIL"); y = S[3] - 330                                                   # cable sleeve from the floor box up to the track
    q.add("rubber", tube(bend([(cx - 6, y + 190, 6), (cx - 4, y + 60, 26), (cx, y + 10, 220), (cx, y, 700)], 90, 6), 15, seg=10))
    q.add("bronze_brushed", prism(rrect(cx - 66, y + 130, cx + 66, y + 262, 5, 3), 0, 3, bevel=1)); q.add("gap_dark", slot(cx - 4, y + 196, 44, 30, 6, 3.4))
    return [p, q, shade]


# ------------------------------------------------------------------ soft things
def folds(u, v, key, amount=1.5):
    """Calm uneven surface of a cover that has been sat on: long shallow waves, u and v in mm."""
    g = rng("folds", key); h = 0.
    for i in range(7): a = g.random() * math.pi; l = 105 + 45 * i + 40 * g.random(); h = h + np.sin((u * math.cos(a) + v * math.sin(a)) * 2 * math.pi / l + g.random() * 6.3) * (.5 + .16 * i)
    return h / 3.1 * amount


def pillow(w, h, t, key):
    """A loose filled cushion that stands on its lower edge at (0, 0, 0) and looks south: full in the middle, drawn-in edges, ears at the corners, piping."""
    g = rng("cushion", key); sag = 13 + 11 * g.random(); lean = (g.random() - .5) * 22
    def place(U, V, s):
        c = 1 - .035 * np.abs(U * V) ** 7; X = w / 2 * U * (1 - .05 * (1 - V ** 2) * U ** 2) * c; Z = h / 2 * V * (1 - .055 * (1 - U ** 2) * V ** 2) * c; f = np.maximum(1 - np.abs(U) ** 2.5, 0) ** .56 * np.maximum(1 - np.abs(V) ** 2.5, 0) ** .56
        fold = folds(U * w / 2, V * h / 2, (key, s), 3.8) * f ** .5; e = np.minimum(1 - np.abs(U), 1 - np.abs(V)); r = np.exp(-e / .16) * (1 - np.exp(-e / .03))      # small pulls along the piping
        fold = fold + 3.8 * r * np.sin(np.where(1 - np.abs(U) < 1 - np.abs(V), V * h, U * w) * 2 * math.pi / 76 + s)
        top = sag * np.exp(-((U * w / 2 - lean * 4) / (w * .22)) ** 2) * np.clip((V + .2) / 1.2, 0, 1) ** 2
        return np.stack([X, s * (1.2 + t / 2 * f * (1 - .13 * V) + fold), Z + h / 2 - top], -1)
    tick = lambda n: np.sign(np.linspace(-1, 1, n)) * (1 - (1 - np.abs(np.linspace(-1, 1, n))) ** 1.35)                     # closer together near the seams
    out = []
    for s, nu, nv in ((1, 21, 15), (-1, 11, 8)): U, V = np.meshgrid(tick(nu), tick(nv)); out.append(skin(place(U, V, s), False, 80, ref=(0, s, 0), key=(key, s)))
    e = np.linspace(-1, 1, 15); edge = [(a, -1) for a in e] + [(1, a) for a in e[1:]] + [(a, 1) for a in e[::-1][1:]] + [(-1, a) for a in e[::-1][1:-1]]
    U, V = np.array(edge).T; out.append(tube(place(U, V, 1), 3.6, seg=6, closed=True, key=key)); return join(out)


def bench(id, name, cushions):
    """Window bench, looks west: smoked oak on a recessed bronze plinth, a shadow line, one long seat sewn into four modules."""
    x0, y0, x1, y1 = pl.furn_rect(id); y0 += 3; y1 -= 3; n = 4; b = np.linspace(y0, y1, n + 1); p = Part(name, id=id, coll="FURNITURE"); f = x0 + 16
    p.add("bronze", wall((x0 + 62, y0), (x0 + 62, y1), 0, 76), wall((f + 14, y0), (f + 14, y1), 290, 312))
    for i in range(n): p.add("oak_smoked", box(f, b[i] + (2 if i else 0), 74, f + 20, b[i + 1] - (2 if i < n - 1 else 0), 294, bevel=1.5, skip="EB", grain="y", key=(id, i // 2)).vary(.03, id, i))
    for y in b[1:-1]: p.add("gap_dark", wall((f + 12, y - 2), (f + 12, y + 2), 74, 294))
    # seat: rows run from the lower front edge over the front to the back, columns run along the bench
    zb, zt, r = 305, 425, 18; depth = x1 - x0 - 9
    prof = [(12, zb, -.2, -1), (3, zb + 3, -.75, -.65), (0, zb + 11, -1, 0), (0, zb + 34, -1, 0), (0, zb + 58, -1, 0), (0, zb + 82, -1, 0)] + [(r - r * math.cos(a), zt - r + r * math.sin(a), -math.cos(a), math.sin(a)) for a in np.radians([0, 30, 60, 90])]
    prof += [(x, zt, 0, 1) for x in (30, *np.linspace(52, depth, 14))]; prof = np.array(prof); run = np.r_[0, np.cumsum(np.hypot(*np.diff(prof[:, :2], axis=0).T))]
    ys = []
    for i in range(n): w = b[i + 1] - b[i]; e = [0, 2, 5.5, 9.5, 18, 32]; ys += [b[i] + q for q in (*e, *np.linspace(32, w - 32, 19)[1:-1], *[w - v for v in e[:0:-1]])]
    ys = np.array(ys + [b[-1]]); i = np.clip(np.searchsorted(b, ys, "right") - 1, 0, n - 1); w = b[i + 1] - b[i]; s = np.minimum(ys - b[i], b[i + 1] - ys); t = (ys - b[i]) / w
    crown = 1 - (2 * t - 1) ** 4; dip = 14 * np.exp(-s / 4.2) + 2.4 * np.exp(-((s - 9.5) / 3.4) ** 2); rows = []
    for (x, z, nx, nz), l in zip(prof, run):
        k = min(1, l / 60) * min(1, max(0, (run[-1] - l) / 60)); on = 1 if nz > .9 else .5
        d = crown * (4.5 + 6.5 * k * (nz > .5)) - dip + folds(ys, l, (id, "seat"), 2.3) * np.clip(s / 40, 0, 1) * on * (.35 + .65 * k)
        d = d + 2.6 * np.exp(-s / 55) * np.clip(s / 12, 0, 1) * np.sin(l * 2 * math.pi / 92 + i * 2.1 + np.sign(t - .5)) * k                              # little pulls beside each seam
        rows.append(np.c_[x0 + 5 + x + nx * d, ys, z + nz * d])
    m = skin(rows, False, 70, ref=(-.5, 0, 1), key=id); mod = i[:-1][np.arange(len(m)) % (len(ys) - 1)]; m.UV = m.UV + (rng("sew", id).random((n, 2)) * 3)[mod][:, None]; p.add("fabric_taupe", m, light="vx")
    e = np.array(rows[7]); q = (np.array(rows[8]) + e) / 2; q[:, 0] -= 1.2; q[:, 2] += 1.2; pick = [k for k in range(len(ys)) if s[k] < 33 or k % 3 == 0]; p.add("fabric_taupe", tube(q[pick], 3.4, seg=6, key=id), light="vx")       # piping
    out = [p]
    for k, (at, mat, w, h, deg, back) in enumerate(cushions):
        c = Part(f"{name}_CUSHION_{k + 1}", coll="FURNITURE"); lean = 12 + 3 * rng(name, k).random(); c.add(mat, pillow(w, h, 128 if w > 480 else 116, (id, k)), light="vx")
        c.each(lambda m: m.tilt(lean).turn("W").turn(deg).move(x1 - 92 - back, y0 + at, 413)); out.append(c)
    return out


def benches():
    sock = Part("CONF_BENCH_SOCKETS")                                                                             # flush sockets in the oak front, one in each bench
    for id, k in (("CONF-SOFA-N", 2), ("CONF-SOFA-S", 1)):
        x0, y0, _, y1 = pl.furn_rect(id); y = y0 + (y1 - y0) * (k + .5) / 4 + 90; x = x0 + 16
        sock.add("bronze", box(x - 3, y - 74, 146, x, y + 74, 222, bevel=1, skip="E"))
        for d in (-34, 34):
            sock.add("plastic_black", upright(circle(0, 0, 25, 24), (x, y + d), (x, y + d + 1), 184, 1.4, bevel=.5, back=3)); e = x - 4.8
            sock.add("gap_dark", *[skin([[(e, y + d + a + c * math.cos(t), 184 + h + c * math.sin(t)) for t in np.linspace(0, 6.283, 9)[:-1]], [(e, y + d + a, 184 + h)] * 8], smooth=0, ref=(-1, 0, 0)) for a, h, c in ((0, 10, 3.6), (-9.5, -8, 2.8), (9.5, -8, 2.8))])
    N = bench("CONF-SOFA-N", "CONF_BENCH_N", [(352, "fabric_taupe", 560, 344, 1.5, 0), (1168, "fabric_taupe", 560, 344, -2.5, 0), (1530, "fabric_teal", 430, 322, 9, 74), (2560, "fabric_taupe", 560, 344, 2, 0)])
    Z = bench("CONF-SOFA-S", "CONF_BENCH_S", [(330, "fabric_taupe", 560, 344, -1.5, 0), (1300, "fabric_teal", 430, 322, -5, 4), (1790, "fabric_taupe", 560, 344, 2.5, 0), (2408, "fabric_taupe", 560, 344, -2, 0)])
    return [*N, *Z, sock]


# ------------------------------------------------------------------ TV niche
def niche():
    x0, y0, x1, y1 = TV; cx = (x0 + x1) / 2; p = Part("CONF_TV_NICHE", id="CONF-TV", coll="FURNITURE"); out = [p]
    lip, led, base, soff = 70, 610, 72, CH - 50                                                                   # width of the frame, height of the ledge, plinth, underside of the head
    yb = y0 + 176; yf = yb - 11; a, b = x0 + 14, x1 - 14                                                           # back and front of the ribs, inner faces of the cheeks
    n = 97; w = (b - a) / n; side = 7; fa, fb = a + side * w, b - side * w; ftop = 2102                             # the smooth field takes the place of 83 ribs
    # frame: two uprights and a head, plinth
    for u, v in ((x0, x0 + lip), (x1 - lip, x1)): p.add("oak_smoked", box(u, y0, base, v, y0 + 22, UP, skip="TB", grain="z", key=("stile", u)).vary(.02, u))
    p.add("oak_smoked", box(x0 + lip, y0, soff, x1 - lip, yb, UP, skip="TSEW", grain="x", key="head"))
    p.add("bronze", wall((x1, y0 + 46), (x0, y0 + 46), 0, base + 4))
    # cheeks behind the uprights
    p.add("oak_smoked", wall((a, yb), (a, y0 + 22), led, soff, uv="local", grain="z", key="cw"), wall((b, y0 + 22), (b, yb), led, soff, uv="local", grain="z", key="ce"), light="vx")
    p.add("oak_smoked", flat([a, y0 + 22, x0 + lip, yb], soff, up=False, uv="local"), flat([x1 - lip, y0 + 22, b, yb], soff, up=False, uv="local"), light="vx")
    # ribbed wall with the smooth field
    m = ribs([(b, yb), (a, yb)], [led, 984, 1357, 1730, ftop, 2334, 2567, soff], n, 11, 6, key="niche"); p.add("oak_smoked", keep(m, lambda c: ~((c[:, 0] > fa) & (c[:, 0] < fb) & (c[:, 2] < ftop))), light="vx")
    sx, z0, z1 = 1090, 1400 - 615, 1400 + 615; gap = 15; h = (fb - cx - sx - gap, fb - cx + sx + gap, z0 - gap, z1 + gap)
    p.add("oak_smoked", wall((fb, yf), (fa, yf), led, ftop, holes=[h], uv="local", grain="z", key="field"), light="lm")
    p.add("oak_smoked", wall((fa, yf), (fa, yb), led, ftop, grain="z"), wall((fb, yb), (fb, yf), led, ftop, grain="z"), flat([fa, yf, fb, yb], ftop, grain="x"), light="vx")
    q, r, back = cx - sx - gap, cx + sx + gap, yf + 34                                                             # the reveal is lined in bronze
    p.add("bronze", wall((q, back), (q, yf), z0 - gap, z1 + gap), wall((r, yf), (r, back), z0 - gap, z1 + gap), flat([q, yf, r, back], z0 - gap), flat([q, yf, r, back], z1 + gap, up=False), light="vx")
    p.add("gap_dark", wall((r, back), (q, back), z0 - gap, z1 + gap, holes=[(gap + 20, 2 * sx + gap - 20, z0 + 20, z1 - 20)]), light="vx")
    # ledge and carcass
    p.add("oak_smoked", box(x0 + lip, y0, led - 28, x1 - lip, yb, led, skip="SEW", grain="x", key="ledge"))
    p.add("oak_smoked", flat([a, y0 + 22, x0 + lip, yb], led), flat([x1 - lip, y0 + 22, b, yb], led), light="vx")            # it runs on behind the uprights
    p.add("gap_dark", flat([x0, y0 + 3.5, x1, y0 + 46], .5), light="vx")                                            # the carpet ends at the front, so the recess has its own dark floor
    da, db = x0 + lip, x1 - lip; k = 4; dw = (db - da - (k + 1) * 4) / k; zb, zt = base + 4, led - 32; yi = y1 - 22
    for i in range(k):
        u = da + 4 + i * (dw + 4); v = u + dw; iu, iv = (da if i == 0 else u + 7), (db if i == k - 1 else v - 7); W = lambda *q, **z: wall(*q, uv="local", grain="z", key=("in", i), **z)
        p.add("oak_smoked", W((iv, yi), (iu, yi), base, led - 28), W((iu, yi), (iu, y0 + 24), base, led - 28), W((iv, y0 + 24), (iv, yi), base, led - 28), flat([iu, y0 + 24, iv, yi], base + 1, uv="local"), light="vx")
        p.add("oak_smoked", box(iu, y0 + 60, 322, iv, yi, 340, bevel=1.2, skip="SEW", grain="x"), light="vx")
        if i: p.add("oak_smoked", box(u - 11, y0 + 24, base, u + 7, y0 + 25, led - 28, bevel=0, skip="SEWTB", grain="z"), light="vx")
        side_ = "E" if i % 2 == 0 else "W"; d = Part(f"CONF_TV_DOOR_{i + 1}", coll="FURNITURE", move=hinge(u if side_ == "E" else v, y0, side_, "N", open=0.0, name="CONF_TV_DOOR"))
        d.add("oak_smoked", box(u, y0, zb, v, y0 + 20, zt, bevel=1.5, grain="z", key=("door", i // 2)).vary(.025, "door", i)); out.append(d)
    out += equipment(da, dw, y0, base, yi) + screen(cx, yf, z0, z1, sx, led)
    g = Part("CONF_NICHE_LIGHT", coll="DETAIL")                                                                   # LED profile behind each upright, shines back on the ribs
    for i, x in enumerate((x0 + 34, x1 - 34)):
        g.add("metal_dark", box(x - 9, y0 + 22, led + 2, x + 9, y0 + 30, soff - 2, bevel=0, skip="NTB"), light="vx"); g.add("glow_30", wall((x - 6, y0 + 31), (x + 6, y0 + 31), led + 8, soff - 8), light="none")
        out.append(Lamp(f"CONF_NICHE_LAMP_{i + 1}", "area", (x, y0 + 36, (led + soff) / 2), 900, 3000, aim=(0, 1, 0), size=(soff - led - 20, 12), along=(0, 0, 1)))
    b = Part("CONF_LEDGE_BOOKS", coll="DETAIL"); x, y, z = x1 - lip - 232, y0 + 92, led + .5                        # two books and a bronze weight at one end of the ledge
    for i, (mat, w, d, t, deg) in enumerate((("book_c", 232, 146, 26, 2.5), ("book_b", 205, 134, 19, -4))):
        h = z + (0, 26.6)[i]; b.add(mat, *[spin(box(x - w / 2, y - d / 2, q, x + w / 2, y + d / 2, q + 2.2, bevel=.7), deg, x, y) for q in (h, h + t - 2.2)], spin(box(x - w / 2, y - d / 2 + .3, h + 2.2, x + w / 2, y - d / 2 + 2.6, h + t - 2.2, bevel=0, skip="TBS"), deg, x, y))
        b.add("paper", spin(box(x - w / 2 + 4, y - d / 2 + 2.6, h + 2.2, x + w / 2 - 4, y + d / 2 - 4, h + t - 2.2, bevel=0, skip="TBN"), deg, x, y))
    b.add("bronze_brushed", lathe(x - 38, y + 6, curve([(17, h + t + .3), (24, h + t + 5), (26, h + t + 15), (19, h + t + 27), (0, h + t + 32)], 10), 24, 60), light="vx")
    return out + [g, b]


def screen(cx, yf, z0, z1, sx, led):
    """98 inch screen, 15 mm behind the wood, and a video bar with camera under it."""
    y = yf + 15; e = 9; t = Part("CONF_TV", coll="DETAIL"); X0, X1 = cx - sx, cx + sx
    t.add("plastic_black", box(X0, y, z0, X0 + e, y + 16, z1, bevel=1.2, skip="S"), box(X1 - e, y, z0, X1, y + 16, z1, bevel=1.2, skip="S"), box(X0 + e, y, z0, X1 - e, y + 16, z0 + e + 5, bevel=1.2, skip="SEW"), box(X0 + e, y, z1 - e, X1 - e, y + 16, z1, bevel=1.2, skip="SEW"))
    t.add("screen_wall", picture((X1 - e, y + 1.6), (X0 + e, y + 1.6), z0 + e + 5, z1 - e))
    b = Part("CONF_VIDEO_BAR", coll="DETAIL"); L, za, zb = 590, led + 46, led + 126; f = yf - 84
    o = rrect(cx - L, f, cx + L, yf - .5, [34, 34, 3, 3], 6); b.add("fabric_charcoal", prism(_inset(np.array(o), 1.5), za + 3, zb - 3, bevel=1, skip="TB"), light="vx")
    b.add("plastic_black", prism(o, za, za + 4, bevel=1.4, skip=""), prism(o, zb - 4, zb, bevel=1.4, skip=""), light="vx")
    b.add("glass_black", box(cx - 92, f - 1.2, za + 3, cx + 92, f + 6, zb - 3, bevel=1, skip="STB"))
    zc = (za + zb) / 2; lens = lathe(0, 0, [(21, 0), (21, 3.5), (19.5, 4.5), (17.5, 4.5), (15, 1.2), (0, 1.8)], 24, 30); lens2 = lathe(0, 0, [(9.5, 1.9), (9.5, 2.4), (0, 3.4)], 18, 40)
    for q, mat in ((lens, "plastic_black"), (lens2, "glass_black")): q._rot(np.array([[1, 0, 0], [0, 0, 1], [0, -1, 0.]]), np.zeros(3)); b.add(mat, q.move(cx, f - 1.6, zc), light="vx")
    b.add("steel", *[box(cx + s * 78 - 4, f - 1.7, zc - 4, cx + s * 78 + 4, f - 1.2, zc + 4, bevel=0, skip="STBEW") for s in (-1, 1)])
    return [t, b]


def equipment(da, dw, y0, base, yi):
    """What stands behind the four doors: amplifier, codec, a few cables, folders and paper."""
    p = Part("CONF_TV_INSIDE", coll="DETAIL"); X = lambda i, f: da + 4 + i * (dw + 4) + dw * f; z = base + 1.5; s = 341
    a, b = X(0, .5) - 218, X(0, .5) + 218
    p.add("metal_dark", box(a, y0 + 110, z + 10, b, yi - 70, z + 98, skip="BS")); p.add("rubber", *[cyl(x, y, 14, z, z + 10, bevel=0, seg=12, skip="TB") for x in (a + 40, b - 40) for y in (y0 + 150,)])
    p.add("plastic_black", box(a + 6, y0 + 107, z + 18, b - 6, y0 + 110, z + 90, bevel=1, skip="S")); p.add("steel", *[skin([[(x + r * math.cos(t), v, z + 54 + r * math.sin(t)) for t in np.linspace(0, 6.283, 17)[:-1]] for r, v in ((13, y0 + 107), (13, y0 + 94), (11.5, y0 + 92.5), (0, y0 + 92.5))], smooth=30) for x in (b - 60, b - 104)])
    p.add("glow_40", box(a + 30, y0 + 106, z + 52, a + 33, y0 + 106.6, z + 55, bevel=0, skip="STB"), light="none")
    for i, h in enumerate((44, 44)): p.add("metal_dark", box(a, y0 + 100, s + i * 52 + 4, b, yi - 90, s + i * 52 + 4 + h, skip="BS").vary(.1, i)); p.add("gap_dark", *[box(a + 60 + k * 17, y0 + 99.4, s + i * 52 + 14, a + 72 + k * 17, y0 + 99.8, s + i * 52 + 26, bevel=0, skip="STBEW") for k in range(12)])
    c = X(1, .5); p.add("metal_dark", box(c - 150, y0 + 120, z + 4, c + 150, yi - 120, z + 62, skip="BS")); p.add("glow_40", box(c + 120, y0 + 119, z + 30, c + 123, y0 + 119.6, z + 33, bevel=0, skip="STB"), light="none")
    for k in range(3): p.add("rubber", tube(bend([(c - 60 + k * 50, yi - 60, z + 40), (c - 80 + k * 46, yi - 40, z + 150), (c - 150 + k * 60, yi - 34, z + 235)], 50, 4), 3.5, seg=6))
    p.add("fabric_charcoal", box(c - 170, y0 + 90, s, c + 40, y0 + 380, s + 110, bevel=1.5, skip="B")); p.add("paper", box(c - 100, y0 + 88.8, s + 38, c - 30, y0 + 89.4, s + 72, bevel=0, skip="STB"))
    x = X(2, .14); g = rng("folders")
    for k in range(9):
        t = 24 + g.integers(4) * 7; p.add(("book_b", "book_c", "book_a")[int(g.integers(3))], box(x, y0 + 76 + g.random() * 14, s, x + t, y0 + 330, s + 196 + g.integers(3) * 14, bevel=1.2, skip="BS", grain="z")); x += t + 1.5
    for k, h in enumerate((14, 22, 9)): p.add("paper", spin(box(X(2, .3), y0 + 80, z + [0, 14.5, 37][k], X(2, .3) + 212, y0 + 378, z + [14, 36.5, 46][k], bevel=.6, skip="B"), g.random() * 4 - 2, X(2, .45), y0 + 220))
    x = X(3, .3); p.add("ceramic", *[lathe(x + 96 * (k % 3), y0 + 130 + 100 * (k // 3), [(20, s), (38, s + 14), (41, s + 62), (38.6, s + 62.5), (35, s + 16), (0, s + 10)], 18, key=k) for k in range(6)])
    p.add("ceramic", *[lathe(X(3, .4), y0 + 200, [(58, z + 4 * k), (104, z + 4 * k + 11), (106, z + 4 * k + 13), (60, z + 4 * k + 5), (0, z + 4 * k + 4)], 24, key=k) for k in range(5)])
    return [p]


# ------------------------------------------------------------------ the teal wall
def felt():
    (x0, y), (x1, _) = next(c[1:3] for c in pl.CLAD if c[0] == "conference" and c[1][1] < T[1]); p = Part("CONF_FELT_WALL", coll="SHELL"); n = 4; w = (x1 - x0 - 4 * (n + 1)) / n; z = 66; zt = CH - 10              # the felt ends 10 mm below the ceiling: a dark line, like the shadow gap elsewhere
    for i in range(n): u = x0 + 4 + i * (w + 4); p.add("felt_teal", box(u, y, z, u + w, y + 12, zt, bevel=2.5, skip="N", grain="z", key=("felt", i)).vary(.05, "felt", i))
    p.add("gap_dark", *[wall((x0 + i * (w + 4), y + 1), (x0 + 4 + i * (w + 4), y + 1), z - 2, UP) for i in range(n + 1)], wall((x0, y + 1.5), (x1, y + 1.5), 57, z + 3), wall((x0, y + 1.5), (x1, y + 1.5), zt - 3, UP), light="vx")
    p.add("bronze", box(x0, y, 0, x1, y + 9, 60, bevel=1.5, skip="NBEW"), light="vx")
    c = Part("CONF_CLOCK"); X, Z = x0 + 2 * (w + 4) + 2, 1760; f = y + 12.5; R = np.array([[1, 0, 0], [0, 0, -1], [0, 1, 0.]])                                                             # lathe axis > out of the wall (south)
    stand = lambda m, d=0: m._rot(R, np.zeros(3)).move(X, f + d, Z)
    c.add("bronze", stand(lathe(0, 0, [(150, 0), (152, 2), (152, 26), (150.5, 28), (148.5, 28), (147, 26.5), (147, 21)], 56, 35)), light="vx")
    c.add("felt_dark", stand(flat(circle(0, 0, 147.5, 56), 21, uv="local")), light="vx")
    tick = lambda a, r0, r1, w: [(r0 * math.sin(a) - w * math.cos(a), r0 * math.cos(a) + w * math.sin(a)), (r0 * math.sin(a) + w * math.cos(a), r0 * math.cos(a) - w * math.sin(a)), (r1 * math.sin(a) + w * math.cos(a), r1 * math.cos(a) - w * math.sin(a)), (r1 * math.sin(a) - w * math.cos(a), r1 * math.cos(a) + w * math.sin(a))]
    face = lambda s, d, t: upright(s, (X, f), (X + 1, f), Z, t, bevel=.3, back=d)
    c.add("bronze_brushed", *[face(tick(math.radians(30 * k), 116 if k % 3 else 106, 134, 1.6 if k % 3 else 2.2), 21, 1.6) for k in range(12)], face(tick(math.radians(305), -18, 78, 3.2), 23.2, 1.4), face(tick(math.radians(54), -22, 118, 2.2), 25.2, 1.3), face(circle(0, 0, 7, 20), 21, 7), light="vx")
    q = Part("CONF_ROOM_CONTROL"); u, v = pl.leaf_rect(pl.door_leaves("D6")[0])[2] + 170, y + 12; zc = 1240                                                             # beside the open door leaf
    q.add("bronze", box(u, v, zc - 66, u + 196, v + 11, zc + 66, bevel=2, skip="N")); q.add("glass_black", box(u + 5, v + 11.2, zc - 61, u + 191, v + 12, zc + 61, bevel=.4, skip="N"))
    q.add("bronze", box(u + 238, v, zc - 43, u + 324, v + 8, zc + 43, bevel=2, skip="N"))
    for i in (0, 1): q.add("metal_dark", box(u + 244 + i * 37.4, v + 8, zc - 36, u + 280.6 + i * 37.4, v + 11, zc + 36, bevel=1.2, skip="N")); q.add("glow_40", box(u + 261.6 + i * 37.4, v + 11.1, zc - 27, u + 262.8 + i * 37.4, v + 11.4, zc - 25.8, bevel=0, skip="NEWTB"), light="none")
    return [p, c, q]


# ------------------------------------------------------------------ pendant
def pendant():
    """One 3 m blade of light centred over the table: opal below, soft light to the ceiling, two thin cables, one long canopy. The two cables carry the low voltage, so there is no third one."""
    L, w, h, z = 3000, 38, 86, 1982; ya, yb = AY - L / 2, AY + L / 2; p = Part("CONF_PENDANT", coll="CEILING"); i, k = w / 2, 13
    pr = [(-i, 3), (-i + 1, 1), (-i + 3, 0), (-k, 0), (-k, 3), (k, 3), (k, 0), (i - 3, 0), (i - 1, 1), (i, 3), (i, h - 2), (i - 2, h), (k, h), (k, h - 8), (-k, h - 8), (-k, h), (-i + 2, h), (-i, h - 2), (-i, 3)]
    p.add("bronze", sweep([(AX, ya + 3), (AX, yb - 3)], pr, z=z, caps=False, smooth=30), light="vx")
    p.add("bronze", *[box(AX - i - .6, a, z - .6, AX + i + .6, a + 3, z + h + .6, bevel=.8) for a in (ya, yb - 3)], light="vx")
    p.add("glow_30", flat([AX - k, ya + 3, AX + k, yb - 3], z + 1.8, up=False), flat([AX - k, ya + 3, AX + k, yb - 3], z + h - 6.8), light="none")
    for y in (ya + 520, yb - 520):
        p.add("bronze_brushed", cyl(AX, y, 5, z + h - 7, z + h + 22, bevel=1.5, seg=16), cyl(AX, y, 6, CH - 34, CH - 24, bevel=1.5, seg=16, skip="T"), light="vx"); p.add("steel", tube([(AX, y, z + h + 20), (AX, y, CH - 30)], 1.1, seg=6), light="vx")
    p.add("bronze", box(AX - 24, ya + 430, CH - 24, AX + 24, yb - 430, CH, bevel=2, skip="T", grain="y"), light="vx")
    return [p, Lamp("CONF_PENDANT_DOWN", "area", (AX, AY, z - 5), 3600, 3000, size=(L - 10, 2 * k), along=(0, 1, 0)), Lamp("CONF_PENDANT_UP", "area", (AX, AY, z + h + 5), 3900, 3000, aim=(0, 0, 1), size=(L - 10, 2 * k), along=(0, 1, 0))]


# ------------------------------------------------------------------ life
def carafe(x, y, z):
    """Glazed stoneware."""
    return lathe(x, y, [(0, z + 1)] + curve([(41, z + 1), (48, z + 7), (51, z + 42), (47, z + 96), (31.5, z + 150), (23.6, z + 186), (24, z + 214), (28, z + 230)], 20) + [(28, z + 232), (26.6, z + 232.6), (25, z + 231)], 48, 50, key="carafe")


def cup(x, y, z):
    """Small beaker without a handle, of the same stoneware."""
    return lathe(x, y, [(0, z + .8), (23, z + .8)] + curve([(26, z + 2.6), (32, z + 22), (35.6, z + 50), (36.6, z + 74)], 9) + [(36, z + 75.4), (34.6, z + 75.2), (33.4, z + 73), (32, z + 50), (28, z + 24), (20, z + 8), (0, z + 6)], 44, 50, key=(x, y))


def stem(x, y, z, key, to, n, L):
    """A branch that leans out of a vase: to = where its tip stands from the foot (mm), n leaves of about the length L."""
    g = rng("stem", key); t = np.linspace(0, 1, 12); dx, dy, dz = to; path = np.c_[x + dx * t ** 1.7 - 14 * np.sin(t * 5), y + dy * t ** 1.5 + 9 * np.sin(t * 7), z + dz * (1.12 * t - .12 * t ** 2.4)]; bark = tube(path, 2, seg=5, key=key); leaves = []
    for k in range(n):
        f = .34 + .66 * k / (n - 1); i = min(int(f * 11), 10); p = path[i] + (path[i + 1] - path[i]) * (f * 11 - i); a = k * 2.4 + g.random() * .7; up = .3 + .6 * g.random(); l = L * (1.14 - .5 * f) * (.8 + .4 * g.random()); W = l * .23
        d = np.array([math.cos(a) * math.cos(up), math.sin(a) * math.cos(up), math.sin(up)]); q = np.array([-math.sin(a), math.cos(a), 0.]); m = np.cross(d, q); m *= np.sign(m[2]) or 1; rows = []
        for v, w in ((0, .1), (.22, .74), (.48, 1), (.76, .66), (1, .04)): c = p + d * (8 + l * v) - m * (l * .34 * v ** 2); rows.append([c + q * W * w * e + m * (abs(e) * W * w * .34) for e in (-1, 0, 1)])
        leaves.append(skin(rows, False, 60, ref=(0, 0, 1), key=(key, k)).vary(.2, key, k)); leaves.append(tube([p, p + d * 9], .9, seg=4))
    return bark, leaves


def life():
    z = TOP + .4; out = []; W, E = T[0] + 52, T[2] - 52; seat = lambda k: pl.FURN[f"CONF-CHAIR-{k:02d}"]["center"][1]; dep, wid = 312, 496
    for i, (k, west) in enumerate(((3, True), (5, True), (9, False))):                                                # three leather pads at three seats
        y = seat(k) + (6, -9, 5)[i]; x = W + dep / 2 if west else E - dep / 2; q = Part(f"CONF_DESK_PAD_{i + 1}", coll="DETAIL"); r = np.array(rrect(x - dep / 2, y - wid / 2, x + dep / 2, y + wid / 2, 7, 4))
        q.add("leather_tan", prism(r, z, z + 3.4, bevel=1, grain="y", key=i).tint(.62), flat(Polygon(r).buffer(-7).difference(Polygon(r).buffer(-7.9)), z + 3.75).tint(.3)); q.each(lambda m: m.turn((.9, -1.6, 1.2)[i], (x, y)).vary(.05, "pad", i)); out.append(q)      # saddle leather with a tooled line
    n = Part("CONF_NOTEBOOK"); x, y = W + 172, seat(3) + 10; zp = z + 4; n.add("book_c", prism(rrect(-108, -152, 108, 152, 4, 3), 0, 2.2, bevel=.8))          # open notebook, spine along x: it is read from the west
    for s in (-1, 1):
        u = np.array([0, 2, 6, 14, 30, 60, 100, 128, 145]); hgt = np.array([2.6, 6.2, 8.4, 9.6, 9.8, 9.2, 8.3, 7.7, 7.2]) - (0 if s > 0 else 1.1); G = [[(v, s * a, c + (.9 if v == 0 else 0)) for a, c in zip(u, hgt)] for v in (-104, 0, 104)]
        n.add("paper", skin(G, False, 30, ref=(0, 0, 1), key=s)); n.add("paper", skin([[(v, s * 145, h) for v in (-104, 0, 104)] for h in (2.4, hgt[-1])], False, 0, ref=(0, s, 0)), *[skin([[(v, s * a, c) for a, c in zip(u, hgt)], [(v, s * a, 2.3) for a in u]], False, 0, ref=(np.sign(v), 0, 0)) for v in (-104, 104)], light="vx")
    n.add("fabric_teal", skin([[(v, 1.5 + d + 3 * math.sin(v / 40), 11.4 if v < 98 else 4 - (v - 98) * .1) for d in (-3, 3)] for v in (-104, -50, 0, 50, 97, 109, 126, 140)], False, 40, ref=(0, 0, 1))); n.each(lambda m: m.turn(-7, (0, 0)).move(x, y, zp)); out.append(n)
    pen = Part("CONF_PEN"); body = tube([(-66, 0, 5), (40, 0, 5)], 4.6, seg=12); tip = tube([(40, 0, 5), (62, 0, 5)], 4.2, seg=12)
    pen.add("bronze", body); pen.add("bronze_brushed", skin([[(a, r * math.cos(t), 5 + r * math.sin(t)) for t in np.linspace(0, 6.283, 13)[:-1]] for a, r in ((40, 4.7), (42, 4.8), (60, 2.6), (68, .8), (68, 0))], smooth=40), box(-64, -1.1, 9.4, -26, 1.1, 10.6, bevel=.4)); pen.each(lambda m: m.turn(28, (0, 0)).move(x + 60, y + 88, zp + 9.6)); out.append(pen)
    lap = Part("CONF_LAPTOP"); x, y = E - 122, seat(10) + 12                                                          # closed laptop at a seat without a pad
    lap.add("metal_dark", prism(rrect(-110, -156, 110, 156, 11, 5), 1.4, 8.6, bevel=1.6, skip=""), prism(rrect(-110, -156, 110, 156, 11, 5), 9.4, 15.6, bevel=1.8, skip="")); lap.add("gap_dark", prism(rrect(-107, -153, 107, 153, 9, 3), 8.4, 9.6, skip="TB"), light="vx"); lap.add("rubber", *[cyl(a, b, 6, 0, 1.6, bevel=0, seg=10, skip="TB") for a in (-92, 92) for b in (-136, 136)])
    lap.each(lambda m: m.turn(4.5, (0, 0)).move(x, y, z)); out.append(lap)
    f = Part("CONF_FOLDER"); x, y = W + 150, seat(5) - 16; f.add("book_a", box(-112, -156, 3.9, 112, 156, 5.6, bevel=.6), box(-112, -156, 12.2, 112, 156, 13.8, bevel=.6)); f.add("paper", box(-107, -150, 5.8, 109, 152, 12, bevel=.4, skip="TB")); f.each(lambda m: m.turn(3.5, (0, 0)).move(x, y, z)); out.append(f)
    s = Part("CONF_SPECTACLES"); s.add("plastic_black", *[tube([(1.5 * math.sin(t), o + 25 * math.cos(t), 21 + 19 * math.sin(t)) for t in np.linspace(0, 6.283, 21)[:-1]], 1.5, seg=5, closed=True) for o in (-33, 33)], tube([(0, -9, 26), (-1, 0, 29), (0, 9, 26)], 1.5, seg=5), *[tube(bend([(0, o * 58, 27), (70, o * 60, 23), (116, o * 57, 14), (138, o * 55, 2)], 30, 3), 1.5, seg=5) for o in (-1, 1)])
    s.each(lambda m: m.turn(-24, (0, 0)).move(W + 96, seat(5) + 34, z + 13.9)); out.append(s)
    # tray with carafe and cups
    x, y = AX - 42, S[3] + 708; t = Part("CONF_TRAY"); t.add("oak_smoked", lathe(x, y, [(150, z), (166, z + 3), (171, z + 15), (169.4, z + 16.4), (166.4, z + 15.4), (161, z + 5.6)], 48, 40), flat(circle(x, y, 161, 48), z + 5.6, grain="y"), light="vx"); out.append(t)
    g = Part("CONF_CARAFE"); g.add("ceramic", carafe(x - 52, y - 34, z + 5.8).tint((.66, .60, .52)), light="vx"); g.add("oak_smoked", lathe(x - 52, y - 34, [(0, z + 216), (20.5, z + 216), (21.6, z + 226), (25, z + 238), (25, z + 252), (22, z + 257), (0, z + 257.6)], 20, 35)); out.append(g)
    g = Part("CONF_CUPS"); g.add("ceramic", *[cup(x + u, y + v, z + 5.8).tint((.74, .68, .60)) for u, v in ((44, -78), (82, 6), (26, 66))], cup(W + dep + 74, seat(3) - 152, z + 4.4).tint((.74, .68, .60)), light="vx"); out.append(g)
    c = Part("CONF_COASTER"); c.add("leather_tan", cyl(W + dep + 74, seat(3) - 152, 48, z, z + 3.6, bevel=1, seg=32).tint(.55)); out.append(c)
    # low vase with a branch, a little off the middle
    x, y = AX - 66, AY - 62; v = Part("CONF_VASE"); body = curve([(52, z), (60, z + 4), (80, z + 32), (88, z + 62), (79, z + 93), (52, z + 113), (35, z + 124), (32, z + 133), (34.6, z + 139)], 19)
    body = [(r + (.7 * math.sin(k * 2.3) if 1 < k < 14 else 0), h) for k, (r, h) in enumerate(body)]                 # thrown by hand: faint rings
    v.add("pot", lathe(x, y, body + [(33.2, z + 140.2), (30, z + 138), (28, z + 128), (0, z + 112)], 40, 60, key="vase"), light="vx")
    for key, to, n, L in (("a", (165, -78, 350), 15, 78), ("b", (-88, -60, 235), 9, 70)): b, l = stem(x + 6 * (1 if key == "a" else -1), y, z + 112, ("vase", key), to, n, L); v.add("bark", b); v.add("leaf_b", *l)
    out.append(v)
    return out + touch()


def touch():
    """The room's touch panel on its wedge, beside the south end of the power track, with its cable."""
    p = Part("CONF_TOUCH"); z = TOP + .4; w, h = 112, 66
    p.add("plastic_black", upright([(-62, 0), (58, 0), (58, 44), (54, 45), (-62, 5)], (-w + 8, 0), (-w + 8, -1), z, 2 * w - 16, bevel=1, skip=""))
    p.add("plastic_black", box(-w, -h, 0, w, h, 8, bevel=1.6, skip="").tilt(-19).move(0, 0, z + 25)); p.add("screen_wall", picture((-w + 6, 0), (w - 6, 0), 0, 118).tilt(90).move(0, 59, 8.5).tilt(-19).move(0, 0, z + 25))
    p.each(lambda m: m.turn(-9, (0, 0)).move(AX + 116, S[3] + 196, 0)); y = S[3] + 128
    p.add("rubber", tube(bend([(AX + 108, y + 14, z + 9), (AX + 100, y - 40, z + 2.2), (AX + 128, y - 96, z + 2.2), (S[2] - 14, S[3] - 92, z + 2.4), (S[2] - 13, S[3] - 100, z - 6)], 18, 4), 2, seg=6)); return [p]


def details():
    """Double socket on the column between the benches."""
    x, y0, _, y1 = pl.COLUMNS["COL6"]; p = Part("CONF_COLUMN_SOCKET"); y = (y0 + y1) / 2
    p.add("bronze", box(x - 9, y - 74, 262, x, y + 74, 338, bevel=1.6, skip="E"))
    for d in (-35, 35): p.add("plastic_black", upright(circle(0, 0, 25, 24), (x, y + d), (x, y + d + 1), 300, 1.4, bevel=.5, back=9)); p.add("gap_dark", *[skin([[(x - 10.8, y + d + a + c * math.cos(t), 300 + h + c * math.sin(t)) for t in np.linspace(0, 6.283, 9)[:-1]], [(x - 10.8, y + d + a, 300 + h)] * 8], smooth=0, ref=(-1, 0, 0)) for a, h, c in ((0, 10, 3.6), (-9.5, -8, 2.8), (9.5, -8, 2.8))])
    return [p]


def build():
    return [*table(), *track(), *benches(), *niche(), *felt(), *pendant(), *life(), *details()]
