"""The building itself: walls, columns, round corners, windows, glass partitions, doors D1 to D20, skirting, small
fittings and the PLANVIEW caps. Every place comes from plan.py; heights and finishes are the agreed proposals.

F is a place on a wall line for the one who looks at it: s = mm to his right, d = mm INTO the wall (negative: towards
him), z = up. stand(rect, "S") is the place of somebody who stands south of a drawn rectangle and looks at it.
"""
import math, os, sys
import numpy as np
from shapely.geometry import LineString, Point, Polygon, box as sbox
from shapely.geometry.polygon import orient
from shapely.ops import unary_union
sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import kit, plan as pl
from kit import *

NAME = {(0, -1): "N", (0, 1): "S", (1, 0): "E", (-1, 0): "W"}
OUTW = {v: k for k, v in NAME.items()}
OPP = {"N": "S", "S": "N", "E": "W", "W": "E"}
SKIRT = 60; JOINT = 3                                          # skirting height, dark joint above it
PROF = [(0, 60), (6.3, 60), (7.45, 59.5), (8, 58.3), (8, 0)]   # skirting: 8 thick, top edge rounded
CH = 40                                                        # floor and head channel of the glass partitions
NO_SKIRT = {"FEMALE-TOILET", "MALE-TOILET", "STAIR", "OUT"}
FRAME = (46, 106)                                              # window frame: 60 deep, 8 mm behind the outer face of the 114 mm wall
OPENS = dict(D6=86, D7=86, D11=86, D13=84, D17=84)                     # largest angle where the handle would touch the wall or the cladding at 90 degrees
FIELDS = dict(WIN1=6, WIN2=3, WIN3=4, WIN4=2, WIN5=2, WIN6=2, WIN7=2, WIN8=1, WIN9=1, WIN10=2, WIN11=3)
HANDLES = dict(WIN1=(1, 4), WIN2=(1,), WIN3=(0, 2), WIN4=(1,), WIN5=(0,), WIN6=(0,), WIN7=(1,), WIN8=(0,), WIN9=(), WIN10=(0,), WIN11=(1,))
M3 = np.array([1, -1, 1.])


# ------------------------------------------------------------------ places and small makers
class F:
    def __init__(f, p0, p1):
        f.a, f.b = np.array(p0, float), np.array(p1, float); f.L = float(np.linalg.norm(f.b - f.a)); f.u = (f.b - f.a) / f.L; f.n = np.array([-f.u[1], f.u[0]])
        w = lambda v: NAME[tuple(int(round(i)) for i in v)]; f.c = dict(L=w(-f.u), R=w(f.u), F=w(f.n), K=w(-f.n), T="T", B="B")
    def at(f, s, d=0, *z): q = f.a + f.u * s - f.n * d; return (float(q[0]), float(q[1]), *z)
    def s_of(f, p): return float(np.dot(np.array(p, float)[:2] - f.a, f.u))
    def d_of(f, p): return float(-np.dot(np.array(p, float)[:2] - f.a, f.n))
    def box(f, s0, s1, d0, d1, z0, z1, skip="", bevel=1.5, **k):
        a, b = f.at(s0, d0), f.at(s1, d1); return box(a[0], a[1], z0, b[0], b[1], z1, bevel=bevel, skip="".join(f.c[i] for i in skip), **k)
    def face(f, s0, s1, z0, z1, d=0, back=False, holes=(), **k):
        """Flat face at depth d; back=True looks away from the viewer."""
        if back: return wall(f.at(s1, d), f.at(s0, d), z0, z1, [(s1 - b, s1 - a, c, e) for a, b, c, e in holes], **k)
        return wall(f.at(s0, d), f.at(s1, d), z0, z1, [(a - s0, b - s0, c, e) for a, b, c, e in holes], **k)
    def bar(f, s, d, z0, z1, r, seg=14, bevel=1.5, skip=""): x, y = f.at(s, d); return cyl(x, y, r, z0, z1, bevel=bevel, seg=seg, skip=skip)
    def rod(f, pts, r, seg=10, caps=True): return tube([f.at(s, d, z) for s, d, z in pts], r, seg=seg, caps=caps)
    def disc(f, s, d, z, r, depth, seg=24, bevel=1.0):
        """Round plate on a face: its back at d, it comes towards the viewer by depth (negative depth: away from him)."""
        if depth > 0: a, b = f.at(s - r, d), f.at(s + r, d); return upright(circle(r, 0, r, seg), a, b, z, depth, bevel=bevel)
        a, b = f.at(s + r, d), f.at(s - r, d); return upright(circle(r, 0, r, seg), a, b, z, -depth, bevel=bevel)
    def shape(f, poly_, s, z, d, depth, bevel=.6, skip="B"):
        """Flat outline (x to the right, y up), its origin at (s, z), its back at depth d, coming towards the viewer by depth."""
        return upright(poly_, f.at(s, d), f.at(s + 100, d), z, depth, bevel=bevel, skip=skip)


def stand(r, side):
    x0, y0, x1, y1 = r; return F(*{"S": ((x0, y1), (x1, y1)), "N": ((x1, y0), (x0, y0)), "E": ((x1, y1), (x1, y0)), "W": ((x0, y0), (x0, y1))}[side])


def thick(r): return min(r[2] - r[0], r[3] - r[1])


def quad(pts, ref):
    """One flat face through 4 plan points (x, y, z), looking along ref; texture on plan metres."""
    p = np.array(pts, float); ref = np.array(ref, float); k = int(np.abs(ref).argmax()); u = p[:, [i for i in range(3) if i != k]] * .001; P = B(p)[None]; o = kit._out(P, (ref * M3)[None])
    return Mesh(kit._take(P, o), None, kit._take(u[None], o), kit._take((u - u.min(0))[None], o), [0])


def ring(f, s0, s1, z0, z1, prof, smooth=40, foot=False):
    """Mitred frame round an opening (outer edge s0..s1, z0..z1). prof = [(a, d), ...]: a = mm inwards from the outer edge,
    d = mm into the wall. Walk the profile front first, then the inner side, then the back: the faces look outwards. foot=True: no bottom piece, the two uprights are cut square at z0 (door frames)."""
    pr = np.array(prof, float); l = np.r_[0, np.cumsum(np.linalg.norm(np.diff(pr, axis=0), axis=1))]; P, R, U = [], [], []; n3 = np.array([*f.n, 0]); u3 = np.array([*f.u, 0]); z3 = np.array([0, 0, 1.]); inn = [z3, -u3, -z3, u3]
    def c(k, a, d): s = s0 + a if k in (0, 3) else s1 - a; z = (z0 if foot else z0 + a) if k < 2 else z1 - a; return f.at(s, d, z)
    for k in (1, 2, 3) if foot else (0, 1, 2, 3):
        j = (k + 1) % 4; ln = (s1 - s0) if k % 2 == 0 else (z1 - z0); off = rng("ring", k, round(s0), round(z0), *f.a.round()).random() * 3000
        for i in range(len(pr) - 1):
            (a0, d0), (a1, d1) = pr[i], pr[i + 1]; P.append([c(k, a0, d0), c(j, a0, d0), c(j, a1, d1), c(k, a1, d1)]); R.append((d1 - d0) * inn[k] + (a1 - a0) * n3); U.append([(off + a0, l[i]), (off + ln - a0, l[i]), (off + ln - a1, l[i + 1]), (off + a1, l[i + 1])])
    P = B(np.array(P)); o = kit._out(P, np.array(R) * M3); U = np.array(U) * .001; m = Mesh(kit._take(P, o), None, kit._take(U, o), kit._take(U, o)); return m.smooth(smooth) if smooth else m


