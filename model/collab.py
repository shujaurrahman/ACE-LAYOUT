"""The collaboration island in the middle of the floor: L-shaped lounge sofa, spine, work ledge, high counter, planter end, stools, poufs.

PLANTER_SOIL (outline) and PLANTER_SOIL_Z (height) are for plants.py. The soil itself is built here."""
import math
import numpy as np
import kit
import plan as pl
from kit import *

PLN, SPI, LONG, RET, LED, BAK, CNT = (pl.furn_rect("COL-" + k) for k in ("PLANTER", "SPINE", "SOFA-LONG", "SOFA-RETURN", "LEDGE-E", "BACK-S", "COUNTER-S"))


def arch(d, south=None):
    """Outline of the planter, d mm inside the drawn line: round to the north, straight to the south."""
    r = (PLN[2] - PLN[0]) / 2; y = PLN[3] - (d if south is None else south)
    return [(PLN[0] + d, y), *arc(PLN[0] + r, PLN[1] + r, r - d, 180, 360, 28), (PLN[2] - d, y)]


SHELL_T = 26                                                # thickness of the planter shell
PLANTER_TOP = 700
PLANTER_SOIL = arch(SHELL_T)                                # plan points of the soil surface
PLANTER_SOIL_Z = PLANTER_TOP - 60

# heights
PLINTH, BASE_T, SEAT, BACK, CAP = 80, 272, 430, 768, 780    # top of plinth, of the sofa base, of the seat (edge), of the back cushions, of the oak top
LEDGE_Z, COUNTER_Z = 740, 1050
LOW, HIGH = 450, 760                                        # stools: lounge, counter
WEST = LONG[0]; BX = SPI[0]                                 # front of the long side, face of the spine


# ------------------------------------------------------------------ helpers for soft and round things
def ticks(L, near, far, grow=.3):
    """Places from 0 to L: near mm apart at both ends, far mm apart in the middle."""
    x = np.linspace(0, L, 3001); s = np.minimum(far, near + grow * np.minimum(x, L - x)); c = np.r_[0, np.cumsum((1 / s[1:] + 1 / s[:-1]) / 2 * np.diff(x))]
    n = max(2, int(round(c[-1]))); return np.interp(np.linspace(0, c[-1], n + 1), c, x)


def noise(x, y, size, *key):
    """Soft random hills between -1 and 1, about size mm wide."""
    g = rng("noise", *key).random((32, 32)) * 2 - 1; x = np.asarray(x, float) / size; y = np.asarray(y, float) / size; i = np.floor(x).astype(int); j = np.floor(y).astype(int); f = x - i; h = y - j
    f = f * f * (3 - 2 * f); h = h * h * (3 - 2 * h); q = lambda a, b: g[a % 32, b % 32]; return (q(i, j) * (1 - f) + q(i + 1, j) * f) * (1 - h) + (q(i, j + 1) * (1 - f) + q(i + 1, j + 1) * f) * h


def surf(G, UV=None, centre=None, look=None, key=None):
    """Faces through G[row][col] = plan mm with texture places UV in mm. They are turned away from the point centre, or along the direction look."""
    G = np.asarray(G, float)
    if UV is None:
        u = np.r_[0, np.cumsum(np.linalg.norm(np.diff(G, axis=1), axis=2).max(0))]; v = np.r_[0, np.cumsum(np.linalg.norm(np.diff(G, axis=0), axis=2).max(1))]; UV = np.stack(np.meshgrid(u, v), 2)
    f = lambda A: np.stack([A[:-1, :-1], A[:-1, 1:], A[1:, 1:], A[1:, :-1]], 2).reshape(-1, 4, A.shape[2]); P = B(f(G)); U = f(np.asarray(UV, float)) * .001
    d = np.linalg.norm(P[:, 0] - P[:, 1], axis=1) < 1e-7; o = np.tile(np.arange(4), (len(P), 1)); o[d] = [1, 2, 3, 3]; t = lambda A: np.take_along_axis(A, np.broadcast_to(o[:, :, None], (*o.shape, A.shape[2])), 1)
    P, U = t(P), t(U); assert np.isfinite(P).all(), ("a point without a place", key); n, a = kit._flat(P); k = a > 2e-9; P, U, n, a = P[k], U[k], n[k], a[k]; m = Mesh(P, None, U + rng("surf", key).random(2) * 3, U, np.zeros(len(P), int))
    ref = P.mean(1) - B(centre) if centre is not None else np.array(look, float) * [1, -1, 1]
    if (np.sum(n * ref, axis=1) * a).sum() < 0: m.flip()
    return m


def loop_normals(L):
    """Outward directions of a closed line of points in the plane."""
    t = np.roll(L, -1, 0) - np.roll(L, 1, 0); t /= np.maximum(np.linalg.norm(t, axis=1), 1e-9)[:, None]; n = np.stack([t[:, 1], -t[:, 0]], 1)
    x, y = L.T; s = np.sum(x * np.roll(y, -1) - np.roll(x, -1) * y); return n if s > 0 else -n


def corner_round(a, b, A, H, r):
    """Push a net over the rectangle 0..A x 0..H into round corners. r = radii at (0,0) (A,0) (A,H) (0,H)."""
    a = a.copy(); b = b.copy()
    for (ca, cb), q in zip(((0, 0), (1, 0), (1, 1), (0, 1)), r):
        p = A - a if ca else a; s = H - b if cb else b; k = (p < q) & (s < q); da, db = q - p[k], q - s[k]; w = np.maximum(da, db) / np.maximum(np.hypot(da, db), 1e-9); p2, s2 = q - da * w, q - db * w
        a[k] = A - p2 if ca else p2; b[k] = H - s2 if cb else s2
    return a, b


