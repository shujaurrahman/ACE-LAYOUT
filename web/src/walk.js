// Where a body may go on the plan: collision, natural ways, reach. No three.js and no DOM in here, it also runs in Node.
// A body is an upright disc of `plan.radius`. What it cannot pass is a list of line pieces (ax, az, bx, bz): solids, door frames, lift cars, and the leaves where they stand.

const BODY = 1.8;                                  // what begins higher than this stops nobody
const SUB = .04;                                   // longest piece of a step: much shorter than the radius, so nothing can be jumped over
const SKIN = 2e-4;                                 // pushed out this much further than the radius, so that rounding never counts as a hit
const CELL = .25, NEAR = .5;                       // index: every cell knows all pieces within NEAR of it
const GRID = .1, FAR = .6;                         // grid for finding ways; distances above FAR do not matter there
const AWAY = .45;                                  // a way keeps this distance from things (centre of the body) where there is room
const GAP = .004;                                  // between a door leaf and its frame (model/plan.py)
// Lift as built in model/reception.py: 50 mm frame on each side, leaves 7 mm behind the wall and 26 mm thick, car 89 mm behind the wall, 1.56 m wide between the panels, 1.32 m deep up to the hand rail
const LIFT = { frame: .05, at: .007, t: .026, car: .089, half: .78, deep: 1.32, seam: .0015 };

const clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export function inside(ring, x, z) {
  let c = false;
  for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) {
    const a = ring[i], b = ring[j]; if (a[1] > z !== b[1] > z && x < (b[0] - a[0]) * (z - a[1]) / (b[1] - a[1]) + a[0]) c = !c;
  }
  return c;
}

/** Room or area at a point: { id, name, ring | rect } or null. Rooms first, then the smallest area (web/ENGINE.md). */
export function roomAt(plan, x, z) {
  return plan.rooms.find(r => inside(r.ring, x, z)) || plan.areas.find(({ rect: r }) => x >= r[0] && x <= r[2] && z >= r[1] && z <= r[3]) || null;
}

/** Corners of a door leaf at `open` 0…1. It turns 90° about its hinge; its thickness lies away from `open` when shut, towards `shut` when open. */
export function leafRing({ hinge: [x, z], shut: s, open: o, w, t }, open) {
  const a = open * Math.PI / 2, c = Math.cos(a), k = Math.sin(a), ux = (s[0] * c + o[0] * k) * w, uz = (s[1] * c + o[1] * k) * w, nx = (s[0] * k - o[0] * c) * t, nz = (s[1] * k - o[1] * c) * t;
  return [[x, z], [x + ux, z + uz], [x + ux + nx, z + uz + nz], [x + nx, z + nz]];
}

const rect = (x0, z0, x1, z1) => [[x0, z0], [x1, z0], [x1, z1], [x0, z1]];
const pieces = rings => Float64Array.from(rings.flatMap(r => r.flatMap((a, i) => { const b = r[(i + 1) % r.length]; return [a[0], a[1], b[0], b[1]]; })));
const boxOf = (pts, d = 0) => pts.reduce((b, [x, z]) => [Math.min(b[0], x - d), Math.min(b[1], z - d), Math.max(b[2], x + d), Math.max(b[3], z + d)], [Infinity, Infinity, -Infinity, -Infinity]);