def sheet(f, s0, s1, z0, z1, d, *key, lean=1.3):
    """A pane that hangs a hair out of true, as real ones do: reflections break from pane to pane. Returns a maker for pieces of it."""
    b = (rng("pane", *key).random() * 2 - 1) * lean; sm, zm = (s0 + s1) / 2, (z0 + z1) / 2; base = f.a @ np.abs(f.u); sg = 1 if f.u.sum() > 0 else -1
    a = max(-1.4, min(1.4, -b / (z1 - z0) * zm / (base + sg * sm) * sg * (s1 - s0)))                   # turned so that the plane keeps its true distance from the plan origin (check.py compares that)
    def piece(z2=z0, z3=z1, off=0):
        q = [(s0, z2), (s1, z2), (s1, z3), (s0, z3)]; P = [f.at(s, d + off + a * (s - sm) / (s1 - s0) * 2 + b * (z - zm) / (z1 - z0) * 2, z) for s, z in q]; U = [((base + sg * s) * .001, z * .001) for s, z in q]
        return Mesh(B(np.array(P))[None], None, [U], [[(u[0] - min(U[0][0], U[1][0]), u[1] - z2 * .001) for u in U]], [0])
    return piece


def finish(room): return "gap_dark" if room == "OUT" else pl.WALL_FINISH.get(room, "plaster")
def height(room): return pl.WALL_H if room == "OUT" else pl.ceiling(room)
def room_beside(f, s, d): x, y = f.at(s, d); return pl.room_at(x, y)
def solid_at(p): return pl.SOLID.contains(Point(p[0], p[1]))


# ------------------------------------------------------------------ the boundary of everything solid, cut into pieces
def boundary():
    """Rings of pieces dict(p=[points], owner, room, clad). The free side lies to the right of the way p[0] > p[-1]. room None = nobody can see it."""
    long = lambda r: max(r[2] - r[0], r[3] - r[1]); own = sorted(pl.WALLS.items(), key=lambda w: -long(w[1])) + list(pl.COLUMNS.items()) + [(k, s.get("outer") or s["inner"]) for k, s in pl.SHAFTS.items()]
    rects = [r for _, r in own] + list(pl.GLASS.values()) + [d["opening"] for d in pl.DOORS.values()] + [d["opening"] for d in pl.LIFTS.values()]; corners = [c for q in pl.ROOMS.values() for c in q.exterior.coords] + [e for c in pl.CLAD for e in c[1:3]]
    fil = []
    for i, k in enumerate(pl.FILLETS):
        (cx, cy), r = k["corner"], k["radius"]; sx = 1 if i == 0 else -1; fil.append((cx, cy, r, sx)); corners += [(cx, cy - r), (cx + sx * r, cy)]
    rings = []
    for poly_ in polys(pl.SOLID):
        for rg in [orient(poly_, -1.0).exterior, *orient(poly_, -1.0).interiors]:
            pts = list(rg.coords)[:-1]; out = []
            for A, C in zip(pts, pts[1:] + pts[:1]):
                h = abs(C[0] - A[0]) > abs(C[1] - A[1]); i, j = (0, 1) if h else (1, 0); lo, hi = sorted((A[i], C[i])); c = A[j]; cut = {lo, hi}
                if hi - lo < .5: continue
                for r in rects:
                    if r[j] - 130 < c < r[j + 2] + 130: cut |= {r[i], r[i + 2]}
                cut |= {q[i] for q in corners if abs(q[j] - c) < 3}
                ts = sorted(t for t in cut if lo <= t <= hi); ts = [t for k, t in enumerate(ts) if k == 0 or t - ts[k - 1] > .5]; sg = 1 if C[i] > A[i] else -1; ts = ts[::sg]; d = np.array((C[0] - A[0], C[1] - A[1]), float); d /= np.linalg.norm(d); n = np.array([-d[1], d[0]])
                pt = lambda t: (t, c) if h else (c, t)
                for a, b in zip(ts, ts[1:]):
                    m = np.array(pt((a + b) / 2), float); ins = m - 2 * n; t0, t1 = sorted((a, b))
                    owner = next((k for k, r in own if r[0] <= ins[0] <= r[2] and r[1] <= ins[1] <= r[3] and r[i] - .6 <= t0 and t1 <= r[i + 2] + .6), None)
                    room = "OUT" if not pl.OUTLINE.buffer(-1).contains(Point(*(m + 20 * n))) else next((q for q in (pl.room_at(*(m + e * n)) for e in (100, 30, 8)) if q), None)
                    clad = next((q for q in pl.CLAD if abs(q[1][j] - c) < 1 and abs(q[2][j] - c) < 1 and min(q[1][i], q[2][i]) - 1 < m[i] < max(q[1][i], q[2][i]) + 1 and (q[2][i] - q[1][i]) * sg > 0), None)
                    if room == "RECEPTION" and any(abs(m[0] - cx) < r and cy - r < m[1] <= cy + 1 and (abs(m[1] - cy) < 1 or abs(m[0] - cx) < 1) for cx, cy, r, sx in fil): room = "FILLET"
                    q = dict(p=[pt(a), pt(b)], owner=owner, room=room, clad=clad, d=tuple(d))
                    if out and out[-1]["d"] == q["d"] and (out[-1]["owner"], out[-1]["room"], out[-1]["clad"]) == (owner, room, clad): out[-1]["p"][-1] = q["p"][-1]
                    else: out.append(q)
            # the round reception corners take the place of the two straight pieces behind them
            new = []
            for q in out:
                if q["room"] != "FILLET": new.append(q); continue
                m = np.mean(q["p"], 0); cx, cy, r, sx = min(fil, key=lambda k: abs(k[0] - m[0])); o = (cx + sx * r, cy - r); name = "FILLET_W" if sx > 0 else "FILLET_E"; old = next((i for i, e in enumerate(new) if e["owner"] == name), None)
                if old is not None: del new[old + 1:]; continue
                a = arc(*o, r, 90, 180, 48) if sx > 0 else arc(*o, r, 0, 90, 48)                # both run with the room on the right
                if sx < 0: y = pl.WALLS["STAIR-E"][1]; a = arc(*o, r, math.degrees(math.asin((y - o[1]) / r)), 90, 48); a[0] = (cx, y)          # the wall behind the east one begins 36 mm further south than the round: start at its corner
                new.append(dict(p=a, owner=name, room="RECEPTION", clad=None, d=None, fillet=True))
            rings.append(new)
    return rings


def bent(pts, z0, z1, every=2):
    """Smooth upright face along a round line, free side on the right."""
    p = np.array(pts, float); p = p[::every] if (len(p) - 1) % every == 0 else p; m = grid(np.stack([np.c_[p, np.full(len(p), z)] for z in (z0, z1)]), smooth=40); d = p[-1] - p[0]; n = np.array([-d[1], d[0]])
    if np.dot(m.P[:, 0, :2].mean(0) * 0 + kit._flat(m.P)[0][:, :2].mean(0), n * [1, -1]) < 0: m.flip()
    return m