def pad(A, H, T, frame, r=(16,) * 4, puff=15, rw=4.5, near=10, far=38, plane=None, sides="0101", key=None, dents=(), fold=1.0, bulge=3.0, roll=.44, seams=(), rows=4):
    """A box cushion: crowned panel A x H (mm) with folds at the corners, piping, side band of depth T, piping below.
    plane(a, b) -> the panel's place in its plane (default: as it is), frame(p, q, c) -> plan mm with c = height above the back of the cushion.
    sides: for the edges b=0, a=A, b=H, a=0: "2" whole band, "1" only the upper part (narrow gaps), "0" nothing (hidden)."""
    i = 2 * rw; plane = plane or (lambda a, b: (a, b)); ta, tb = ticks(A - 2 * i, near, far) + i, ticks(H - 2 * i, near, far) + i; a, b = np.meshgrid(ta, tb); ra = [max(q - i, 4) for q in r]
    x, y = corner_round(a - i, b - i, A - 2 * i, H - 2 * i, ra); da, db = np.minimum(x, A - 2 * i - x), np.minimum(y, H - 2 * i - y); D = min(A, H) * roll; up = lambda d: (1 - (1 - np.minimum(d / D, 1)) ** 2.3) ** .62; c = puff * up(da) * up(db)
    rim = 1 - np.exp(-np.minimum(da, db) / 7)
    for ca in (0, A - 2 * i):                                                             # folds that run out of every corner
        for cb in (0, H - 2 * i):
            g = rng("fold", key, ca, cb); p, q = np.abs(x - ca), np.abs(y - cb); s = np.hypot(p, q); w = np.arctan2(q, p); c += fold * rim * (1.5 + g.random()) * (s / 34) * np.exp(1 - s / 34) * np.cos(w * (6 + 3 * g.random()) + 6 * g.random()) * np.sin(2 * w) ** .5
    n1, n2 = noise(x, y, 47, key, 1), noise(x, y, 150, key, 2); c += fold * rim * (1.3 * n1 * np.exp(-np.minimum(da, db) / 26) + 2.0 * n2)
    for p, q, s, t in dents: c -= t * np.exp(-((x + i - p) ** 2 + (y + i - q) ** 2) / s ** 2) * rim
    for at, wide, deep in seams: c -= deep * np.exp(-((x + i - at) / wide) ** 2) * rim              # stitched line across the panel at a = at
    c[0], c[-1], c[:, 0], c[:, -1] = -1, -1, -1, -1; p, q = plane(x + i, y + i); G = frame(p, q, T + c); mid = frame(np.mean(p), np.mean(q), T * .3); out = [surf(G, np.stack([p, q], 2), centre=mid, key=key)]
    na, nb = len(ta), len(tb); ring = [(0, k) for k in range(na)] + [(k, na - 1) for k in range(1, nb)] + [(nb - 1, k) for k in range(na - 2, -1, -1)] + [(k, 0) for k in range(nb - 2, 0, -1)]; I, J = np.array(ring).T
    L = np.stack([p[I, J], q[I, J]], 1); N = loop_normals(L); s = np.r_[0, np.cumsum(np.linalg.norm(np.roll(L, -1, 0) - L, axis=1))]; L = np.r_[L, L[:1]]; N = np.r_[N, N[:1]]
    t = np.radians([140, 90, 40, -10, -50]); top = [(0, T - 1)] + [(rw + rw * math.cos(k), T + rw * math.sin(k)) for k in t] + [(1.25 * rw, T - 1.1 * rw)]; e = i - bulge
    side = [(e + bulge * math.sin(math.pi * k) ** .7, T - 1.4 * rw - (T - 3.4 * rw) * k) for k in np.linspace(.04, .96, rows)]; low = [(1.25 * rw, 2.1 * rw)] + [(rw + rw * math.cos(k), rw + rw * math.sin(k)) for k in np.radians([50, 5, -60])]
    full = np.array(top + side + low); wave = noise(s, s * 0, 60, key, 5)[:, None] * .9; cut = np.cumsum([0, na - 1, nb - 1, na - 1, nb - 1])
    spans = []                                                                            # a band that is only piping gets its whole depth beside a visible one: round the corner and a little further into the gap
    for k, how in enumerate(sides):
        a, b = cut[k], cut[k + 1]; f0 = a + int(np.searchsorted(s[a:b + 1] - s[a], r[k] * .79 + 45)) if how == "1" and sides[k - 1] == "2" else a; f1 = b - int(np.searchsorted(s[b] - s[a:b + 1][::-1], r[(k + 1) % 4] * .79 + 45)) if how == "1" and sides[(k + 1) % 4] == "2" else b
        spans += [(k, a, f0, "2"), (k, f0, f1, how), (k, f1, b, "2")]
    for k, first, last, how in spans:
        if how == "0" or last <= first: continue
        R = full if how == "2" else full[:len(top) + 1]; j = np.arange(first, last + 1); E = R[:, 0][:, None] + np.where((R[:, 1] < T - 2 * rw) & (R[:, 1] > 2.2 * rw), 1, 0)[:, None] * wave[j].T; W = L[j][None] + N[j][None] * E[:, :, None]
        G = frame(W[..., 0], W[..., 1], np.broadcast_to(R[:, 1][:, None], E.shape)); h = np.r_[0, np.cumsum(np.hypot(*np.diff(R, axis=0).T))]; out.append(surf(G, np.stack(np.broadcast_arrays(s[j][None], h[:, None]), 2), centre=mid, key=(key, k)))
    return join(out).smooth(58)


