// All glass of the floor is one drawing command, and its pieces are put in order from far to near anew for every picture. Glass lets through what was drawn before it, so the order is seen:
// sorted by zones, two panes changed places while one walked past, and every zone and kind of glass was a command of its own in the picture, in the floor and in every mirror image.
// A piece = one pane (a flat rectangle, a line in the plan) or one jar or cup (a point in the plan).
import * as THREE from 'three';

const FLAT = .02;   // m, so far beside a line still counts as standing on it
const wrap = a => a - Math.PI * 2 * Math.round(a / (Math.PI * 2));

/** The same attributes for every kind of glass; what a kind does not have is zero. rm.a marks the panes with the satin stripes. */
export function evened(g, striped) {
  const n = g.attributes.position.count, a = g.attributes; if (!a.uv) g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(n * 2), 2));
  for (const k of ['day', 'lamps', 'day1', 'lamps1']) if (!a[k]) { const t = new THREE.BufferAttribute(new Uint32Array(n), 1); t.gpuType = THREE.IntType; g.setAttribute(k, t); }
  const r = a.rm.array.slice(); for (let i = 3; i < r.length; i += 4) r[i] = striped ? 255 : 0; g.setAttribute('rm', new THREE.BufferAttribute(r, 4)); return g;
}

/** Cuts the joined glass into its pieces: what hangs together by its corners within one part. Brings the index into that order. first = where the index of every part begins; parts = [{ c, striped, echo }]; movers = `movers` of the model. */
export function glassPieces(geometry, first, parts, movers, at, step) {
  const { position: P, slot: S } = geometry.attributes, I = geometry.index.array, out = new I.constructor(I.length), list = []; let o = 0;
  parts.forEach((part, n) => {
    const from = first[n], to = first[n + 1] ?? I.length, up = new Map(), spot = new Map(), find = i => { let r = i; while (up.get(r) !== r) r = up.get(r); while (up.get(i) !== r) { const q = up.get(i); up.set(i, r); i = q; } return r; };
    for (let i = from; i < to; i++) { const v = I[i]; if (up.has(v)) continue; up.set(v, v); const k = `${P.getX(v)},${P.getY(v)},${P.getZ(v)}`; if (spot.has(k)) up.set(v, find(spot.get(k))); else spot.set(k, v); }
    for (let i = from; i < to; i += 3) { const r = find(I[i]); up.set(find(I[i + 1]), r); up.set(find(I[i + 2]), r); }
    const groups = new Map(); for (let i = from; i < to; i += 3) { const r = find(I[i]); if (!groups.has(r)) groups.set(r, []); groups.get(r).push(i); }
    for (const tris of groups.values()) {
      const start = o, b = [1e9, 1e9, -1e9, -1e9], points = []; for (const i of tris) for (let k = 0; k < 3; k++) { const v = out[o++] = I[i + k], x = P.getX(v) * step + at[0], z = P.getZ(v) * step + at[2]; points.push([x, z]); b[0] = Math.min(b[0], x); b[1] = Math.min(b[1], z); b[2] = Math.max(b[2], x); b[3] = Math.max(b[3], z); }
      const p0 = points[0], far = (p, q) => Math.hypot(p[0] - q[0], p[1] - q[1]), p1 = points.reduce((a, q) => far(q, p0) > far(a, p0) ? q : a), p2 = points.reduce((a, q) => far(q, p1) > far(a, p1) ? q : a), l = far(p1, p2), nx = (p2[1] - p1[1]) / l, nz = (p1[0] - p2[0]) / l, flat = l > .1 && points.every(q => Math.abs((q[0] - p1[0]) * nx + (q[1] - p1[1]) * nz) < FLAT);
      const c = [(b[0] + b[2]) / 2, (b[1] + b[3]) / 2], mover = Math.floor(S.getX(out[start]) / 64 + 1e-3) - 1, ends = flat ? [p1, p2] : [c, c]; let rect = [b[0] - .01, b[1] - .01, b[2] + .01, b[3] + .01];
      if (mover >= 0) { const m = movers[mover].box, r = Math.hypot(m[3] - m[0], m[5] - m[2]); rect = [m[0] - r, m[2] - r, m[3] + r, m[5] + r]; }   // wherever the leaf stands
      list.push({ n: list.length, range: [start, o - start], rects: [rect], mover, flat, striped: part.striped, echo: part.echo, shut: ends, r: Math.hypot(b[2] - b[0], b[3] - b[1]) / 2, ...line(ends) });
    }
  });
  geometry.index.array.set(out); geometry.index.needsUpdate = true; return list;
}
const line = ([[ax, az], [bx, bz]]) => { const l = Math.hypot(bx - ax, bz - az) || 1, nx = (bz - az) / l, nz = (ax - bx) / l; return { ax, az, bx, bz, nx, nz, d: nx * ax + nz * az }; };

/** A door leaf stands at this matrix. */
export function glassMoved(list, mover, e) { for (const p of list) if (p.mover === mover) Object.assign(p, line(p.shut.map(([x, z]) => [e[0] * x + e[8] * z + e[12], e[2] * x + e[10] * z + e[14]]))); }

/** 1: piece a stands before pane b for an eye at x, z; -1: behind it; 0: in the same plane, or b cuts a */
function against(a, b, x, z) {
  const s = b.nx * x + b.nz * z - b.d < 0 ? -1 : 1, p = (b.nx * a.ax + b.nz * a.az - b.d) * s, q = (b.nx * a.bx + b.nz * a.bz - b.d) * s, lo = Math.min(p, q), hi = Math.max(p, q);
  return lo > -FLAT ? hi < FLAT ? 2 : 1 : hi < FLAT ? -1 : 0;
}
const before = (a, b, x, z) => { if (!a.flat && !b.flat) return b.mid - a.mid || b.n - a.n; const q = b.flat ? against(a, b, x, z) : 0; if (q) return q === 2 ? 0 : q; return a.flat ? -(against(b, a, x, z) % 2) : 0; };

/** From far to near: no piece is drawn before one that it hides. Panes are upright, so the plan decides, from every height. */
export function farToNear(list, x, z) {
  for (const p of list) {
    const ux = p.bx - p.ax, uz = p.bz - p.az, l = ux * ux + uz * uz, t = l ? Math.min(1, Math.max(0, ((x - p.ax) * ux + (z - p.az) * uz) / l)) : 0; p.near = Math.hypot(p.ax + ux * t - x, p.az + uz * t - z); p.mid = Math.hypot((p.ax + p.bx) / 2 - x, (p.az + p.bz) / 2 - z);
    const a = Math.atan2(p.az - z, p.ax - x), w = p.flat ? wrap(Math.atan2(p.bz - z, p.bx - x) - a) : 0; p.way = a + w / 2; p.half = p.flat ? Math.abs(w) / 2 : Math.asin(Math.min(1, p.r / Math.max(p.mid, 1e-3)));
  }
  list.sort((a, b) => b.near - a.near || a.n - b.n); const seen = new Uint8Array(list.length), out = [];
  const take = i => { seen[i] = 1; const a = list[i]; for (let j = 0; j < list.length; j++) { const b = list[j]; if (!seen[j] && Math.abs(wrap(a.way - b.way)) < a.half + b.half && before(a, b, x, z) > 0) take(j); } out.push(a); };
  for (let i = 0; i < list.length; i++) if (!seen[i]) take(i); return out;
}