# ------------------------------------------------------------------ walls, columns, skirting
def walls(out):
    parts = {}; plan = Part("PLAN_STRIPS", coll="PLANVIEW"); rings = boundary()
    for k in [*pl.WALLS, *pl.COLUMNS, *pl.SHAFTS]: parts[k] = Part("WALL_" + k if k in pl.WALLS else k, id=k, coll="SHELL")
    win = {}
    for w in pl.WINDOWS: win.setdefault(w["wall"], []).append(w)
    for rg in rings:
        for q in rg:
            room = q["room"]
            if room in (None, "FILLET"): continue
            top = height(room) + (0 if room == "OUT" else 20); mat = finish(room); z0 = 0 if room in NO_SKIRT else SKIRT + JOINT; sk = room not in NO_SKIRT
            if q["clad"]:
                c = q["clad"]; sk = sk and c[3] > 0 and False; z0 = c[4]
                if z0 + 1 >= pl.ceiling(room): q["skirt"] = False; continue
            q["skirt"] = sk
            if q.get("fillet"):
                p = parts.setdefault(q["owner"], Part("SHELL_" + q["owner"], coll="SHELL")); p.add(mat, bent(q["p"], z0, top)); p.add("gap_dark", bent(q["p"], SKIRT, z0), light="vx"); continue
            a, b = q["p"]; L = math.dist(a, b); d = q["d"]; i = 0 if abs(d[0]) > .5 else 1; holes = []
            for w in win.get(q["owner"], []):
                u, v = sorted(((w["from"] - a[i]) * d[i], (w["to"] - a[i]) * d[i]))
                if u > -1 and v < L + 1 and (w["axis"] == "x") == (i == 0): holes.append((u, v, w["sill"] - (0 if room == "OUT" else 20), w["head"]))
            p = parts[q["owner"]]; n = max(1, math.ceil(L / 12000)) if not holes else 1
            for k in range(n):
                s0, s1 = L * k / n, L * (k + 1) / n; e = np.array(d); p.add(mat, wall(np.array(a) + e * s0, np.array(a) + e * s1, z0, top, [(u - s0, v - s0, c, h) for u, v, c, h in holes]), light="vx" if room == "OUT" else "auto")
            if sk: p.add("gap_dark", wall(a, b, SKIRT, z0), light="vx")
            if top < 2690 and room != "OUT": plan.add(mat, wall(a, b, top, 2690), light="none")
    # one cap per drawn rectangle: it closes the wall on top and makes the measured size exact
    rects = {**pl.WALLS, **pl.COLUMNS, **{k: s.get("outer") or s["inner"] for k, s in pl.SHAFTS.items()}}; level = {}
    for k, r in rects.items():
        used = {level[j] for j in level if min(r[2], rects[j][2]) - max(r[0], rects[j][0]) > .01 and min(r[3], rects[j][3]) - max(r[1], rects[j][1]) > .01}; level[k] = next(i for i in range(99) if i not in used)
        parts[k].add("plaster", flat(r, pl.WALL_H + 22 + level[k]), light="none")
    out += [p for p in parts.values()] + [plan]
    skirting(rings, out); return rings


def skirt_run(pts, part):
    e = lambda a, b: tuple(np.array(a, float) + (np.array(b, float) - a) / math.dist(a, b) * .5); p = [e(pts[0], pts[1])]; pts = [*pts[:-1], e(pts[-1], pts[-2])]       # half a millimetre short of what it runs against
    for q in pts[1:]:
        if math.dist(p[-1], q) > .3: p.append(q)
    if len(p) < 2: return
    part.add("metal_dark", sweep(p, PROF, smooth=50), light="vx")
    for e, (a, b) in ((0, (p[0], p[1])), (1, (p[-1], p[-2]))):                  # closed ends
        d = np.array([b[0] - a[0], b[1] - a[1]]); d /= np.linalg.norm(d); n = np.array([-d[1], d[0]]) * (1 if e == 0 else -1); w = lambda x, z: (*(np.array(a) + n * x), z)
        part.add("metal_dark", quad([w(0, 0), w(8, 0), w(8, 58.3), w(0, 60)], (*-d, 0)), quad([w(0, 60), w(8, 58.3), w(7.45, 59.5), w(6.3, 60)], (*-d, 0)), light="vx")


def skirting(rings, out):
    parts = {}
    for rg in rings:
        n = len(rg); start = next((i for i, q in enumerate(rg) if not q.get("skirt")), 0); run = None; seq = [rg[(start + i) % n] for i in range(n)]
        for q in seq + [dict(skirt=False)]:
            if q.get("skirt") and run and math.dist(run["p"][-1], q["p"][0]) < 1: run["p"] += list(q["p"][1:])
            elif q.get("skirt"):
                if run: skirt_run(run["p"], parts.setdefault(run["room"], Part("SKIRTING_" + run["room"], coll="SHELL")))
                run = dict(p=list(q["p"]), room=q["room"])
            elif run: skirt_run(run["p"], parts.setdefault(run["room"], Part("SKIRTING_" + run["room"], coll="SHELL"))); run = None
    c = pl.CURVE; (cx, cy), R, r = c["center"], c["outer_radius"], c["inner_radius"]
    for room, pts in (("OPEN", arc(cx, cy, R, 360, 270, 48)), ("CABIN-04", arc(cx, cy, r, 270, 360, 48))): skirt_run(pts, parts.setdefault(room, Part("SKIRTING_" + room, coll="SHELL")))
    out += list(parts.values())


def curve(out):
    """The drawn quarter ring between Cabin 04 and the passage."""
    c = pl.CURVE; (cx, cy), R, r = c["center"], c["outer_radius"], c["inner_radius"]; p = Part("WALL_" + c["id"], id=c["id"], coll="SHELL")
    for pts, room in ((arc(cx, cy, R, 360, 270, 48), "OPEN"), (arc(cx, cy, r, 270, 360, 48), "CABIN-04")): p.add("plaster", bent(pts, SKIRT + JOINT, pl.ceiling(room) + 20)); p.add("gap_dark", bent(pts, SKIRT, SKIRT + JOINT), light="vx")
    p.add("plaster", flat(arc(cx, cy, R, 270, 360, 24) + arc(cx, cy, r, 360, 270, 24), pl.WALL_H + 22), light="none"); out.append(p)


# ------------------------------------------------------------------ windows
def window(w, out):
    r = pl.WALLS[w["wall"]]; rect = (w["from"], r[1], w["to"], r[3]) if w["axis"] == "x" else (r[0], w["from"], r[2], w["to"]); c = ((rect[0] + rect[2]) / 2, (rect[1] + rect[3]) / 2); T = thick(rect)
    side = next(s for s in ("NS" if w["axis"] == "x" else "EW") if pl.room_at(c[0] + OUTW[s][0] * (T / 2 + 150), c[1] + OUTW[s][1] * (T / 2 + 150))); f = stand(rect, side); L, za, zb = f.L, w["sill"], w["head"]; room = room_beside(f, L / 2, -150); d0, d1 = FRAME; n = FIELDS[w["id"]]; id = w["id"]
    p = Part(id + "_FRAME", coll="SHELL", note="window, not on the drawing"); a = lambda s, d, z: f.at(s, d, z); u3, n3 = (*f.u, 0), (*f.n, 0)
    # plaster reveals, stone sill, dark joint
    p.add("plaster", quad([a(0, 0, za), a(0, d0 + 2, za), a(0, d0 + 2, zb), a(0, 0, zb)], u3), quad([a(L, 0, za), a(L, d0 + 2, za), a(L, d0 + 2, zb), a(L, 0, zb)], tuple(-np.array(u3))), quad([a(0, 0, zb), a(L, 0, zb), a(L, d0 + 2, zb), a(0, d0 + 2, zb)], (0, 0, -1)), light="vx")
    top = [(-(d0 + 2), 0), (10, 0), (12.6, -.7), (14.4, -2.5), (15, -5), (15, -17.5), (13.5, -20), (0, -20)]; p.add("stone_top", sweep([a(0, 0, 0)[:2], a(L, 0, 0)[:2]], top + [(-(d0 + 2), -20), top[0]], z=za, smooth=35, key=id), light="vx")
    p.add("gap_dark", ring(f, 0, L, za, zb, [(0, d0 + 1.5), (3.5, d0 + 1.5)], 0), ring(f, 0, L, za, zb, [(4, d1 - 3), (0, d1 - 3)], 0))
    # fixed frame, mullions, one sash per field
    p.add("bronze", ring(f, 3, L - 3, za + 3, zb - 3, [(0, d0 + 3), (0, d0 + 1.2), (1.2, d0), (48.8, d0), (50, d0 + 1.2), (50, d1 - 1), (49, d1), (0, d1)]))
    fw = (L - 106 - 50 * (n - 1)) / n; g = Part(id + "_GLASS", coll="GLASS")
    for i in range(n):
        s0 = 53 + i * (fw + 50); s1 = s0 + fw
        if i: p.add("bronze", f.box(s0 - 50, s0, d0, d1, za + 53.4, zb - 53.4, bevel=1.2))
        p.add("gap_dark", ring(f, s0 - 2, s1 + 2, za + 51, zb - 51, [(0, d0 + 22), (8, d0 + 22)], 0))
        q = (s0 + 4, s1 - 4, za + 57, zb - 57); p.add("bronze", ring(f, *q, [(0, d0 + 24), (0, d0 + 5.2), (1.2, d0 + 4), (26.8, d0 + 4), (28, d0 + 5.2), (28, d1 - 7), (27, d1 - 6), (0, d1 - 6)]))
        p.add("rubber", ring(f, *q, [(28, d0 + 25), (31, d0 + 25), (32.5, d0 + 29.6)], 0), ring(f, *q, [(32.5, d0 + 30.4), (31, d0 + 35), (28, d0 + 35)], 0))
        g.add("glass_window", sheet(f, s0 + 32, s1 - 32, za + 85, zb - 85, d0 + 30, id, i)(), light="none")
        if i in HANDLES[id]:
            left = i % 2 == 1; s = s0 + 18 if left else s1 - 18; z = (za + zb) / 2 - 60
            p.add("metal_dark", f.box(s - 13, s + 13, d0 - 6, d0 + 4, z - 34, z + 34, skip="K", bevel=3), f.rod([(s, d0 - 6, z), (s, d0 - 36, z)], 8, seg=14), f.box(s - 8.5, s + 8.5, d0 - 46, d0 - 34, z - 112, z + 11, bevel=4))
    out += [p, g]; blind(f, w, room, n, fw, out)