def pillow(w, h, t, frame, key=None, n=23, rw=4.4, fold=1.0, slump=0.0, chop=0.0):
    """A loose cushion with a piped seam: two sheets sewn together and filled, folds along the seam, corners that stand out."""
    k = np.linspace(-1, 1, n); k = np.sign(k) * (1 - (1 - np.abs(k)) ** 1.35); u, v = np.meshgrid(k, k); g = rng("pillow", key); out = []
    X = w / 2 * u * (1 - .06 * (1 - v * v) * np.abs(u) ** 1.5); Y = h / 2 * v * (1 - .06 * (1 - u * u) * np.abs(v) ** 1.5); X, Y = corner_round(X + w / 2, Y + h / 2, w, h, (30,) * 4); X = X - w / 2; Y = Y - h / 2 - slump * h * .05 * (1 - u * u) * (1 + v)
    du, dv = (1 - np.abs(u)) * w / 2, (1 - np.abs(v)) * h / 2; body = ((1 - np.abs(u) ** 2.1) * (1 - np.abs(v) ** 2.1)) ** .58 * (1 - .16 * v) * (1 - chop * np.exp(-(u / .2) ** 2) * np.clip(v, 0, 1) ** 1.6)   # fuller at the foot, a soft dent from above
    for sgn in (1, -1):
        z = t / 2 * body * (1 + .12 * noise(X + 900, Y + 900, 130, key, sgn)) + 2.2 * fold * body * noise(X + 300, Y + 700, 46, key, sgn, 7)
        for cu in (-1, 1):                                                                # long soft creases from the corners towards the middle
            for cv in (-1, 1):
                p, q = (1 - cu * u) * w / 2, (1 - cv * v) * h / 2; s = np.hypot(p, q); a = np.arctan2(q, p); z += fold * 4.2 * (s / 75) * np.exp(1 - s / 75) * np.cos(a * (5 + 2 * g.random()) + 6 * g.random()) * np.sin(2 * a) ** .5
        for d, s, L in ((du, Y, h), (dv, X, w)):                                          # folds at a right angle to each seam, stronger towards the corners
            for e in (-1, 1):
                q = d if (e < 0) else d; side = (u if d is du else v) * e > 0; ph = noise(s + 700, s * 0 + e * 90, 60, key, sgn, e, d is du) * 2.2; z += fold * side * 2.6 * np.sin(s / (9.5 + 2 * g.random()) + ph) * (q / 17) * np.exp(1 - q / 17) * (.35 + .9 * np.abs(2 * s / L) ** 2)
        z = z * (1 - np.maximum(np.abs(u), np.abs(v)) ** 24); out.append(surf(frame(X, Y, sgn * z), np.stack([X, Y], 2), look=np.subtract(frame(0., 0., sgn * 10.), frame(0., 0., 0.)), key=(key, sgn)))
    e = np.concatenate([[(X[0, j], Y[0, j]) for j in range(n)], [(X[j, -1], Y[j, -1]) for j in range(1, n)], [(X[-1, j], Y[-1, j]) for j in range(n - 2, -1, -1)], [(X[j, 0], Y[j, 0]) for j in range(n - 2, 0, -1)]])
    return join(out).smooth(75), tube([tuple(frame(a, b, 0.)) for a, b in e], rw, seg=6, closed=True, key=(key, "w"))


def slab(shape, z0, z1, r=4, r0=None, grain="x", uv="local", key=None, under=True, steps=3):
    """A board or stone top with truly round edges: r above, r0 below. Returns (top, rim and underside)."""
    r0 = r if r0 is None else r0; tops, rims = [], []
    for p in polys(shape):
        R = [kit._clean(q) for q in kit._rings(p)]; tops.append(flat(kit.Polygon(kit._inset(R[0], r), [kit._inset(q, r)[::-1] for q in R[1:]]), z1, grain=grain, uv=uv, key=key))
        if under: rims.append(flat(kit.Polygon(kit._inset(R[0], r0), [kit._inset(q, r0)[::-1] for q in R[1:]]), z0, up=False, grain=grain, uv=uv, key=key))
        a = np.linspace(0, math.pi / 2, steps + 1); lev = [(r0 * (1 - math.sin(t)), z0 + r0 * (1 - math.cos(t))) for t in a] + [(r * (1 - math.cos(t)), z1 - r + r * math.sin(t)) for t in a]
        for q in R:
            G = [np.c_[kit._inset(q, d) if d > 1e-6 else q, np.full(len(q), z)] for d, z in lev]; m = grid(G, closed_u=True, smooth=0, key=key); d = np.roll(q, -1, 0) - q; ref = np.tile(np.c_[d[:, 1], d[:, 0], np.zeros(len(q))], (len(lev) - 1, 1))
            if len(ref) == len(m.P) and (np.einsum("ij,ij->i", kit._flat(m.P)[0], ref)).sum() < 0: m.flip()
            rims.append(m)
    n = sum(len(t) for t in tops); m = join(tops + rims).smooth(60); return pick(m, slice(0, n)), pick(m, slice(n, None))


def pick(m, k): return Mesh(m.P[k], m.N[k], m.UV[k], m.LM[k], m.CH[k], m.T[k])


def wood(mesh): return mesh.turn_uv()


# ------------------------------------------------------------------ sofa
def seat_base(line, key, z0=PLINTH, z1=BASE_T, inside=36):
    """The upholstered box under the seat: along line, seen from its right side. Welt at the foot, a stitched line below the cushion."""
    p = np.array(line, float); t = np.gradient(p, axis=0); t /= np.linalg.norm(t, axis=1)[:, None]; n = np.stack([-t[:, 1], t[:, 0]], 1); s = np.r_[0, np.cumsum(np.linalg.norm(np.diff(p, axis=0), axis=1))]
    rows = [(-inside, z1 - 5), (-9, z1 - 1), (-3, z1 - 5), (-1, z1 - 13), (-.8, z1 - 30), (-2.3, z1 - 33), (-.6, z1 - 36), (0, (z0 + z1) / 2 + 18), (-.4, (z0 + z1) / 2 - 30), (-2.5, z0 + 13), (-5, z0 + 10), (-1.6, z0 + 8), (0, z0 + 4), (-3, z0)]
    w = noise(s, s * 0, 90, key) * 1.1 - .9; G = [np.c_[p + n * (d + (w * (d > -3) * (z0 + 14 < z < z1 - 40)))[:, None], np.full(len(p), z)] for d, z in rows]
    h = np.r_[0, np.cumsum([math.hypot(b[0] - a[0], b[1] - a[1]) for a, b in zip(rows, rows[1:])])]; mid = np.r_[(p - n * 200).mean(0), (z0 + z1) / 2]; return surf(G, np.stack(np.broadcast_arrays(s[None], h[:, None]), 2), look=np.r_[n.mean(0), 0], key=key).smooth(50)


def lin(a, b, step=42): a, b = np.array(a, float), np.array(b, float); n = max(1, int(round(np.linalg.norm(b - a) / step))); return [tuple(a + (b - a) * k / n) for k in range(n + 1)]