/** Everything that stops a body, ready for quick questions. */
export function buildWorld(plan) {
  const r = plan.radius, rings = plan.solids.filter(s => s.y0 < BODY).map(s => s.ring), doors = [];
  const mover = (id, rest, leaves, sweep) => {                      // leaves(open) → rings. The last answer is kept: a door stands still most of the time
    let at = -1, segs; doors.push({ id, rest, leaves, box: boxOf(sweep, r + .01), segs: open => open === at ? segs : segs = pieces(leaves(at = open)) });
  };
  for (const d of plan.doors) {
    const [x0, z0, x1, z1] = d.opening, l = d.leaves[0], alongX = Math.abs(l.shut[0]) > .5, k = alongX ? 0 : 1;
    const j = Math.min(Math.abs(l.hinge[k] - d.opening[k]), Math.abs(l.hinge[k] - d.opening[k + 2])) - GAP;      // the frame stands between opening and leaf
    rings.push(...alongX ? [rect(x0, z0, x0 + j, z1), rect(x1 - j, z0, x1, z1)] : [rect(x0, z0, x1, z0 + j), rect(x0, z1 - j, x1, z1)]);
    mover(d.id, d.rest, open => d.leaves.map(l => leafRing(l, open)), d.leaves.flatMap(l => [0, .25, .5, .75, 1].flatMap(o => leafRing({ ...l, w: l.w * 1.03 }, o))));
  }
  for (const l of plan.lifts) {
    const [x0, z0, x1, z1] = l.opening, [X0, Z0, X1, Z1] = l.car, c = (x0 + x1) / 2, a = x0 + LIFT.frame, b = x1 - LIFT.frame, f = z1 + LIFT.car, u = c - LIFT.half, v = c + LIFT.half, e = f + LIFT.deep;
    rings.push(rect(x0, z0, a, z1), rect(b, z0, x1, z1), rect(X0, Z0, u, Z1), rect(v, Z0, X1, Z1), rect(u, e, v, Z1), rect(u, z1, a, f), rect(b, z1, v, f));
    const leaves = open => { const s = (b - a) / 2 * open, p = z1 + LIFT.at, q = p + LIFT.t; return [rect(a - .02 - s, p, c - LIFT.seam - s, q), rect(c + LIFT.seam + s, p, b + .02 + s, q)]; };
    mover(l.id, l.rest, leaves, [...leaves(0), ...leaves(1)].flat());
  }
  const segs = pieces(rings), polys = rings.map(ring => ({ ring, box: boxOf(ring) })), [bx, bz, ex, ez] = boxOf([[plan.bounds[0], plan.bounds[1]], [plan.bounds[2], plan.bounds[3]]], .5);
  const nx = Math.ceil((ex - bx) / CELL), nz = Math.ceil((ez - bz) / CELL), index = Array.from({ length: nx * nz }, () => []);
  for (let i = 0; i < segs.length; i += 4) {
    const cell = (v, o, n) => clamp(Math.floor((v - o) / CELL), 0, n - 1);
    const i0 = cell(Math.min(segs[i], segs[i + 2]) - NEAR, bx, nx), i1 = cell(Math.max(segs[i], segs[i + 2]) + NEAR, bx, nx), k0 = cell(Math.min(segs[i + 1], segs[i + 3]) - NEAR, bz, nz), k1 = cell(Math.max(segs[i + 1], segs[i + 3]) + NEAR, bz, nz);
    for (let k = k0; k <= k1; k++) for (let j = i0; j <= i1; j++) index[k * nx + j].push(i);
  }
  const walls = pieces(plan.solids.filter(s => s.y0 < BODY && /wall|glass|shaft/.test(s.kind)).map(s => s.ring));      // what parts one space from the next
  return { plan, r, segs, walls, polys, doors, bx, bz, nx, nz, index };
}

// Distance from a point to piece i; the nearest point on it is left in qx, qz
let qx = 0, qz = 0;
function dist(s, i, x, z) {
  const ax = s[i], az = s[i + 1], ex = s[i + 2] - ax, ez = s[i + 3] - az, t = clamp(((x - ax) * ex + (z - az) * ez) / (ex * ex + ez * ez || 1), 0, 1);
  qx = ax + ex * t; qz = az + ez * t; return Math.sqrt((x - qx) ** 2 + (z - qz) ** 2);
}
const NONE = [];

/** Distance from a point to a ring, 0 inside. */
export function away(ring, x, z) {
  if (inside(ring, x, z)) return 0;
  return ring.reduce((d, a, i) => Math.min(d, dist([...a, ...ring[(i + 1) % ring.length]], 0, x, z)), Infinity);
}

export class Walker {
  constructor(world) { this.world = world; }

  near(x, z) { const w = this.world, i = Math.floor((x - w.bx) / CELL), k = Math.floor((z - w.bz) / CELL); return i < 0 || k < 0 || i >= w.nx || k >= w.nz ? NONE : w.index[k * w.nx + i]; }

  /** Pushes a place out of everything nearer than the radius, result in this.x, this.z. false = there is no room. */
  settle(x, z, doors, rounds = 24) {
    const { segs, r, doors: movers } = this.world, keep = r + SKIN;
    for (let n = 0; n < rounds; n++) {
      let pushed = false;
      const out = (s, i) => { const d = dist(s, i, x, z); if (d < r) { pushed = true; if (d > 1e-9) { x = qx + (x - qx) * keep / d; z = qz + (z - qz) * keep / d; } } };
      const list = this.near(x, z); for (let i = 0; i < list.length; i++) out(segs, list[i]);
      for (const m of movers) if (x > m.box[0] && x < m.box[2] && z > m.box[1] && z < m.box[3]) { const s = m.segs(doors?.[m.id] ?? m.rest); for (let i = 0; i < s.length; i += 4) out(s, i); }
      if (!pushed) { this.x = x; this.z = z; return true; }
    }
    return false;
  }