def blind(f, w, room, n, fw, out):
    """Flat cassette in the reveal, one cloth per field, all let down to the same height within a room."""
    id, zb, L, D = w["id"], w["head"], f.L, FRAME[0]; drop = 200 + round(rng("blind", room).random() * 6) * 25; p = Part(id + "_BLIND", coll="SHELL"); z1 = zb - 64; z0 = z1 - drop
    p.add("bronze", f.box(2, L - 2, 3, D - 3, z1, zb - 1.5, bevel=2.5, skip=""))
    edge = [14] + [53 + i * (fw + 50) - 25 for i in range(1, n)] + [L - 14]
    for i in range(n):
        s0, s1 = edge[i] + (12 if i else 0), edge[i + 1] - (12 if i < n - 1 else 0); g = rng("cloth", id, i); m = max(6, round((s1 - s0) / 90)); S = np.linspace(s0, s1, m + 1); Z = np.linspace(z1 + 2, z0 + 18, 4); wv = [0.]; up = 1 if g.random() < .5 else -1
        for _ in range(m):                                              # shallow folds; no piece is quite parallel to the wall
            wv.append(wv[-1] + up * (.6 + g.random() * .9) * (s1 - s0) / m * .01)
            if abs(wv[-1]) > 1.2 and wv[-1] * up > 0 or g.random() < .25: up = -up
        for back in (False, True):
            G = np.array([[f.at(s, 25 + wv[j] * (.75 + .25 * k / 3) + (.9 if back else 0), z) for j, s in enumerate(S)] for k, z in enumerate(Z)]); c = grid(G, smooth=60, key=("cloth", id, i)); nn = kit._flat(c.P)[0].mean(0)
            if (np.dot(nn[:2], f.n * [1, -1]) < 0) != back: c.flip()
            p.add("fabric_blind", c, light="vx")
        p.add("bronze", f.box(s0, s1, 20, 31, z0, z0 + 20, bevel=3))
        for s in (s0, s1): p.add("plastic_black", f.box(s - 1.2, s + 1.2, 19.4, 31.6, z0 - .6, z0 + 20.6, bevel=.6))
    s = L - 34; zc = max(w["sill"] + 260, 1250); p.add("steel", f.rod([(s - 7, 9, z1), (s - 7, 9, zc), *[(s + 7 * math.cos(t), 9, zc - 7 * math.sin(t)) for t in np.linspace(math.pi, 0, 7)[1:-1]], (s + 7, 9, zc), (s + 7, 9, z1)], 1.1, seg=6, caps=False), light="vx"); out.append(p)


# ------------------------------------------------------------------ glass partitions
def sides_of(f, D, s=None):
    """Rooms in front of and behind a thin line."""
    s = f.L / 2 if s is None else s; return room_beside(f, s, -150), room_beside(f, s, D + 150)
def rank(room): return 0 if room in ("OPEN", "COLLAB", None) else 1
LINES = {}                                                             # height of the head > drawn rectangles of the glass lines and doors that end there
PLAN = []                                                              # strips up to the cut of the plan view above low rooms


def closers(out):
    """What closes the last bit above the heads of all glass lines: a dark joint behind the edge of the ceiling, or plaster where the ceiling is higher."""
    a, b = Part("SHELL_BULKHEADS", coll="SHELL"), Part("SHELL_GLASS_HEAD_JOINT", coll="SHELL"); every = [*pl.WALLS.values(), *pl.GLASS.values(), *[d["opening"] for d in pl.DOORS.values()]]
    for low, rects in LINES.items():
        for g in polys(unary_union([sbox(*r) for r in rects]).buffer(.6, join_style=2).buffer(-.6, join_style=2)):
            c = list(orient(g, -1.0).exterior.coords); run = []
            for A, C in zip(c, c[1:]):
                L = math.dist(A, C)
                if L < 1: continue
                f = F(A, C); cut = sorted({0., L, *[s for r in every for s in (f.s_of(r[:2]), f.s_of(r[2:])) if 1 < s < L - 1]})
                for s0, s1 in zip(cut, cut[1:]):
                    m = (s0 + s1) / 2; q = f.at(m, -6); room = next((r for r in (room_beside(f, m, -e) for e in (100, 30, 8)) if r), None)
                    if s1 - s0 < 1 or solid_at(q) or pl.CURVED.contains(Point(q)) or room is None: continue
                    k = (room, f.c["F"]); p0, p1 = f.at(s0), f.at(s1)
                    if run and run[-1][0] == k and math.dist(run[-1][2], p0) < 1: run[-1][2] = p1
                    else: run.append([k, p0, p1])
            for (room, _), p0, p1 in run:
                h = pl.ceiling(room); (a if h > low else b).add(finish(room) if h > low else "gap_dark", wall(p0, p1, low, h + 20))
                if h + 20 < 2690: PLAN.append((finish(room), wall(p0, p1, h + 20, 2690)))
    out += [a, b]


def gasket(f, s0, s1, z0, z1, d, t=6):
    """Black 4 mm line round a pane on both of its sides."""
    return [ring(f, s0, s1, z0, z1, [(0, d - t - 6), (3, d - t - 6), (4, d - t - 5), (4, d - 1)], 0), ring(f, s0, s1, z0, z1, [(4, d + 1), (4, d + t + 5), (3, d + t + 6), (0, d + t + 6)], 0)]