def chain(*parts):
    """Join lines of points, without the doubled points."""
    out = []
    for p in parts:
        for q in p:
            if not out or math.hypot(q[0] - out[-1][0], q[1] - out[-1][1]) > .5: out.append(tuple(q))
    return out


def lounge(R):
    """Sofa: bases, seat cushions, back cushions."""
    y = [LONG[1], 12395, 13045, 13695, RET[1], LONG[3]]; g = 3.5; r = 50; W = WEST; k = 14790; S = RET[1]; E = BAK[1]                     # joints of the drawn modules, half a gap, the drawn radius
    # bases: one line of points per module, front seen from the right when walking towards the south ... then west
    def front(y0, y1, r0, r1):                                                             # west side, walking south: the right side is west
        a = [(W + 90, y0)] if r0 < 9 else [(W + 110, y0)]; return chain(a, arc(W + r0, y0 + r0, r0, 270, 180, 6), lin((W, y0 + r0), (W, y1 - r1)), arc(W + r1, y1 - r1, r1, 180, 90, 6), [(W + 110, y1)])
    long = Part("COL_SOFA_LONG", id="COL-SOFA-LONG", coll="FURNITURE"); ret = Part("COL_SOFA_RETURN", id="COL-SOFA-RETURN", coll="FURNITURE")
    long.add("fabric_sand", *[seat_base(front(y[j] + g * (j > 0), y[j + 1] - g, 4 if j == 0 else r, r), ("base", j)) for j in range(3)], light="vx")
    long.add("fabric_sand", seat_base(chain([(W + 110, y[3] + g)], arc(W + r, y[3] + g + r, r, 270, 180, 6), lin((W, y[3] + g + r), (W, S))), "base3"), light="vx")
    ret.add("fabric_sand", seat_base(chain(lin((W, S), (k + g + r, S)), arc(k + g + r, S + r, r, 270, 180, 6), [(k + g, S + 110)]), "base4"), light="vx")
    x0 = RET[0]; ret.add("fabric_sand", seat_base(chain([(k - g, S + 110)], arc(k - g - r, S + r, r, 0, -90, 6), lin((k - g - r, S), (x0 + r, S)), arc(x0 + r, S + r, r, 270, 180, 6), lin((x0, S + r), (x0, E))), "base5"), light="vx")
    long.add("fabric_sand", *[wall((W + 30, v - 42), (W + 30, v + 42), PLINTH + 1, BASE_T - 8) for v in y[1:4]], light="vx"); ret.add("fabric_sand", wall((k + 42, S + 30), (k - 42, S + 30), PLINTH + 1, BASE_T - 8), light="vx")          # closes the valley between two modules
    d = 62; long.add("bronze", wall((W + d, y[0]), (W + d, S + d), 6, PLINTH), wall((W + d, S + d), (W, S + d), 6, PLINTH), wall((W + d + 40, E - 2), (W + d + 40, E), 6, PLINTH), light="vx")          # recessed plinth; the short piece closes the drawn footprint
    ret.add("bronze", wall((W, S + d), (x0 + d, S + d), 6, PLINTH), wall((x0 + d, S + d), (x0 + d, E), 6, PLINTH), light="vx")
    under = [(W + 4, y[0]), (W + 4, S + 4), (x0 + 4, S + 4), (x0 + 4, E), (BX, E), (BX, y[0])]; ret.add("gap_dark", flat([(W + 1, S + 4), (x0 + 4, S + 4), (x0 + 4, E - 1), (W + 1, E - 1)], PLINTH + 1, up=False), light="vx"); long.add("gap_dark", flat([W + 4, y[0] + 1, BX - 1, E - 1], PLINTH + 1, up=False), light="vx"); R += [long, ret]

    lid = poly([(W + 35, y[0] + 8), (BX - 3, y[0] + 8), (BX - 3, E - 3), (x0 + 35, E - 3), (x0 + 35, S + 35), (W + 35, S + 35)]); R.append(Part("COL_SOFA_LID").add("fabric_sand", flat(lid, BASE_T - 5.5), light="vx"))

    # seat cushions
    T = SEAT - BASE_T; xb = BX - 4; H = xb - W; onfloor = lambda p, q, c: np.stack(np.broadcast_arrays(p, q, BASE_T + 1 + np.asarray(c, float)), -1); g = 4
    dents = [((330, 250, 170, 5),), ((250, 230, 150, 11), (430, 250, 120, 4)), ((320, 240, 180, 7),)]
    for j in range(3):
        y0, y1 = y[j] + g, y[j + 1] - g; R.append(Part(f"COL_SEAT_{j + 1}").add("fabric_sand", pad(y1 - y0, H, T, onfloor, r=(14, 14, r, 14 if j == 0 else r), plane=lambda a, b, y0=y0: (xb - b, y0 + a), sides="0121", key=("seat", j), dents=dents[j], puff=17), light="vx"))
    y0 = y[3] + g; x1 = k + g; q = r + 1; yb = E - 4; ro = 196; l1 = S - r - y0; l3 = W - r - x1; l2 = 300; A = l1 + l2 + l3                                 # the corner cushion: one L with a stitched mitre
    def bent(a, b):
        t = np.clip((a - l1) / l2, 0, 1); th = t * math.pi / 2; F = np.stack([W - r + r * np.cos(th), S - r + r * np.sin(th)], -1); leg = [E - ro - 4 - (S - r), ro * math.pi / 2, xb - ro - (W - r)]; u = t * sum(leg); c = np.clip((u - leg[0]) / leg[1], 0, 1) * math.pi / 2
        K = np.stack([xb - ro + ro * np.cos(c) - np.maximum(u - leg[0] - leg[1], 0), yb - ro + ro * np.sin(c) - np.maximum(leg[0] - u, 0)], -1); s = np.minimum(a - l1, 0)[..., None] * [0, 1] + np.maximum(a - l1 - l2, 0)[..., None] * [-1, 0]
        w = (b / H)[..., None]; P = K * (1 - w) + F * w + s; return P[..., 0], P[..., 1]
    R.append(Part("COL_SEAT_4").add("fabric_sand", pad(A, H, T, onfloor, r=(14, 14, r, r), plane=bent, sides="0121", key="seat3", dents=((A * .22, 250, 150, 5), (A * .84, 250, 140, 6)), puff=17, seams=((l1 + l2 / 2, 5, 5),), far=34), light="vx"))
    R.append(Part("COL_SEAT_5").add("fabric_sand", pad(k - g - x0, yb - S, T, onfloor, r=(14, 14, r, r), plane=lambda a, b: (k - g - a, yb - b), sides="0221", key="seat4", dents=((230, 240, 150, 9),), puff=17), light="vx"))

    # back cushions: they lean on the spine, 92 mm deep at the foot and 70 at the head
    z0 = SEAT + 7; H2 = BACK - z0; T2 = 74; lean = lambda q: 20 * np.maximum(1 - q / H2, 0) ** 1.2
    def west(y0): return lambda p, q, c: np.stack(np.broadcast_arrays(BX - 3 - np.asarray(c) - lean(np.asarray(q)) * (np.asarray(c) > 0), y0 + np.asarray(p), z0 + np.asarray(q)), -1)
    def north(x1): return lambda p, q, c: np.stack(np.broadcast_arrays(x1 - np.asarray(p), E - 3 - np.asarray(c) - lean(np.asarray(q)) * (np.asarray(c) > 0), z0 + np.asarray(q)), -1)
    m = E - 200; e = 122; ends = [(y[j] + g, y[j + 1] - g) for j in range(3)] + [(y[3] + g, m - e - g)]
    for j, (a, b) in enumerate(ends): R.append(Part(f"COL_BACK_{j + 1}").add("fabric_sand", pad(b - a, H2, T2, west(a), r=(18, 18, 26, 26), sides="1121", key=("back", j), puff=15, dents=(((b - a) * (.42 + .1 * (j % 2)), H2 * .5, 130, 6),), rows=3), light="vx"))
    xc = BX - 200 + 1; ra = 197; f = lambda s: np.clip((s - e) / (ra * math.pi / 2), 0, 1) * math.pi / 2                                                          # the bent cushion in the corner follows the drawn r200
    def corner(p, q, c):
        p, q, c = np.broadcast_arrays(*(np.asarray(v, float) for v in (p, q, c))); c = c + lean(q) * (c > 0); s = p * (2 * e + ra * math.pi / 2) / AC; t = f(s); n = np.stack([np.cos(t), np.sin(t)], -1); mid = np.stack([np.full_like(s, xc), np.full_like(s, m)], -1) + n * (ra - c)[..., None]
        mid[..., 1] -= np.maximum(e - s, 0); mid[..., 0] -= np.maximum(s - e - ra * math.pi / 2, 0); return np.concatenate([mid, (z0 + q)[..., None]], -1)
    AC = 2 * e + ra * math.pi / 2; R.append(Part("COL_BACK_5").add("fabric_sand", pad(AC, H2, T2, corner, r=(18, 18, 26, 26), sides="1121", key="backc", puff=12, rows=3, far=30), light="vx"))
    for j, (a, b) in enumerate([(xc - e - g, k + g), (k - g, x0 + 2)]): R.append(Part(f"COL_BACK_{6 + j}").add("fabric_sand", pad(a - b, H2, T2, north(a), r=(18, 18, 26, 26), sides="1121" if j == 0 else "1221", key=("backs", j), puff=14, dents=(((a - b) * .5, H2 * .52, 110, 5),), rows=3), light="vx"))
    R.append(Part("COL_BACK_FRAME").add("fabric_sand", wall((BX - 1.5, E - 200), (BX - 1.5, y[0]), BASE_T + 20, CAP - 27), light="vx"))