  /**
   * Moves a body by (dx, dz); it slides along what is in the way. Returns the new place { x, z, hit }, the pose itself stays as it is.
   * trail: optional list, receives every place on the way (the test checks them with its own code).
   */
  step(pose, dx, dz, doors, trail) {
    let { x, z } = pose, hit = false; const n = Math.max(1, Math.ceil(Math.hypot(dx, dz) / SUB)); dx /= n; dz /= n;
    if (this.clearance(x, z, doors) < this.world.r - 1e-6) {                  // a leaf was moved against the body: first get clear of it, but never through a wall
      if (!this.settle(x, z, doors) || this.crosses(x, z, this.x, this.z)) return { x, z, hit: true };
      hit = true; x = this.x; z = this.z; trail?.push([x, z]);
    }
    for (let i = 0; i < n; i++) {
      if (!this.settle(x + dx, z + dz, doors) || Math.abs(this.x - x) + Math.abs(this.z - z) > 4 * SUB) { hit = true; break; }      // no room there: stay
      if (Math.abs(this.x - x - dx) + Math.abs(this.z - z - dz) > 1e-6) hit = true;
      x = this.x; z = this.z; trail?.push([x, z]);
    }
    return { x, z, hit };
  }

  /** Does the straight line from a to b cut a fixed obstacle? */
  crosses(ax, az, bx, bz, s = this.world.segs) {
    const side = (px, pz, qx, qz, x, z) => (qx - px) * (z - pz) - (qz - pz) * (x - px);
    for (let i = 0; i < s.length; i += 4) if (side(ax, az, bx, bz, s[i], s[i + 1]) * side(ax, az, bx, bz, s[i + 2], s[i + 3]) < 0 && side(s[i], s[i + 1], s[i + 2], s[i + 3], ax, az) * side(s[i], s[i + 1], s[i + 2], s[i + 3], bx, bz) < 0) return true;
    return false;
  }

  /** Distance from a point to the nearest obstacle, below 0 inside a solid. */
  clearance(x, z, doors) {
    const { segs, polys, doors: movers } = this.world, list = this.near(x, z); let best = Infinity;
    for (let i = 0; i < list.length; i++) best = Math.min(best, dist(segs, list[i], x, z));
    if (best > NEAR) for (let i = 0; i < segs.length; i += 4) best = Math.min(best, dist(segs, i, x, z));
    for (const m of movers) if (x > m.box[0] - best && x < m.box[2] + best && z > m.box[1] - best && z < m.box[3] + best) { const s = m.segs(doors?.[m.id] ?? m.rest); for (let i = 0; i < s.length; i += 4) best = Math.min(best, dist(s, i, x, z)); }
    for (const { ring, box: b } of polys) if (x > b[0] && x < b[2] && z > b[1] && z < b[3] && inside(ring, x, z)) return -best;
    return best;
  }

  /** Distance to the nearest obstacle for every grid cell, up to FAR, −1 inside solids. The fixed part is made once, the leaves come on top. */
  field(doors) {
    const w = this.world, g = this.grid ||= (() => { const [x0, z0, x1, z1] = w.plan.bounds; return { x0, z0, nx: Math.ceil((x1 - x0) / GRID), nz: Math.ceil((z1 - z0) / GRID) }; })();
    const span = (a, b, o, n) => [Math.max(0, Math.ceil((a - o) / GRID - .5)), Math.min(n - 1, Math.floor((b - o) / GRID - .5))];
    const spread = (f, s) => {
      for (let i = 0; i < s.length; i += 4) {
        const [i0, i1] = span(Math.min(s[i], s[i + 2]) - FAR, Math.max(s[i], s[i + 2]) + FAR, g.x0, g.nx), [k0, k1] = span(Math.min(s[i + 1], s[i + 3]) - FAR, Math.max(s[i + 1], s[i + 3]) + FAR, g.z0, g.nz);
        for (let k = k0; k <= k1; k++) for (let j = i0; j <= i1; j++) { const d = dist(s, i, g.x0 + (j + .5) * GRID, g.z0 + (k + .5) * GRID), c = k * g.nx + j; if (d < f[c]) f[c] = d; }
      }
    };
    if (!this.fixed) {
      const f = this.fixed = new Float32Array(g.nx * g.nz).fill(FAR); spread(f, w.segs);
      for (const { ring, box: b } of w.polys) {
        const [i0, i1] = span(b[0], b[2], g.x0, g.nx), [k0, k1] = span(b[1], b[3], g.z0, g.nz);
        for (let k = k0; k <= k1; k++) for (let j = i0; j <= i1; j++) if (inside(ring, g.x0 + (j + .5) * GRID, g.z0 + (k + .5) * GRID)) f[k * g.nx + j] = -1;
      }
    }
    const f = this.fixed.slice(); for (const m of w.doors) spread(f, m.segs(doors?.[m.id] ?? m.rest));
    return f;
  }