def partition(id, out):
    r = pl.GLASS[id]; D = thick(r); ax = "NS" if r[2] - r[0] > r[3] - r[1] else "EW"; f0 = stand(r, ax[0]); a, b = sides_of(f0, D); side = ax[0] if rank(a) <= rank(b) else ax[1]; f = stand(r, side); L = f.L; low = min(pl.ceiling(q or "OPEN") for q in sides_of(f, D)); H = pl.HEAD["glass"]
    doors = [d["opening"] for d in pl.DOORS.values()]; hit = lambda q: next((o for o in doors if o[0] - 3 < q[0] < o[2] + 3 and o[1] - 3 < q[1] < o[3] + 3), None)
    p = Part(id, id=id, coll="GLASS"); g = Part(id + "_PANES", coll="GLASS"); top = low - CH
    p.add("bronze", f.box(0, L, 0, D, 0, CH, skip="B"), f.box(0, L, 0, D, top, low, skip="T"))
    post = []                                                           # (from, to) of all uprights
    for e, s in ((0, -10), (1, L + 10)):
        if hit(f.at(s, D / 2)): continue                                # the door post takes the pane
        w = 30
        for o in doors:                                                 # a door that lands on the end of this line from the side: corner post as wide as its frame
            for d in (-10, D + 10):
                q = f.at(38 if e == 0 else L - 38, d)
                if o[0] < q[0] < o[2] and o[1] < q[1] < o[3]: w = max(w, max(f.s_of(o[:2]), f.s_of(o[2:])) if e == 0 else L - min(f.s_of(o[:2]), f.s_of(o[2:])))
        post.append((0, w) if e == 0 else (L - w, L))
    a0 = next((q[1] for q in post if q[0] == 0), 0); b0 = next((q[0] for q in post if q[1] == L), L); n = max(1, math.ceil((b0 - a0 - 25) / 1250)); fw = (b0 - a0 - 25 * (n - 1)) / n; fields = [(a0 + i * (fw + 25), a0 + i * (fw + 25) + fw) for i in range(n)]
    for i in range(1, n): post.append((fields[i][0] - 25, fields[i][0]))
    for s0, s1 in post: p.add("bronze", f.box(s0, s1, 0, D, CH + .5, top - .5, skip=""))
    tr = H + 1 < top
    for i, (s0, s1) in enumerate(fields):
        if tr: p.add("bronze", f.box(s0 + .5, s1 - .5, 0, D, H - 30, H, skip=""))
        for z0, z1 in ([(CH, H - 30), (H, top)] if tr else [(CH, top)]):
            p.add("rubber", *gasket(f, s0, s1, z0, z1, D / 2)); s = sheet(f, s0 + 1, s1 - 1, z0 + 1, z1 - 1, D / 2, id, i, z0); g.add("glass", s(), light="none")
            if z0 < 850: g.add("glass_band", s(850, 1450, -1), light="none")
    LINES.setdefault(low, []).append(r); out += [p, g]


# ------------------------------------------------------------------ doors
HEAD = {("D7", "RECEPTION"): "oak_smoked"}                                # above the door the oak panels beside it run on
def header(id, f, D, H, out):
    """The wall above a door: each side up to its own ceiling."""
    p = Part("SHELL_HEAD_" + id, coll="SHELL"); L = f.L
    for back, room in zip((False, True), sides_of(f, D)):
        t = pl.ceiling(room or "OPEN") + 20; p.add(HEAD.get((id, room)) or finish(room), f.face(0, L, H, t, D if back else 0, back, grain="z" if (id, room) in HEAD else "x"))
        if t < 2690: PLAN.append((finish(room), f.face(0, L, t, 2690, D if back else 0, back)))
    t = max(pl.ceiling(q or "OPEN") for q in sides_of(f, D)) + 20
    for s, ref in ((0, -f.u), (L, f.u)):                                # ends that are not covered by a wall
        for d in np.arange(5, D, 10):
            if not solid_at(f.at(s + (-4 if s == 0 else 4), d)): d_ = [e for e in np.arange(5, D, 10) if not solid_at(f.at(s + (-4 if s == 0 else 4), e))]; p.add("plaster", quad([f.at(s, min(d_) - 5, H), f.at(s, max(d_) + 5, H), f.at(s, max(d_) + 5, t), f.at(s, min(d_) - 5, t)], (*ref, 0))); break
    out.append(p)


def lever(f, s, z, way, d=0, back=False):
    """Slim lever on a round rose, cylinder below. d = depth of the leaf face it sits on, way = +1 points to the right."""
    k = -1 if back else 1; e = lambda x: d - k * x; m = [f.disc(s, d, z, 26, 7 * k, seg=36), f.disc(s, d, z - 84, 26, 7 * k, seg=36), f.disc(s, e(7), z, 11.5, 2 * k, seg=24, bevel=.6), f.rod(bend([(s, e(8), z), (s, e(44), z), (s + way * 130, e(44), z)], 17, 6), 8, seg=16)]
    bx = lambda w, a, b, z0, z1, v: f.box(s - w, s + w, min(e(a), e(b)), max(e(a), e(b)), z0, z1, bevel=v)
    return m, [bx(4.6, 6.9, 9, z - 102, z - 82, 1), f.disc(s, e(6.9), z - 80, 8.5, 2.3 * k, seg=18), bx(.9, 9.1, 9.5, z - 84, z - 76, .1)]


def pull(f, s, d, off, z0, z1, posts, r=9):
    """Round bar beside a leaf face: d = depth of the face, off = where its axis lies (depth)."""
    return [f.bar(s, off, z0, z1, r, seg=18), *[f.rod([(s, d, z), (s, off, z)], 6, seg=10, caps=False) for z in posts]]


def cut(m, f, d):
    """Cuts every face that crosses the depth d into the part before and the part behind it."""
    g = lambda P: f.a @ f.n - (P[..., 0] * f.n[0] - P[..., 1] * f.n[1]) * 1000 - d; D_ = g(m.P); over = (D_.min(1) < -.05) & (D_.max(1) > .05); new = []
    for i in np.flatnonzero(over):
        k = 3 if np.abs(m.P[i, 3] - m.P[i, 2]).max() < 1e-9 else 4; A = np.concatenate([m.P[i], m.N[i], m.UV[i], m.LM[i]], 1)[:k]; h = D_[i, :k]
        for s in (1, -1):
            q = []
            for a in range(k):
                b = (a + 1) % k; u, v = s * h[a], s * h[b]
                if u >= 0: q.append(A[a])
                if (u > 0 > v) or (u < 0 < v): q.append(A[a] + (A[b] - A[a]) * (u / (u - v)))
            for c in range(1, len(q) - 1, 2):
                r = np.array([q[0], q[c], q[c + 1], q[min(c + 2, len(q) - 1)]]); new.append(Mesh(r[None, :, :3], r[None, :, 3:6], r[None, :, 6:8], r[None, :, 8:], [m.CH[i]], m.T[[i]]))
    return join([Mesh(m.P[~over], m.N[~over], m.UV[~over], m.LM[~over], m.CH[~over], m.T[~over]), *new], renumber=False), lambda q: g(q.P).mean(1)


def casing(p, f, D, name):
    """The frame inside the wall is the drawn door. What stands in front of the wall is an extra piece without plan_id."""
    out = Part(name, coll=p.coll, note="door casing, not on the drawing"); items = []
    for mat, m, light in p.items:
        m, _ = cut(m, f, 0); m, g = cut(m, f, D); c = g(m) + D; inside = (c > -.05) & (c < D + .05); pick = lambda w: Mesh(m.P[w], m.N[w], m.UV[w], m.LM[w], m.CH[w], m.T[w])
        if inside.any(): items.append((mat, pick(inside), light))
        if (~inside).any(): out.items.append((mat, pick(~inside), light))
    p.items = items; return out