def loose(R):
    """Loose cushions, turned a little and leaning on the back."""
    def on_long(y, z, turn, tilt, roll, off):
        t, l, r = (math.radians(v) for v in (turn, tilt, roll)); base = np.array([BX - 92 - off, y, z]); n = np.array([-math.cos(l) * math.cos(t), math.cos(l) * math.sin(t), math.sin(l)]); e1 = np.array([math.sin(t), math.cos(t), 0.]); e2 = np.cross(n, e1); e2 = e2 if e2[2] > 0 else -e2
        a, b = e1 * math.cos(r) + e2 * math.sin(r), e2 * math.cos(r) - e1 * math.sin(r); return lambda p, q, c: base + np.asarray(p, float)[..., None] * a + np.asarray(q, float)[..., None] * b + np.asarray(c, float)[..., None] * n
    for name, mat, w, h, t, chop, f in (("COL_CUSHION_1", "fabric_teal", 440, 440, 165, .30, on_long(11990, 650, 8, 17, 4, 96)), ("COL_CUSHION_2", "fabric_taupe", 480, 310, 140, .10, on_long(12486, 590, -7, 22, -3, 84)),
                                        ("COL_CUSHION_3", "fabric_teal", 440, 440, 165, .34, on_long(14015, 650, -7, 18, -5, 96))):
        a, b = pillow(w, h, t, f, key=name, chop=chop); R.append(Part(name).add(mat, a, b, light="vx"))