  /**
   * A natural way for a body: around the furniture, straight where it can be, round corners, in the middle of doors.
   * Returns [{ x, z }, …] about 10 cm apart, beginning at `from`. It ends at `to`, or at the nearest place on the same side of the walls (up to 2 m
   * away) if a body cannot stand there. null = no way.
   */
  path(from, to, doors) {
    const f = this.field(doors), { x0, z0, nx, nz } = this.grid, r = this.world.r, OPEN = r + .01, N = nx * nz;
    const col = x => clamp(Math.floor((x - x0) / GRID), 0, nx - 1), row = z => clamp(Math.floor((z - z0) / GRID), 0, nz - 1), X = c => x0 + (c % nx + .5) * GRID, Z = c => z0 + (Math.floor(c / nx) + .5) * GRID;
    let start = -1, best = .4;                                                 // the nearest open cell that can be seen from where the body stands
    for (let k = row(from.z) - 3; k <= row(from.z) + 3; k++) for (let j = col(from.x) - 3; j <= col(from.x) + 3; j++) {
      const c = k * nx + j; if (j < 0 || k < 0 || j >= nx || k >= nz || f[c] < OPEN) continue;
      const d = Math.hypot(X(c) - from.x, Z(c) - from.z); if (d < best && !this.crosses(from.x, from.z, X(c), Z(c))) { best = d; start = c; }
    }
    if (start < 0) return null;

    // A*: a cell near an obstacle costs more, so the way keeps away from things where there is room
    const cost = new Float32Array(N).fill(Infinity), came = new Int32Array(N).fill(-1), done = new Uint8Array(N), goal = row(to.z) * nx + col(to.x), gx = goal % nx, gz = Math.floor(goal / nx), heap = new Heap();
    const price = c => f[c] >= .5 ? 1 : 1 + 5 * ((.5 - f[c]) / (.5 - r)) ** 2, rest = c => { const a = Math.abs(c % nx - gx), b = Math.abs(Math.floor(c / nx) - gz); return Math.max(a, b) + .4142 * Math.min(a, b); };
    cost[start] = 0; heap.push(start, rest(start));
    while (heap.size) {
      const c = heap.pop(); if (done[c]) continue; done[c] = 1; if (c === goal) break;
      const j = c % nx, k = Math.floor(c / nx);
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const u = j + a, v = k + b, n = v * nx + u; if (!a && !b || u < 0 || v < 0 || u >= nx || v >= nz || done[n] || f[n] < OPEN) continue;
        const w = cost[c] + (a && b ? 1.4142 : 1) * (price(c) + price(n)) / 2; if (w < cost[n]) { cost[n] = w; came[n] = c; heap.push(n, w + rest(n)); }
      }
    }
    let end = goal, exact = done[goal] && this.clearance(to.x, to.z, doors) >= OPEN;
    if (!done[goal]) {                                                         // nobody can stand there: the nearest place without a wall or a shut door in between
      const near = [], parts = [this.world.walls, ...this.world.doors.map(m => [m, doors?.[m.id] ?? m.rest]).filter(([, open]) => open < .5).map(([m, open]) => m.segs(open))];
      for (let c = 0; c < N; c++) if (done[c]) { const d = Math.hypot(X(c) - to.x, Z(c) - to.z); if (d < 2) near.push([d, c]); }
      end = near.sort((a, b) => a[0] - b[0]).find(([, c]) => !parts.some(s => this.crosses(to.x, to.z, X(c), Z(c), s)))?.[1]; if (end == null) return null;
    }
    const cells = []; for (let c = end; c >= 0; c = came[c]) cells.push(c); cells.reverse();
    const way = [{ x: from.x, z: from.z }, ...cells.map(c => ({ x: X(c), z: Z(c) }))]; if (exact) way.push({ x: to.x, z: to.z });