def door(id, out):
    d = pl.DOORS[id]; k = d["kind"]; r = d["opening"]; f = stand(r, d["swings_into"]); D, L, J, H, t = thick(r), f.L, pl.JAMB[k], pl.HEAD[k], pl.LEAF[k]; rooms = sides_of(f, D); low = min(pl.ceiling(q or "OPEN") for q in rooms); glazed = k in ("glass", "double")
    inline = [g for g in pl.GLASS.values() if sbox(*g).buffer(3).intersects(sbox(*r))]; panel = glazed and low - CH > H + 40 and (bool(inline) or k == "double"); e = 3 if inline else 8.6; top = low - CH if panel else H; p = Part(id, id=id, coll="DOORS")
    # frame with its stop and the black seal the leaf shuts against
    stop = [(J, t + 3), (J + 11, t + 3), (J + 12, t + 4), (J + 12, t + 24), (J + 11, t + 25), (J, t + 25)]; seal = [(J + 2, t + 2.9), (J + 2, t + 1), (J + 3, t + .5), (J + 8, t + .5), (J + 9, t + 1), (J + 9, t + 2.9)]
    if inline or panel:
        p.add("bronze", f.box(.5, J, -e, D + e, 0, top - (.4 if panel else 0), skip="B"), f.box(L - J, L - .5, -e, D + e, 0, top - (.4 if panel else 0), skip="B"), f.box(J + .4, L - J - .4, -e, D + e, H - J, H), ring(f, 0, L, 0, H, stop, foot=True))
    else: p.add("bronze", ring(f, .5, L - .5, 0, H - .5, [(0, 1), (0, 1.4 - e), (1.4, -e), (J - 1.9, -e), (J - .5, 1.4 - e), *[(a - .5, d_) for a, d_ in stop], (J - .5, D + e - 1.4), (J - 1.9, D + e), (1.4, D + e), (0, D + e - 1.4), (0, D - 1)], foot=True))
    p.add("rubber", ring(f, 0, L, 0, H, seal, foot=True))
    if panel:
        p.add("bronze", f.box(.5, L - .5, -e, D + e, top, low, skip="T")); mid = [L / 2] if k == "double" else []; g = Part(id + "_PANEL", coll="GLASS"); cut = [J, *[x for m in mid for x in (m - 12.5, m + 12.5)], L - J]
        for m in mid: p.add("bronze", f.box(m - 12.5, m + 12.5, 0, D, H + .4, top - .4))
        for i in range(0, len(cut), 2): p.add("rubber", *gasket(f, cut[i], cut[i + 1], H, top, D / 2)); g.add("glass", sheet(f, cut[i] + 1, cut[i + 1] - 1, H + 1, top - 1, D / 2, id, i)(), light="none")
        out.append(g)
    if panel or inline: LINES.setdefault(low if panel else H, []).append(r)
    else: header(id, f, D, H, out)
    for q in pl.door_leaves(id):
        sh = f.s_of(q["hinge"]); w = 1 if np.dot(OUTW[q["side"]], f.u) > 0 else -1; hz = [220, (H - J) / 2, H - J - 220]                # hinges stay with the frame: they turn about their own axis
        for z in hz:
            for z0, z1 in ((z - 48, z - 17), (z - 16.4, z + 16.4), (z + 17, z + 48)): p.add("bronze", f.bar(sh, 0, z0, z1, 7.5, seg=14, bevel=1))
        out.append(leaf(id, k, f, q, sh, w, hz, rooms))
        if len(pl.door_leaves(id)) == 1:
            s = L - J if w > 0 else J; z = 1015; p.add("steel", f.box(s - (.8 if w > 0 else 0), s + (0 if w > 0 else .8), t / 2 - 11, t / 2 + 11, z - 85, z + 85, skip="R" if w > 0 else "L", bevel=.3))
    out += [casing(p, f, D, id + "_CASING"), p]


def leaf(id, k, f, q, sh, w, hz, rooms):
    """One leaf, modelled shut. sh = hinge on the wall line, w = +1 when the leaf lies to the right of its hinge."""
    t, W, z0 = q["t"], q["w"], 7; z1 = q["h"]; X = lambda a: sh + w * a; bx = lambda a, b, d0, d1, zz0, zz1, **kw: f.box(min(X(a), X(b)), max(X(a), X(b)), d0, d1, zz0, zz1, **kw)       # a = mm from the hinge edge
    p = Part(q["name"], coll="DOORS", move=hinge(*q["hinge"], q["side"], q["swing"], open=q["rest"], angle=OPENS.get(id, 90), name=q["name"])); free = W - 22.5
    for z in hz: p.add("bronze", bx(-.6, .4, 5, 33, z - 48, z + 48, bevel=.2))
    p.add("rubber", bx(3, W - 3, t / 2 - 4, t / 2 + 4, 1.5, z0 + 1, skip="T", bevel=.8))                                             # brush or drop seal
    if k in ("glass", "double"):
        p.add("bronze", bx(0, 45, 0, t, z0, z1), bx(W - 45, W, 0, t, z0, z1), bx(45.4, W - 45.4, 0, t, z1 - 45, z1), bx(45.4, W - 45.4, 0, t, z0, z0 + 90))
        a, b = sorted((X(45), X(W - 45))); p.add("rubber", *gasket(f, a, b, z0 + 90, z1 - 45, t / 2, 5)); s = sheet(f, a + 1, b - 1, z0 + 91, z1 - 46, t / 2, id, q["name"], lean=.6); p.add("glass", s(), light="none"); p.add("glass_band", s(850, 1450, -1), light="none")
        a, b, ps = (800, 1400, (860, 1340)) if k == "glass" else (240, 2160, (320, 1200, 2080))
        p.add("bronze_brushed", *pull(f, X(free), 0, -28, a, b, ps), *pull(f, X(free), t, t + 28, a, b, ps))
        if k == "glass":
            for d, s in ((0, 1), (t, -1)): p.add("bronze_brushed", f.disc(X(free), d, 700, 15, 5 * s)); p.add("plastic_black", f.box(X(free) - 1.4, X(free) + 1.4, min(d - 5.4 * s, d - 4 * s), max(d - 5.4 * s, d - 4 * s), 691, 703, bevel=.3))
    elif k == "timber":
        p.add("oak_smoked", bx(0, W, 0, t, z0, z1, grain="z", key=id)); s = X(W - 58)
        for d, back in ((0, False), (t, True)): a, b = lever(f, s, 1050, -w, d, back); p.add("bronze_brushed", *a); p.add("steel", *b[:2]); p.add("gap_dark", *b[2:])
        p.add("steel", bx(W - .3, W + .6, t / 2 - 10, t / 2 + 10, 935, 1115, bevel=.3))
        if "TOILET" in str(rooms): plate(p, f, X(W / 2), 1560, t, "F" if "FEMALE-TOILET" in rooms else "M")
    else: fire(p, f, X, bx, W, t, z0, z1, w)
    return p


def fire(p, f, X, bx, W, t, z0, z1, w):
    """D16: painted steel leaf with a narrow vision panel, closer on the pull side, push plate on the stair side."""
    a, b = sorted((X(0), X(W))); v0, v1 = sorted((X(W - 170) - a, X(W - 290) - a)); shape = Polygon([(0, 0), (W, 0), (W, z1 - z0), (0, z1 - z0)], [[(v0, 900 - z0), (v0, 1900 - z0), (v1, 1900 - z0), (v1, 900 - z0)]])
    p.add("metal_dark", upright(shape, f.at(a, t), f.at(b, t), z0, t, bevel=1.5, skip="")); v0 += a; v1 += a
    p.add("bronze", ring(f, v0 - 16, v1 + 16, 884, 1916, [(0, .4), (0, -3), (1, -4), (19, -4), (20, -3), (20, t / 2 - 5)]), ring(f, v0 - 16, v1 + 16, 884, 1916, [(20, t / 2 + 5), (20, t + 3), (19, t + 4), (1, t + 4), (0, t + 3), (0, t - .4)]))
    p.add("glass", f.face(v0 + 2, v1 - 2, 902, 1898, t / 2), light="none")
    p.add("bronze_brushed", *pull(f, X(W - 60), 0, -40, 900, 1250, (940, 1210), 10)); p.add("steel", bx(W - 110, W - 20, t, t + 1.5, 900, 1250, skip="F", bevel=.6))
    p.add("metal_dark", bx(60, 330, -46, 0, z1 - 95, z1 - 30, skip="K", bevel=4), bx(200, 560, -34, -26, z1 - 22, z1 - 10, bevel=1.5)); p.add("steel", f.bar(X(210), -30, z1 - 31, z1 - 8, 11, seg=16))