# ------------------------------------------------------------------ joinery: spine, back, ledge, counter, planter
def joinery(R):
    dep = 11; c = 200; E = BAK[1]; X0, X1 = BAK[0], BAK[2]; ys = SPI[3]
    top = lambda part, shape, key, grain, z0=CAP - 25, z1=CAP: [part.add("oak_smoked", m, light=l) for m, l in zip(slab(shape, z0, z1, r=7, grain=grain, key=key), ("auto", "vx"))]
    # spine
    s = Part("COL_SPINE", id="COL-SPINE", coll="FURNITURE"); top(s, [SPI[0], SPI[1] + .5, SPI[2], ys - .5], "spine", "y"); s.add("oak_smoked", fluted([(SPI[2] - dep, ys), (SPI[2] - dep, SPI[1])], PLINTH, CAP - 40, seg=5, key="spine"), light="vx")
    s.add("bronze", wall((SPI[2] - 14, ys), (SPI[2] - 14, SPI[1]), CAP - 40, CAP - 25), wall((SPI[2] - 45, ys), (SPI[2] - 45, SPI[1]), 6, PLINTH), light="vx"); R.append(s)
    b = Part("COL_BACK_S", id="COL-BACK-S", coll="FURNITURE"); top(b, [X0, E + .5, X1, BAK[3]], "back", "x"); b.add("oak_smoked", box(X0 + 4, E + 4, PLINTH, X0 + 60, BAK[3] + 3, CAP - 40, skip="EBT", grain="z", key="be"), box(X1 - 60, E + 4, PLINTH, X1 - 4, BAK[3] + 3, CAP - 40, skip="WBT", grain="z", key="bw"), light="vx")
    b.add("bronze", box(X0 + 14, E + 14, CAP - 40, X1 - 14, BAK[3], CAP - 25, bevel=0, skip="STB"), box(X0 + 45, E + 30, 6, X1 - 45, BAK[3], PLINTH, bevel=0, skip="STBN"), light="vx"); R.append(b)
    head = Part("COL_SPINE_HEAD"); xw, xe = SPI[0] - c, SPI[2] + c; outline = [(SPI[0], ys + .5), (SPI[2], ys + .5), *arc(xe, ys, c, 180, 90, 12)[1:-1], (xe, E - .5), (xw, E - .5), *arc(xw, ys, c, 90, 0, 12)[1:-1]]; top(head, outline, "head", "y")
    head.add("oak_smoked", fluted(chain(lin((X1 - 4, E + dep), (xe, E + dep), 400), arc(xe, ys, c + dep, 90, 180, 14)), PLINTH, CAP - 40, seg=5, key="head"), light="vx"); head.add("bronze", wall((X1 - 45, E + 45), (SPI[2] - 45, E + 45), 6, PLINTH), light="vx"); R.append(head)

    # work ledge
    z1, z0 = LEDGE_Z, LEDGE_Z - 28; x = LED[0]; a0 = 12003; A = arc(16174, a0, 552, 180, 116.9, 16); C = arc(15872, 12686.5, 199.5, -75.7, 0, 9); A = [q for q in A if q[0] > x + 9]
    line = [(x + .5, A[0][1] - 26), (x + 9, A[0][1] - 26), *A, *C, (LED[2], E - .5), (xe, E - .5), *arc(xe, ys, c, 90, 180, 12)[1:-1], (x + .5, ys)]
    trk = [x + 34, 12905, x + 78, 13985]; l = Part("COL_LEDGE", id="COL-LEDGE-E", coll="FURNITURE"); shape = poly(line).difference(poly(trk)); board, rim = slab(shape, z0, z1, r=4, grain="y", key="ledge"); l.add("oak_light", board); l.add("oak_light", rim, light="vx")
    l.add("oak_light", box(x + .5, LED[1] + 1, z0, x + 9, A[0][1] - 26.5, z1, bevel=1, skip="WS", grain="y", key="ledge_strip"), light="vx")
    plate = poly([p for p in line]).buffer(-26); plate = plate.intersection(poly([x + 12, 12250, LED[2], E - 12])); l.add("bronze", prism(plate, z0 - 8, z0 - .5, bevel=1, skip="T"), light="vx")
    for yy in (12790, 13720): l.add("bronze", box(LED[2] - 62, yy - 27, 14, LED[2] - 50, yy + 27, z0 - 8, skip="TB"), box(LED[2] - 88, yy - 40, 9, LED[2] - 30, yy + 40, 15, bevel=1.5, skip="B"), box(x + 2, yy - 27, z0 - 42, LED[2] - 63, yy + 27, z0 - 32, skip="W"), light="vx")
    R.append(l); p = Part("COL_LEDGE_POWER"); rbox_ = [trk[0] + 1, trk[1] + 1, trk[2] - 1, trk[3] - 1]; p.add("bronze_brushed", *[rbox(q, z1 - 6, z1 + .8, bevel=.6, skip="B") for q in ([rbox_[0], rbox_[1], rbox_[0] + 3, rbox_[3]], [rbox_[2] - 3, rbox_[1], rbox_[2], rbox_[3]], [rbox_[0] + 3.2, rbox_[1], rbox_[2] - 3.2, rbox_[1] + 3], [rbox_[0] + 3.2, rbox_[3] - 3, rbox_[2] - 3.2, rbox_[3]])], light="vx")
    p.add("glass_black", rbox([rbox_[0] + 3.4, rbox_[1] + 3.2, rbox_[2] - 3.4, rbox_[3] - 3.2], z1 - 6, z1 - .6, bevel=0, skip="NSEWB"), light="vx")
    for yy in (13080, 13320, 13760): p.add("plastic_black", cyl((trk[0] + trk[2]) / 2, yy, 17, z1 - .6, z1 + 2.2, bevel=1, seg=24), light="vx"); p.add("gap_dark", *[flat(circle((trk[0] + trk[2]) / 2 + dx, yy + dy, 2.4, 10), z1 + 2.6) for dx, dy in ((-6, 3), (6, 3), (0, -6))], light="vx")
    R.append(p)

    # counter
    cx0, cy0, cx1, cy1 = CNT; n = Part("COL_COUNTER", id="COL-COUNTER-S", coll="FURNITURE"); t, r = slab(rrect(cx0, cy0, cx1, cy1, [7, 7, 100, 100], 10), COUNTER_Z - 20, COUNTER_Z, r=3, uv="world"); n.add("stone_top", t); n.add("stone_top", r, light="vx")
    n.add("bronze", prism(rrect(cx0 + 20, cy0 + 14, cx1 - 20, cy1 - 20, [3, 3, 82, 82], 8), COUNTER_Z - 29, COUNTER_Z - 20.5, bevel=1, skip="T"), light="vx"); bx0, by0, bx1, by1 = cx0 + 14 + dep, cy0 + 4, cx1 - 14 - dep, cy0 + 176; q = 90; zt = COUNTER_Z - 29
    n.add("oak_smoked", fluted(chain([(bx0, by0), (bx0, by1 - q)], arc(bx0 + q, by1 - q, q, 180, 90, 10), [(bx0 + q, by1), (bx1 - q, by1)], arc(bx1 - q, by1 - q, q, 90, 0, 10), [(bx1, by1 - q), (bx1, by0)]), PLINTH, zt, seg=5, key="counter"), light="vx")
    n.add("oak_smoked", fluted([(bx1 + dep, by0 + 14), (bx0 - dep, by0 + 14)], CAP, zt, seg=5, key="riser"), light="vx"); d = 34
    n.add("bronze", *[wall(a, b, 6, PLINTH) for a, b in zip(*(lambda o: (o[:-1], o[1:]))(chain([(bx0 + d, by0), (bx0 + d, by1 - q)], arc(bx0 + q, by1 - q, q - d, 180, 90, 6), [(bx0 + q, by1 - d), (bx1 - q, by1 - d)], arc(bx1 - q, by1 - q, q - d, 90, 0, 6), [(bx1 - d, by1 - q), (bx1 - d, by0)])))], light="vx")
    yr = by1 + dep + 62; n.add("bronze", tube(bend([(cx0 + 150, by1 + 4, 215), (cx0 + 150, yr, 215), (cx1 - 150, yr, 215), (cx1 - 150, by1 + 4, 215)], 30, 5), 10, seg=8, caps=False), *[tube([(xx, by1 + 4, 215), (xx, yr - 9, 215)], 6, seg=6, caps=False) for xx in (cx0 + 620, cx1 - 620)], light="vx"); R.append(n)

    # planter
    p = Part("COL_PLANTER", id="COL-PLANTER", coll="FURNITURE"); o = arch(dep, 0)[::-1]; p.add("oak_smoked", fluted(o, PLINTH, PLANTER_TOP - 5, seg=5, key="planter"), light="vx"); p.add("oak_smoked", wood(wall((PLN[2] - 2, PLN[3]), (PLN[0] + 2, PLN[3]), 300, PLANTER_TOP - 5, grain="y", uv="local", key="pls").flip()) if False else wall((PLN[0] + dep, PLN[3] - .5), (SPI[0], PLN[3] - .5), 300, PLANTER_TOP - 5, grain="x", uv="local", key="pls"), light="vx")
    rim = poly(arch(2, .5)).difference(poly(arch(SHELL_T - 2, SHELL_T - 2))); p.add("bronze_brushed", prism(rim, PLANTER_TOP - 5, PLANTER_TOP, bevel=1.2, skip="B"), light="vx")
    q = arch(SHELL_T); q = np.array(q + q[:1]); p.add("bronze", surf([np.c_[q, np.full(len(q), z)] for z in (PLANTER_SOIL_Z - 12, PLANTER_SOIL_Z + 25, PLANTER_TOP - 4)], centre=[15345, 11500, 670]).flip().smooth(40), light="vx")
    q = arch(45, 0)[::-1]; p.add("bronze", *[wall(a, b, 6, PLINTH) for a, b in zip(q, q[1:])], light="vx"); R.append(p); R.append(soil())