    // Pull it straight: leave out corners as long as the straight line keeps the distance the way had there
    const at = (x, z) => {                                                     // distance between the cell centres, blended
      const u = clamp((x - x0) / GRID - .5, 0, nx - 1.001), v = clamp((z - z0) / GRID - .5, 0, nz - 1.001), i = Math.floor(u), k = Math.floor(v), a = u - i, b = v - k, c = k * nx + i;
      return (f[c] * (1 - a) + f[c + 1] * a) * (1 - b) + (f[c + nx] * (1 - a) + f[c + nx + 1] * a) * b;
    };
    const room = way.map(p => at(p.x, p.z)), clear = (a, b, need) => { const n = Math.ceil(Math.hypot(b.x - a.x, b.z - a.z) / .05); for (let i = 1; i < n; i++) if (at(a.x + (b.x - a.x) * i / n, a.z + (b.z - a.z) * i / n) < need) return false; return true; };
    const line = [way[0]];
    for (let i = 0; i < way.length - 1;) {
      let last = i + 1, need = Math.min(AWAY, room[i], room[i + 1]);
      for (let j = i + 2; j < way.length && j - last < 40; j++) { need = Math.min(need, room[j]); if (clear(way[i], way[j], need - .01)) last = j; }
      line.push(way[last]); i = last;
    }

    // Round the corners: every point is drawn between its neighbours and away from things that are too near, like a rubber band
    const pts = [line[0]];
    for (let i = 1; i < line.length; i++) { const a = line[i - 1], b = line[i], n = Math.max(1, Math.round(Math.hypot(b.x - a.x, b.z - a.z) / .1)); for (let k = 1; k <= n; k++) pts.push({ x: a.x + (b.x - a.x) * k / n, z: a.z + (b.z - a.z) * k / n }); }
    for (let round = 0; round < 80; round++) for (let i = 1; i < pts.length - 1; i++) {
      const p = pts[i], a = pts[i - 1], b = pts[i + 1], was = at(p.x, p.z); let x = p.x + ((a.x + b.x) / 2 - p.x) * .7, z = p.z + ((a.z + b.z) / 2 - p.z) * .7;
      if (was < AWAY) { const gx = at(p.x + .05, p.z) - at(p.x - .05, p.z), gz = at(p.x, p.z + .05) - at(p.x, p.z - .05), g = Math.hypot(gx, gz); if (g > .02) { x += gx / g * (AWAY - was) * .12; z += gz / g * (AWAY - was) * .12; } }
      const now = at(x, z); if (now >= OPEN + .01 || now >= was) { p.x = x; p.z = z; }
    }
    for (const p of pts.slice(1, -1)) if (this.settle(p.x, p.z, doors) && Math.hypot(this.x - p.x, this.z - p.z) < .1) { p.x = this.x; p.z = this.z; }
    return pts;
  }

  /**
   * Every cell a body can get to from a place, found with its own step() and nothing else. Each cell keeps the exact place where it was entered.
   * Returns { cell, x0, z0, nx, nz, seen: Uint8Array, places: [[x, z], …], has(x, z) }.
   */
  reach(from, doors, cell = GRID) {
    const [x0, z0, x1, z1] = this.world.plan.bounds, nx = Math.ceil((x1 - x0) / cell), nz = Math.ceil((z1 - z0) / cell), seen = new Uint8Array(nx * nz);
    const id = (x, z) => { const i = Math.floor((x - x0) / cell), k = Math.floor((z - z0) / cell); return i < 0 || k < 0 || i >= nx || k >= nz ? -1 : k * nx + i; };
    const places = [[from.x, from.z]]; seen[id(from.x, from.z)] = 1;
    for (let n = 0; n < places.length; n++) {
      const [x, z] = places[n], c = id(x, z), j = c % nx, k = Math.floor(c / nx);
      for (let b = -1; b <= 1; b++) for (let a = -1; a <= 1; a++) {
        const u = j + a, v = k + b, t = v * nx + u; if (u < 0 || v < 0 || u >= nx || v >= nz || seen[t]) continue;
        const p = this.step({ x, z }, x0 + (u + .5) * cell - x, z0 + (v + .5) * cell - z, doors); if (id(p.x, p.z) === t) { seen[t] = 1; places.push([p.x, p.z]); }
      }
    }
    return { cell, x0, z0, nx, nz, seen, places, has: (x, z) => { const c = id(x, z); return c >= 0 && !!seen[c]; } };
  }
}

// Smallest key first
class Heap {
  k = []; v = []; get size() { return this.k.length; }
  push(v, k) { const K = this.k, V = this.v; let i = K.length; while (i) { const p = (i - 1) >> 1; if (K[p] <= k) break; K[i] = K[p]; V[i] = V[p]; i = p; } K[i] = k; V[i] = v; }
  pop() {
    const K = this.k, V = this.v, top = V[0], k = K.pop(), v = V.pop(), n = K.length;
    if (n) { let i = 0; for (;;) { let c = 2 * i + 1; if (c >= n) break; if (c + 1 < n && K[c + 1] < K[c]) c++; if (K[c] >= k) break; K[i] = K[c]; V[i] = V[c]; i = c; } K[i] = k; V[i] = v; }
    return top;
  }
}