def plate(p, f, s, z, d, who):
    """Small pictogram plate: a plain standing figure."""
    b = F(f.at(s + 65, d), f.at(s - 65, d)) if d > 0 else F(f.at(s - 65, d), f.at(s + 65, d)); p.add("bronze_brushed", b.shape(Polygon(rrect(0, 0, 130, 130, 6)), 0, z - 65, 0, 3))
    body = Polygon([(-12, 72), (12, 72), (27, 34), (11, 34), (11, 8), (2, 8), (2, 30), (-2, 30), (-2, 8), (-11, 8), (-11, 34), (-27, 34)]) if who == "F" else Polygon([(-17, 72), (17, 72), (17, 38), (11, 38), (11, 8), (1.5, 8), (1.5, 40), (-1.5, 40), (-1.5, 8), (-11, 8), (-11, 38), (-17, 38)])
    p.add("plastic_black", b.shape(body, 65, z - 56, -3.05, 1, .3), b.shape(Polygon(circle(0, 86, 10, 20)), 65, z - 56, -3.05, 1, .3))


# ------------------------------------------------------------------ small fittings
SWITCH, STAT, READER = 1200, 1200, 1100                                # height of their middle
SEG = [("a", 1, 6, 12, 13.2), ("b", 5.8, 7, 7, 12), ("c", 5.8, 7, 1.2, 6.2), ("d", 1, 6, 0, 1.2), ("e", 0, 1.2, 1.2, 6.2), ("f", 0, 1.2, 7, 12), ("g", 1, 6, 6, 7.2)]    # bars of a digit
FIT = [  # what, wall or column, side one stands on, place along the wall in plan mm
    *[("switch", f"GY{i + 1}", "W", 5310) for i in range(3)], *[("thermostat", f"GY{i + 1}", "W", 5404) for i in range(3)], ("switch", "GY3", "E", 4400), ("thermostat", "GY3", "E", 4494),
    ("switch", "GY14", "N", 11306), ("thermostat", "GY14", "N", 11212), ("switch", "GY14", "S", 11486), ("thermostat", "GY14", "S", 11392), ("switch", "GY15", "E", 22540), ("thermostat", "GY15", "E", 22634),
    ("switch", "GY8", "E", 14946), ("switch", "NB3", "E", 20560), ("switch", "NB2", "N", 8380), ("switch", "NB1", "N", 8340), ("switch", "CORE-N2-W", "N", 1172), ("switch", "STAIR-N-W", "S", 1172), ("switch", "STAIR-S", "N", 8258), ("switch", "GY5", "S", 11290),
    ("reader", "NB2", "S", 8390), ("reader", "NB1", "S", 8350), ("reader", "CORE-N2-W", "S", 1160), ("reader", "STAIR-N-W", "N", 1160), ("reader", "COL3", "E", 10330), ("call", "STAIR-S", "S", 8258),
    *[("socket", w, s, at) for w, s, at in (("EXT-W", "E", 3100), ("EXT-W", "E", 11300), ("EXT-W", "E", 15300), ("STAIR-S", "S", 4300), ("STAIR-S", "S", 7500), ("GY12", "N", 5900), ("GY12", "N", 8250), ("GY1", "W", 5310), ("GY2", "W", 5310),
        ("GY3", "W", 5310), ("GY3", "E", 5310), ("COL5", "E", 13735), ("EXT-E2", "W", 19500), ("EXT-E1", "W", 8720), ("GY14", "S", 9400), ("GY14", "N", 9100), ("GY15", "E", 22900), ("COL8", "W", 17078), ("NB7", "E", 22300))]]


def fittings(out):
    """Switches, thermostats, sockets, card readers, the call point: everything stands on a wall that is really there."""
    parts = {}; white, black = "plastic_white", "plastic_black"
    for what, id, side, at in FIT:
        r = pl.WALLS.get(id) or pl.COLUMNS[id]; f = stand(r, side); s = f.s_of((at, at) if side in "NS" and f.a[1] == at else ((at, f.a[1]) if side in "NS" else (f.a[0], at)))
        if not (solid_at(f.at(s - 40, 3)) and solid_at(f.at(s + 40, 3)) and not solid_at(f.at(s - 40, -20)) and not solid_at(f.at(s + 40, -20)) and room_beside(f, s, -100)): raise ValueError(f"{what} on {id} at {at}: no free wall there")
        p = parts.setdefault(what, Part("FIT_" + what.upper(), coll="DETAIL", note="not on the drawing")); g = rng("fit", what, id, side, at); q = lambda w, h, d0, d1, dz=0, ds=0, v=1.: f.box(s + ds - w / 2, s + ds + w / 2, d0, d1, z + dz - h / 2, z + dz + h / 2, skip="K", bevel=v)
        if what == "switch":
            z = SWITCH; n = 3 if id == "GY8" else 2; w = (62 - (n - 1) * 1.2) / n; p.add(white, q(86, 86, -7, 0, v=2.2)); p.add("gap_dark", q(62.6, 62.6, -8, -7, v=.1))
            for i in range(n): p.add(white, q(w, 62, -10 - g.random() * .8, -8, ds=-31 + w / 2 + i * (w + 1.2), v=1.2))
        elif what == "socket":
            z = 300; p.add(white, q(86, 86, -7, 0, v=2.2), q(60, 60, -8.2, -7, v=.6)); p.add(black, *[f.disc(s + a, -8.2, z + b, r_, .4, 12, .05) for a, b, r_ in ((0, 13, 3.6), (-10.5, -7, 2.7), (10.5, -7, 2.7))])
        elif what == "thermostat":
            z = STAT; p.add(white, q(86, 86, -11, 0, v=3)); p.add("glass_black", q(78, 78, -12, -11, v=.5)); p.add("glow_40", *[f.face(s + x + a, s + x + b, z + 3 + c, z + 3 + e, -12.4) for x, on in ((-9, "abged"), (2, "abgcd")) for k, a, b, c, e in SEG if k in on], light="none")
        elif what == "reader": z = READER; p.add(black, q(46, 118, -15, 0, v=4)); p.add("glass_black", q(34, 44, -15.5, -15, dz=26, v=.2)); p.add("glow_exit", f.face(s - 6, s + 6, z - 35, z - 33, -15.4), light="none")
        else:
            z = SWITCH; red = lambda m: m.tint((.52, .022, .018)); p.add(white, red(q(88, 88, -38, 0, v=5))); p.add(white, q(52, 52, -38.8, -38, v=.5)); p.add(black, f.disc(s, -38.8, z, 9, .5, 20, .05), *[f.shape(Polygon([(-7, 0), (7, 0), (0, 8 * k)]), s, z + 15 * k, -38.8, .5, .05) for k in (1, -1)])
    # stainless guards on the outward corners of the service rooms
    guard = Part("FIT_CORNER_GUARDS", coll="DETAIL", note="not on the drawing")
    for rg in boundary():
        for a, b in zip(rg, rg[1:] + rg[:1]):
            if a["room"] == b["room"] and a["room"] in ("SERVICE-NW", "SERVICE-SW", "STORE", "SERVER", "BATTERY-UPS") and a["d"] and b["d"] and a["d"][0] * b["d"][1] - a["d"][1] * b["d"][0] < -.5:
                c, u, v = np.array(b["p"][0], float), np.array(a["d"]), np.array(b["d"])
                if min(math.dist(*a["p"]), math.dist(*b["p"])) > 60: guard.add("steel", sweep([c - u * 45, c, c + v * 45], [(0, 1500), (1.2, 1500), (1.5, 1499.7), (1.5, 64.3), (1.2, 64), (0, 64)], smooth=20))
    # exit signs
    sign = Part("FIT_EXIT_SIGNS", coll="DETAIL", note="not on the drawing")
    for id, side, z in (("D16", "S", 2255), ("D19", "E", 2530), ("D19", "W", 2530), ("D20", "W", 2530), ("D20", "E", 2530)):
        f = stand(pl.DOORS[id]["opening"], side); s = f.L / 2; q = lambda a, b, d0, d1, z0, z1, **k: f.box(s + a, s + b, d0, d1, z + z0, z + z1, **k)
        sign.add("metal_white", q(-153, 153, -26, -4, -78, 78, bevel=2)); sign.add("steel", *[q(a - 6, a + 6, -4, 0, -20, 20, skip="FK", bevel=.5) for a in ((-90, 90) if id == "D16" else (0,))]); sign.add("glow_exit", f.face(s - 149, s + 149, z - 74, z + 74, -27.4), light="none")
        sign.add("glow_exit_white", *[f.shape(c, s, z, -27.4, 1.4, .1) for c in figure()], light="none")
    out += [*parts.values(), guard, sign]