def soil():
    """Planting soil with small mounds."""
    import shapely
    from scipy.spatial import Delaunay
    P = poly(arch(SHELL_T + .5)); x0, y0, x1, y1 = P.bounds; g = rng("soil"); x, y = np.meshgrid(np.arange(x0 + 14, x1, 26), np.arange(y0 + 14, y1, 26)); q = np.c_[x.ravel(), y.ravel()] + (g.random((x.size, 2)) - .5) * 15; q = q[shapely.contains_xy(P.buffer(-9), *q.T)]; e = np.array(P.exterior.segmentize(26).coords)[:-1]
    v = np.r_[e, q]; z = PLANTER_SOIL_Z + np.r_[np.full(len(e), -3), g.normal(0, 3.2, len(q)) + 3 * noise(q[:, 0], q[:, 1], 90, "soil")];     t = Delaunay(v).simplices; t = t[shapely.contains_xy(P, *v[t].mean(1).T)]
    A = np.cross(v[t[:, 1]] - v[t[:, 0]], v[t[:, 2]] - v[t[:, 0]])
    t = t[np.abs(A) > 1e-6]
    w = np.c_[v, z][t][:, [0, 1, 2, 2]]; U = v[t][:, [0, 1, 2, 2]] * .001; P = B(w); o = kit._out(P, np.tile([0, 0, 1.], (len(P), 1)))
    return Part("COL_PLANTER_SOIL").add("soil", Mesh(kit._take(P, o), None, kit._take(U, o)).smooth(35), light="vx")


# ------------------------------------------------------------------ stools and poufs
def stool_high(name, id, x, y, R, mat="fabric_taupe"):
    """Counter stool: round upholstered seat with a piped edge on four slim bronze legs with a foot ring."""
    r = 202; z = HIGH; p = Part(name, id=id, coll="FURNITURE"); w = 4
    prof = [(150, z - 74), (184, z - 74), (194, z - 70), (199, z - 58), (r - .5, z - 40), (r, z - 26), (r - 2, z - 15), (r - 6, z - 12.5), (r - 5, z - 11.5), (r - 3, z - 8), (r - 5, z - 4.5), (r - 9, z - 4), (r - 11, z - 6), (r - 22, z + 1), (r - 45, z + 4.5), (120, z + 5), (70, z + 2.5), (28, z), (0, z - .5)]
    p.add(mat, lathe(x, y, prof, seg=40, smooth=50, key=name), light="vx"); p.add("bronze", cyl(x, y, 152, z - 84, z - 74.5, bevel=1.5, seg=32, skip="T"), light="vx")
    for a in (45, 135, 225, 315): u = np.array([math.cos(math.radians(a)), math.sin(math.radians(a))]); p.add("bronze", tube([(*(np.array([x, y]) + u * q), h) for q, h in ((128, z - 80), (152, 420), (186, 12))], 8, seg=8, key=(name, a)), cyl(*(np.array([x, y]) + u * 186.5), 10, 8, 14, bevel=1, seg=12, skip="B"), light="vx")
    rr = 152 + (186 - 152) * (420 - 262) / 408; p.add("bronze", tube([(x + rr * math.cos(t), y + rr * math.sin(t), 262) for t in np.linspace(0, 2 * math.pi, 36, endpoint=False)], 7, seg=8, closed=True), light="vx"); R.append(p)