def figure():
    """Running figure and arrow of an exit sign, 300 x 150, origin in the middle."""
    from shapely.geometry import LineString
    limb = lambda pts, w: LineString(pts).buffer(w / 2, 4); man = unary_union([Point(-52, 42).buffer(11, 6), limb([(-60, 24), (-72, -6)], 19), limb([(-58, 27), (-38, 15), (-24, 24)], 8.5), limb([(-63, 27), (-86, 20), (-92, 1)], 8.5), limb([(-70, -8), (-49, -20), (-54, -47)], 11), limb([(-73, -8), (-86, -29), (-112, -31)], 11)])
    arrow = Polygon([(66, 44), (84, 44), (84, 2), (106, 24), (118, 12), (75, -34), (32, 12), (44, 24), (66, 2)]); return [*polys(man), arrow]


# ------------------------------------------------------------------ stone outside
def facade(rings, out):
    """Large stone slabs with open joints, 12 to 40 mm in front of the outer walls. Where a window looks at them they go on above and below this floor (not shown in the plan view)."""
    line = pl.OUTLINE; into = lambda p: line.contains(Point(*p)); p = Part("EXT_STONE", coll="DETAIL", note="not on the drawing"); more = Part("EXT_STONE_RUN", coll="CEILING", note="not on the drawing, hidden in the plan view"); p.step = more.step = 1400; eyes = []
    for w in pl.WINDOWS:
        r = pl.WALLS[w["wall"]]; c = lambda t, o: (t, o) if w["axis"] == "x" else (o, t); j = 1 if w["axis"] == "x" else 0; o = next(v for v in (r[j] - 60, r[j + 2] + 60) if not into(c((w["from"] + w["to"]) / 2, v))); eyes += [c(t, o) for t in np.linspace(w["from"] + 60, w["to"] - 60, 5)]
    for q in (q for rg in rings for q in rg if q["room"] == "OUT" and not q.get("fillet")):
        a, b, d = np.array(q["p"][0], float), np.array(q["p"][-1], float), np.array(q["d"], float); n = np.array([-d[1], d[0]]); L = math.dist(a, b); i = 0 if abs(d[0]) > .5 else 1
        if L < 30: continue
        end = []
        for c, s in ((a, -1), (b, 1)):                       # the wall goes on, ends at an outer corner, or runs into another wall
            on, off = into(c + s * d * 30 - n * 30), into(c + s * d * 30 + n * 30); end.append(-4 if on and not off else -48 if off else (40 if i == 0 else 4))
        s0, s1 = -end[0], L + end[1]; m = max(1, round((s1 - s0) / 1180)); xs = np.linspace(s0, s1, m + 1); hole = []
        for w in pl.WINDOWS:
            if w["wall"] == q["owner"] and (w["axis"] == "x") == (i == 0):
                u, v = sorted(((w["from"] - a[i]) * d[i], (w["to"] - a[i]) * d[i]))
                if v > 0 and u < L: hole.append(sbox(u, w["sill"], v, w["head"]))
        hole = unary_union(hole); near = [a + d * t + n * 45 for t in (L * .1, L * .5, L * .9)]
        seen = any(not line.buffer(-5).intersects(LineString([e, t])) and min(np.dot(np.array(e) - t, n), 1e9) > 0 for e in eyes for t in near)
        for part, rows in ((p, [0, 900, 1700, 2500, 3000]), (more, [-3200, -2400, -1600, -800, 0] if seen else []), (more, [3000, 3800, 4600, 5400] if seen else [])):
            for z0, z1 in zip(rows, rows[1:]):
                for u, v in zip(xs, xs[1:]):
                    for g in polys(sbox(u + (4 if u > s0 else 0), z0 + 4, v - (4 if v < s1 else 0), z1 - 4).difference(hole)):
                        if min(g.bounds[2] - g.bounds[0], g.bounds[3] - g.bounds[1]) > 12: part.add("facade", upright(g, a, b, 0, 28, bevel=1.5 if seen else 0, skip="B" if seen else "BR", back=12).vary(.05, "ext", round(a[0] + d[0] * u), round(a[1] + d[1] * u), z0), light="vx")
        if seen:
            for z0, z1 in ((-3200, 0), (3000, 5400)): more.add("gap_dark", wall(a, b, z0, z1), light="vx")
    top = Part("PLAN_STONE", coll="PLANVIEW"); top.add("plan_top", flat(line.buffer(40, join_style=2).difference(line), 2690), light="none"); out += [p, more, top]


# ------------------------------------------------------------------ plan view
VOIDS = ((11120, 9860, 11780, 10340), (11880, 12760, 12360, 13420), (2700, 14059, 4128, 14280), (5040, 14060, 6020, 14280), (11120, 16100, 11840, 16760), (17853, 16779, 20632, 17263), (11120, 16860, 11780, 17340))      # closed spaces behind panels and round columns: from above one would look into a black hole


def planview(out):
    """Closes the walls when the building is cut at 2690 mm and seen from above."""
    p = Part("PLAN_CAPS", coll="PLANVIEW"); fil = [pl.SOLID.buffer(0)]
    closed = unary_union([sbox(*s["inner"]) for s in pl.SHAFTS.values() if "inner" in s]); lines = unary_union([sbox(*g) for g in pl.GLASS.values()] + [sbox(*d["opening"]) for d in pl.DOORS.values()] + [pl.CURVED, pl.SOLID])
    for k in pl.FILLETS: (cx, cy), r = k["corner"], k["radius"]; sx = 1 if cx == min(q["corner"][0] for q in pl.FILLETS) else -1; o = (cx + sx * r, cy - r); lines = lines.union(sbox(*sorted((cx, cx + sx * r))[:1], cy - r, max(cx, cx + sx * r), cy).difference(Point(*o).buffer(r, 48)))
    solid = lines.buffer(.6, join_style=2).buffer(-.6, join_style=2); inner = closed.buffer(-1, join_style=2); inner = inner.difference(unary_union([sbox(*w) for w in [*pl.WALLS.values(), *pl.COLUMNS.values()]]))
    p.add("plan_top", flat(solid.difference(inner), 2690), light="none"); p.add("plan_lid", flat(inner, 2690), light="none")
    for l in pl.LIFTS.values():  # the shaft round the lift car (car as in reception.py) is closed like the other shafts
        (a, _, b, y), c = l["opening"], sum(l["opening"][::2]) / 2; p.add("plan_lid", flat(sbox(*l["car"]).difference(unary_union([sbox(c - 812, y + 80, c + 812, y + 1491), sbox(a, y, b, y + 89)])), 2690), light="none")
    done = unary_union([solid, inner, *[sbox(*l["car"]).difference(sbox(*l["car"]).intersection(sbox(sum(l["opening"][::2]) / 2 - 812, l["opening"][3] + 80, sum(l["opening"][::2]) / 2 + 812, l["opening"][3] + 1491))) for l in pl.LIFTS.values()]])
    gaps = unary_union([sbox(*r).buffer(24, join_style=2) for r in VOIDS]).difference(done.buffer(.5, join_style=2)); p.add("plan_lid", *[flat(g, 2690) for g in polys(gaps) if g.area > 400], light="none")
    s = Part("PLAN_HEADS", coll="PLANVIEW")
    for m, q in PLAN: s.add(m, q, light="none")
    out += [p, s]


def build():
    LINES.clear(); PLAN.clear(); out = []
    facade(walls(out), out); curve(out)
    for w in pl.WINDOWS: window(w, out)
    for g in pl.GLASS: partition(g, out)
    for d in pl.DOORS: door(d, out)
    closers(out); fittings(out); planview(out)
    return [p for p in out if p.items]