def stool_low(name, id, x, y, R, mat="fabric_taupe"):
    """Low stool: turned smoked oak foot, shadow gap, thick round cushion with piping."""
    r = 202; z = LOW; p = Part(name, id=id, coll="FURNITURE")
    prof = [(150, z - 128), (180, z - 128), (194, z - 122), (200, z - 108), (r, z - 80), (r, z - 50), (r - 2, z - 24), (r - 6, z - 18), (r - 7, z - 15), (r - 4, z - 13), (r - 3, z - 9), (r - 5.5, z - 5.5), (r - 10, z - 5.5), (r - 12, z - 8), (r - 24, z + 1), (r - 50, z + 6), (118, z + 6), (66, z + 3), (26, z + 1), (0, z)]
    p.add(mat, lathe(x, y, prof, seg=44, smooth=50, key=name), light="vx"); p.add("bronze", cyl(x, y, 158, z - 143, z - 128.5, bevel=0, seg=36, skip="TB"), light="vx")
    p.add("oak_smoked", turned(x, y, [(150, 8), (166, 8), (169, 11), (169, 30), (164, 90), (158, 170), (162, 250), (172, z - 150), (172, z - 146), (169, z - 143), (150, z - 143)], name), light="vx"); R.append(p)


def turned(x, y, prof, key): return lathe(x, y, prof, seg=44, smooth=40, key=key).turn_uv()


def side_table(name, id, x, y, R):
    """Side table: turned smoked oak cone with a thin round stone top."""
    r = 202; z = LOW - 10; p = Part(name, id=id, coll="FURNITURE"); t, k = slab(circle(x, y, r, 64), z - 18, z, r=4, uv="local", key=name); p.add("stone_top", t); p.add("stone_top", k, light="vx")
    p.add("bronze", cyl(x, y, 118, z - 26, z - 18.5, bevel=0, seg=36, skip="TB"), light="vx"); p.add("oak_smoked", turned(x, y, [(120, 8), (150, 8), (153, 11), (152, 24), (128, 120), (108, 230), (98, 320), (100, z - 40), (108, z - 28), (106, z - 26), (90, z - 26)], name), light="vx"); R.append(p)


def pouf(name, id, mat, R, turn=0):
    x0, y0, x1, y1 = pl.furn_rect(id); p = Part(name, id=id, coll="FURNITURE"); H = 400 - 18; A = x1 - x0; f = lambda a, b, c: np.stack(np.broadcast_arrays(x0 + np.asarray(a), y0 + np.asarray(b), 18 + np.asarray(c, float)), -1)
    p.add(mat, pad(A, y1 - y0, H, f, r=(77,) * 4, puff=10, sides="2222", key=name, dents=((A / 2, A / 2, 120, 10),), rows=6, bulge=6, roll=.3, near=10, far=34), light="vx"); p.add("bronze", prism(rrect(x0 + 34, y0 + 34, x1 - 34, y1 - 34, 50, 6), 6, 20, bevel=0, skip="TB"), light="vx"); R.append(p)


# ------------------------------------------------------------------ lamps and small things
def table_lamp(name, x, y, R):
    """Low table lamp of our own design: disc foot, thin stem, shallow opal drum with a bronze lid."""
    z = CAP; p = Part(name); p.add("bronze", cyl(x, y, 41, z + .6, z + 11, bevel=2.5, seg=36), cyl(x, y, 5, z + 11, z + 176, bevel=0, seg=12, skip="TB"), cyl(x, y, 9, z + 11, z + 17, bevel=2, seg=16, skip="B"), light="vx")
    n = 12; drum = lathe(x, y, [(74, z + 168 + 68 * i / n) for i in range(n + 1)], seg=36, smooth=60); drum.T = drum.T * np.repeat([.42 + .58 * math.exp(-((i + .5) / n - .42) ** 2 / .09) for i in range(n)], len(drum.T) // n)[:, None]          # brightest where the bulb sits
    p.add("opal_30", drum, lathe(x, y, [(0, z + 160), (66, z + 160), (72, z + 163), (74, z + 168)], seg=36, smooth=30).tint(.8), light="none"); p.add("bronze", lathe(x, y, [(74.5, z + 236.5), (78, z + 236.5), (78, z + 240), (76, z + 243), (12, z + 246), (10, z + 252), (6, z + 254), (0, z + 254)], seg=36, smooth=35), light="vx"); R.append(p)
    for k, (a, b) in enumerate(((1, 0), (-1, 0), (0, 1), (0, -1))): R.append(Lamp(f"{name}_L{k}", "area", (x + a * 80, y + b * 80, z + 200), 95, 3000, aim=(a, b, -.25), size=(90, 60), along=(-b, a, 0)))
    R.append(Lamp(f"{name}_D", "area", (x, y, z + 154), 150, 3000, size=(120, 120)))


def small_things(R):
    pass


def build():
    R = []; lounge(R); loose(R); joinery(R)
    c = lambda n: pl.FURN[f"COL-STOOL{n}"]["center"]
    for n in (1, 2, 3): stool_high(f"COL_STOOL_{n}", f"COL-STOOL{n}", *c(n), R)
    side_table("COL_STOOL_4", "COL-STOOL4", *c(4), R)
    for n in (5, 6): stool_low(f"COL_STOOL_{n}", f"COL-STOOL{n}", *c(n), R)
    pouf("COL_POUF_1", "COL-POUF1", "fabric_teal", R); pouf("COL_POUF_2", "COL-POUF2", "fabric_taupe", R)
    x = (SPI[0] + SPI[2]) / 2; table_lamp("COL_LAMP_1", x, 12395, R); table_lamp("COL_LAMP_2", x, 14060, R); small_things(R)
    for k, (a, b, s, al) in enumerate((((WEST + 34, 12700, 72), (-.35, 0, -1), 1880, (0, 1, 0)), ((WEST + 34, 13900, 72), (-.35, 0, -1), 480, (0, 1, 0)), ((14690, RET[1] + 34, 72), (0, -.35, -1), 640, (1, 0, 0)))): R.append(Lamp(f"COL_PLINTH_L{k}", "area", a, s * .16, 3000, aim=b, size=(s, 10), along=al))
    return R
