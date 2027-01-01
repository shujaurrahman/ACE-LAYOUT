// Checks walk.js and tour.js against the plan data: node web/tests/walk.test.mjs
// All geometry that judges is written anew in this file and uses nothing of walk.js, so that a mistake over there cannot hide itself.
import { readFileSync } from 'node:fs';
import { buildWorld, Walker } from '../src/walk.js';
import { Tour } from '../src/tour.js';

const read = f => readFileSync(new URL(`../data/${f}`, import.meta.url)), P = JSON.parse(read('plan.json')), file = read(P.tour.file), route = new Float32Array(file.buffer.slice(file.byteOffset, file.byteOffset + file.byteLength));
const R = P.radius, TOL = .001, GRID = .1, TAU = Math.PI * 2, mm = v => v.toFixed(3), pct = v => `${Math.round(v * 100)} %`;
let failed = 0; const say = (name, ok, text) => { if (!ok) failed++; console.log(`${ok ? 'PASS' : 'FAIL'}  ${name}: ${text}`); }, note = text => console.log(`      ${text}`);
let seed = 20270101; const random = () => { seed = seed + 0x6D2B79F5 | 0; let t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; };

// ---------- the judge ----------
const cross = (ax, az, bx, bz) => ax * bz - az * bx;
function toPiece(px, pz, ax, az, bx, bz) {                                     // point to line piece: beside it the height of the triangle, else the nearer end
  const l2 = (bx - ax) ** 2 + (bz - az) ** 2, along = (px - ax) * (bx - ax) + (pz - az) * (bz - az);
  if (along > 0 && along < l2) return Math.abs(cross(bx - ax, bz - az, px - ax, pz - az)) / Math.sqrt(l2);
  return Math.min(Math.hypot(px - ax, pz - az), Math.hypot(px - bx, pz - bz));
}
function meet(ax, az, bx, bz, cx, cz, dx, dz) {                                // do two line pieces cut each other?
  const n = cross(bx - ax, bz - az, dx - cx, dz - cz); if (Math.abs(n) < 1e-14) return false;
  const t = cross(cx - ax, cz - az, dx - cx, dz - cz) / n, u = cross(cx - ax, cz - az, bx - ax, bz - az) / n; return t >= 0 && t <= 1 && u >= 0 && u <= 1;
}
const within = (ring, x, z) => { let turn = 0; ring.forEach(([ax, az], i) => { const [bx, bz] = ring[(i + 1) % ring.length]; turn += Math.atan2(cross(ax - x, az - z, bx - x, bz - z), (ax - x) * (bx - x) + (az - z) * (bz - z)); }); return Math.abs(turn) > Math.PI; };      // winding number
const thing = (id, ring) => ({ id, ring, box: [Math.min(...ring.map(p => p[0])), Math.min(...ring.map(p => p[1])), Math.max(...ring.map(p => p[0])), Math.max(...ring.map(p => p[1]))] });
const block = (id, x0, z0, x1, z1) => thing(id, [[x0, z0], [x1, z0], [x1, z1], [x0, z1]]);

const solids = P.solids.filter(s => s.y0 < 1.8).map(s => thing(s.id, s.ring));
// A leaf by its angle: from `shut` to `open` it turns a quarter; its thickness lies a quarter behind it
const leafAt = (d, l, open) => { const a0 = Math.atan2(l.shut[1], l.shut[0]), turn = Math.round(Math.sin(Math.atan2(l.open[1], l.open[0]) - a0)) * Math.PI / 2, a = a0 + turn * open, u = [Math.cos(a), Math.sin(a)], n = [Math.cos(a - turn), Math.sin(a - turn)], [x, z] = l.hinge; return thing(`${d.id} leaf`, [[x, z], [x + u[0] * l.w, z + u[1] * l.w], [x + u[0] * l.w + n[0] * l.t, z + u[1] * l.w + n[1] * l.t], [x + n[0] * l.t, z + n[1] * l.t]]); };
// Frames beside the leaves: what is left of the opening
const frames = P.doors.flatMap(d => { const [x0, z0, x1, z1] = d.opening, long = x1 - x0 > z1 - z0, free = d.leaves.reduce((s, l) => s + l.w, 0), j = ((long ? x1 - x0 : z1 - z0) - free) / 2 - (d.leaves.length > 1 ? .006 : .004); return long ? [block(`${d.id} frame`, x0, z0, x0 + j, z1), block(`${d.id} frame`, x1 - j, z0, x1, z1)] : [block(`${d.id} frame`, x0, z0, x1, z0 + j), block(`${d.id} frame`, x0, z1 - j, x1, z1)]; });
// Lift: the drawing only gives the shaft. Car 1.56 × 1.32 m, 89 mm behind the wall, leaves 7 to 33 mm behind it (model/reception.py)
const cars = P.lifts.flatMap(({ id, opening: [x0, , x1, z1], car: c }) => { const m = (x0 + x1) / 2, f = z1 + .089; return [block(`${id} car`, c[0], c[1], m - .78, c[3]), block(`${id} car`, m + .78, c[1], c[2], c[3]), block(`${id} car`, m - .78, f + 1.32, m + .78, c[3]), block(`${id} frame`, x0, z1 - .1, x0 + .05, z1), block(`${id} frame`, x1 - .05, z1 - .1, x1, z1)]; });
const liftLeaf = ({ id, opening: [x0, , x1, z1] }, open) => { const m = (x0 + x1) / 2, s = open * (x1 - x0 - .1) / 2; return [block(`${id} leaf`, x0 + .05 - s, z1 + .007, m - .002 - s, z1 + .033), block(`${id} leaf`, m + .002 + s, z1 + .007, x1 - .05 + s, z1 + .033)]; };
const leaves = doors => [...P.doors.flatMap(d => d.leaves.map(l => leafAt(d, l, doors[d.id]))), ...P.lifts.flatMap(l => liftLeaf(l, doors[l.id]))];

/** Smallest distance from a point to the things in a list; `limit`: further away does not matter. Inside a thing it is below 0. */
function gap(things, x, z, limit = Infinity) {
  let best = limit, id = null;
  for (const t of things) {
    const b = t.box, far = Math.hypot(Math.max(b[0] - x, 0, x - b[2]), Math.max(b[1] - z, 0, z - b[3])); if (far >= best) continue;
    const r = t.ring; let d = Infinity; for (let i = 0; i < r.length; i++) { const p = r[i], q = r[(i + 1) % r.length]; d = Math.min(d, toPiece(x, z, p[0], p[1], q[0], q[1])); }
    if (!far && within(r, x, z)) d = -d; if (d < best) { best = d; id = t.id; }
  }
  return { d: best, id };
}
/** Outlines that a line piece cuts. */
const cut = (things, ax, az, bx, bz) => things.find(({ box: b, ring: r }) => Math.max(ax, bx) >= b[0] && Math.min(ax, bx) <= b[2] && Math.max(az, bz) >= b[1] && Math.min(az, bz) <= b[3] && r.some((p, i) => { const q = r[(i + 1) % r.length]; return meet(ax, az, bx, bz, p[0], p[1], q[0], q[1]); }));

const all = v => Object.fromEntries([...P.doors, ...P.lifts].map(d => [d.id, v])), OPEN = all(1), SHUT = all(0), REST = Object.fromEntries([...P.doors, ...P.lifts].map(d => [d.id, d.rest]));
const things = doors => [...solids, ...frames, ...cars, ...leaves(doors)], open = things(OPEN), shut = things(SHUT), rest = things(REST);
const roomOf = (x, z) => P.rooms.find(r => within(r.ring, x, z))?.id, inRect = ([x0, z0, x1, z1], x, z) => x >= x0 && x <= x1 && z >= z0 && z <= z1;

// All grid cells on which a body can stand (centre of the cell), with the room or area
const [X0, Z0, X1, Z1] = P.bounds, cells = [];
for (let z = Z0 + GRID / 2; z < Z1; z += GRID) for (let x = X0 + GRID / 2; x < X1; x += GRID) { const room = roomOf(x, z), car = P.lifts.find(l => inRect(l.car, x, z)); if (room || car || P.areas.some(a => inRect(a.rect, x, z))) cells.push({ x, z, room, car: car?.id, open: gap(open, x, z, .7).d, shut: gap(shut, x, z, .7).d }); }

const walker = new Walker(buildWorld(P)), [sx, sz] = P.start;
console.log(`${P.rooms.length} rooms, ${P.areas.length} areas, ${solids.length} solids, ${P.doors.length} doors, ${P.lifts.length} lifts, body radius ${R} m, ${cells.length} grid cells of ${GRID * 100} cm`);

// ---------- a) everything can be reached ----------
const flood = walker.reach({ x: sx, z: sz }, OPEN, GRID);
{
  const MAY = ['REPRO', 'BOOTHS'], share = list => { const free = list.filter(c => c.open >= R); return { free: free.length, got: free.filter(c => flood.has(c.x, c.z)).length, any: list.filter(c => flood.has(c.x, c.z)).length }; };
  const line = ([id, s]) => `${id} ${s.free ? pct(s.got / s.free) : 'full'}${s.any ? '' : ' (not reached)'}`;
  const rooms = P.rooms.map(r => [r.id, share(cells.filter(c => c.room === r.id))]), areas = P.areas.map(a => [a.id, share(cells.filter(c => !c.room && inRect(a.rect, c.x, c.z)))]), lifts = P.lifts.map(l => [l.id, share(cells.filter(c => c.car === l.id))]);
  const missing = [...rooms, ...areas, ...lifts].filter(([id, s]) => !s.any && !MAY.includes(id)).map(([id]) => id), sum = cells.filter(c => c.open >= R), got = sum.filter(c => flood.has(c.x, c.z)).length;
  const enter = P.rooms.filter(r => !flood.has(r.enter[0], r.enter[1])).map(r => r.id);
  say('a) reach, all doors open', !missing.length && !enter.length, `${rooms.filter(r => r[1].any).length} of ${rooms.length} rooms, ${areas.filter(a => a[1].any).length} of ${areas.length} areas, ${lifts.filter(l => l[1].any).length} of ${lifts.length} lift cars, ${pct(got / sum.length)} of ${sum.length} free cells${missing.length ? `, missing: ${missing}` : ''}${enter.length ? `, enter place not reached: ${enter}` : ''}`);
  note(`rooms: ${rooms.map(line).join(', ')}`); note(`areas: ${areas.map(line).join(', ')}`); note(`lift cars: ${lifts.map(line).join(', ')}`);
}

// ---------- c) shut doors hold ---------- (before b, which uses these places)
const behind = [];
{
  const hall = id => !id || id === 'CAFETERIA' ? 'open floor' : id, spaces = [...new Set(P.rooms.map(r => hall(r.id))), 'open floor'].filter((s, i, a) => a.indexOf(s) === i), out = []; let floods = 0, count = 0;
  for (const s of spaces) {                                                    // from every free pocket of a room, not only from one point
    const mine = cells.filter(c => !c.car && hall(c.room) === s && c.shut >= R + .002).sort((a, b) => b.shut - a.shut), done = [];
    for (const c of mine) {
      if (done.some(f => f.has(c.x, c.z))) continue; const f = walker.reach(c, SHUT, GRID); done.push(f); floods++; count += f.places.length;
      for (const [x, z] of f.places) if (hall(roomOf(x, z)) !== s) out.push(`${s} → ${roomOf(x, z) || 'open floor'} at ${mm(x)}, ${mm(z)}`);
      if (f.places.length > 3) for (const p of f.places) behind.push(p);
    }
    if (!mine.length) out.push(`${s}: no free place`);
  }
  say('c) all doors shut, flood from every room', !out.length, `${spaces.length} spaces, ${floods} floods, ${count} places, ${out.length} outside their room${out.length ? `: ${out.slice(0, 5).join('; ')}` : ' (the cafeteria has no door in the drawing, it counts as one space with the open floor)'}`);
}

// ---------- b) nothing is crossed ----------
/** Walks one step and lets the judge look at every piece of the way. */
function judge(list, doors, x, z, dx, dz, sum) {
  const trail = [], p = walker.step({ x, z }, dx, dz, doors, trail); let a = [x, z];
  for (const b of trail) {
    if (Math.hypot(b[0] - a[0], b[1] - a[1]) > .17) sum.gaps++;                // the way has no holes in it
    if (cut(list, a[0], a[1], b[0], b[1])) { sum.crossed++; sum.where ||= `${mm(a[0])}, ${mm(a[1])} → ${mm(b[0])}, ${mm(b[1])}`; }
    const g = gap(list, b[0], b[1], 1); if (g.d < sum.near) { sum.near = g.d; sum.at = `${g.id} at ${mm(b[0])}, ${mm(b[1])}`; } sum.places++; a = b;
  }
  if (Math.hypot(a[0] - p.x, a[1] - p.z) > 1e-9) sum.gaps++;
  sum.slid += p.hit ? 1 : 0; sum.longest = Math.max(sum.longest, Math.hypot(p.x - x, p.z - z) - Math.hypot(dx, dz)); return p;
}
const fresh = () => ({ crossed: 0, near: Infinity, at: '', gaps: 0, places: 0, slid: 0, longest: -Infinity }), good = s => !s.crossed && !s.gaps && s.near >= R - TOL;
const report = s => `${s.crossed} crossings${s.where ? ` (${s.where})` : ''}, ${s.places} places on the way, nearest ${mm(s.near)} m (${s.at}), ${s.slid} touched something`;
for (const [name, list, doors, from] of [['open', open, OPEN, flood.places], ['shut', shut, SHUT, behind]]) {
  const s = fresh(); for (let i = 0; i < 5000; i++) { const [x, z] = from[Math.floor(random() * from.length)], a = random() * TAU, l = random() * .5; judge(list, doors, x, z, Math.cos(a) * l, Math.sin(a) * l, s); }
  say(`b) 5000 random steps, all doors ${name}`, good(s) && s.longest < .01, report(s));
}
{
  const s = fresh(); for (let i = 0; i < 2000; i++) { const [x, z] = behind[Math.floor(random() * behind.length)], a = random() * TAU, l = 1 + random() * 11; judge(shut, SHUT, x, z, Math.cos(a) * l, Math.sin(a) * l, s); }
  say('b) 2000 steps of 1 to 12 m at once, all doors shut', good(s), report(s));
}
{ // Push into whatever comes for 4 seconds, then it must be possible to walk away again
  const s = fresh(); let stuck = 0, least = Infinity;
  for (let i = 0; i < 1500; i++) {
    const [x, z] = flood.places[Math.floor(random() * flood.places.length)], a = random() * TAU; let p = { x, z }; for (let n = 0; n < 240; n++) p = walker.step(p, Math.cos(a) * .0225, Math.sin(a) * .0225, OPEN);
    let far = 0; for (let k = 0; k < 16; k++) { let q = p; for (let n = 0; n < 6; n++) q = judge(open, OPEN, q.x, q.z, Math.cos(k * TAU / 16) * .0225, Math.sin(k * TAU / 16) * .0225, s); far = Math.max(far, Math.hypot(q.x - p.x, q.z - p.z)); }
    least = Math.min(least, far); if (far < .1) stuck++;
  }
  say('b) 1500 times 4 s against walls and into corners', good(s) && !stuck, `${stuck} times stuck, at least ${mm(least)} of ${mm(6 * .0225)} m possible away from there, nearest ${mm(s.near)} m`);
}
{ // A door leaf that moves against the body pushes it aside or leaves it where it is, never through a wall
  const s = fresh(); let moved = 0, most = 0, held = 0;
  for (const d of P.doors) for (let i = 0; i < 60; i++) {
    const [x0, z0, x1, z1] = d.opening, w = Math.max(x1 - x0, z1 - z0); let p = null; for (let n = 0; n < 400 && !p; n++) { const x = x0 - w + random() * (x1 - x0 + 2 * w), z = z0 - w + random() * (z1 - z0 + 2 * w); if (flood.has(x, z) && gap(open, x, z, 1).d > R) p = { x, z }; } if (!p) continue;
    let o = 1, last = OPEN; for (let n = 0; n < 60; n++) {
      o = Math.max(0, o - 1 / 60); const doors = { ...OPEN, [d.id]: o }, q = walker.step(p, 0, 0, doors), way = Math.hypot(q.x - p.x, q.z - p.z); most = Math.max(most, way); if (way > 1e-6) moved++;
      if (cut([...solids, ...frames, ...cars], p.x, p.z, q.x, q.z)) s.crossed++; if (gap([leafAt(d, d.leaves[0], o)], q.x, q.z, 1).d < R - TOL) held++; p = q; last = doors;
    }
  }
  say('b) doors closing on a visitor', !s.crossed, `${s.crossed} crossings, pushed ${moved} times, at most ${mm(most)} m at once, ${held} times there was no room to give way (the pilot must not move a leaf then)`);
}

// ---------- d) the route of the tour ----------
{
  const n = route.length / 4, at = i => [route[i * 4], route[i * 4 + 1]], only = [...solids, ...leaves(REST)]; let best = { d: Infinity }, frame = { d: Infinity }, cuts = 0, below = [];
  const along = (list, ax, az, bx, bz, limit) => { let d = limit, id = null; for (const t of list) { const b = t.box; if (Math.min(ax, bx) - b[2] > d || b[0] - Math.max(ax, bx) > d || Math.min(az, bz) - b[3] > d || b[1] - Math.max(az, bz) > d) continue; t.ring.forEach((p, i) => { const q = t.ring[(i + 1) % t.ring.length], e = meet(ax, az, bx, bz, ...p, ...q) ? 0 : Math.min(toPiece(ax, az, ...p, ...q), toPiece(bx, bz, ...p, ...q), toPiece(...p, ax, az, bx, bz), toPiece(...q, ax, az, bx, bz)); if (e < d) { d = e; id = t.id; } }); } return { d, id }; };
  for (let i = 1; i < n; i++) {
    const [ax, az] = at(i - 1), [bx, bz] = at(i), g = along(only, ax, az, bx, bz, 2); if (g.d < .25) below.push(i); if (g.d < best.d) best = { ...g, x: bx, z: bz, i: i + 1 }; if (g.d === 0) cuts++;
    const f = along(frames, ax, az, bx, bz, 2); if (f.d < frame.d) frame = { ...f, i: i + 1 };
  }
  const stop = P.tour.stops.find(s => s.frame >= best.i)?.name;
  // Played by tour.js at 60 pictures a second, every place must lie on the route
  const play = direction => { const t = new Tour(P.tour); t.load(route); t.play({ direction, from: direction > 0 ? 1 : n }); let low = Infinity, off = 0, fast = 0, pictures = 0, last = t.pose(); while (t.playing && pictures < 1e5) { t.update(1 / 60); const p = t.pose(), i = Math.min(Math.floor(t.frame) - 1, n - 2); low = Math.min(low, gap(only, p.x, p.z, 2).d); off = Math.max(off, toPiece(p.x, p.z, ...at(i), ...at(i + 1))); fast = Math.max(fast, Math.hypot(p.x - last.x, p.z - last.z) * 60); last = p; pictures++; } return { low, off, fast, pictures, frame: t.frame }; };
  const f = play(1), b = play(-1);
  say('d) tour route against solids and leaves at rest', best.d >= .25 && !cuts, `nearest ${mm(best.d)} m (${best.id}) at frame ${best.i} (${mm(best.x)}, ${mm(best.z)}), on the way to “${stop}”; ${below.length} of ${n} frames below 0.250 m${below.length ? ` (${below[0]} to ${below.at(-1)})` : ''}; ${cuts} cuts; door frames: ${mm(frame.d)} m (${frame.id}, frame ${frame.i})`);
  say('d) played by tour.js, forwards and backwards', f.frame === n && b.frame === 1 && Math.abs(f.low - b.low) < .002 && f.low >= .25 && Math.max(f.off, b.off) < 1e-5, `nearest ${mm(f.low)} / ${mm(b.low)} m, at most ${Math.max(f.off, b.off).toExponential(1)} m beside the route, ${mm(f.fast)} / ${mm(b.fast)} m/s, ${mm(f.pictures / 60)} / ${mm(b.pictures / 60)} s for ${mm((n - 1) / P.tour.fps)} s of film`);
}

// ---------- e) ways ----------
/** Walks a way with step() at normal speed, 60 pictures a second. */
function walk(way, list, doors) {
  const s = fresh(); let p = { ...way[0] }, i = 1, late = 0, steps = 0;
  while (i < way.length && steps++ < 6000) { const q = way[i], d = Math.hypot(q.x - p.x, q.z - p.z), l = Math.min(d, P.speed / 60); if (d < 1e-6) { i++; continue; } const o = judge(list, doors, p.x, p.z, (q.x - p.x) / d * l, (q.z - p.z) / d * l, s); if (Math.hypot(o.x - p.x, o.z - p.z) < l * .2 && ++late > 30) break; p = o; if (Math.hypot(q.x - p.x, q.z - p.z) < 2e-3) i++; }
  return { ...s, p };
}
for (const [name, list, doors, places] of [['rooms, all doors open', open, OPEN, P.rooms], ['areas, doors as at rest', rest, REST, P.areas]]) {
  const none = [], short = [], low = []; let longest = 0, worst = 0, near = Infinity, nearAt = '', ms = 0, bad = 0;
  for (const r of places) {
    const to = { x: r.enter[0], z: r.enter[1] }, t0 = performance.now(), way = walker.path({ x: sx, z: sz }, to, doors); ms = Math.max(ms, performance.now() - t0); if (!way) { none.push(r.id); continue; }
    const w = walk(way, list, doors), off = Math.hypot(w.p.x - to.x, w.p.z - to.z), length = way.reduce((l, p, i) => i ? l + Math.hypot(p.x - way[i - 1].x, p.z - way[i - 1].z) : 0, 0); if (!good(w)) bad++;
    if (off > .02) short.push(`${r.id} ${mm(off)} m`); longest = Math.max(longest, length); worst = Math.max(worst, off); if (w.near < near) { near = w.near; nearAt = `${r.id}: ${w.at}`; } if (w.near < .25) low.push(r.id);
  }
  say(`e) ways from the entrance to the ${name}`, !none.length && !short.length && !bad, `${places.length - none.length} of ${places.length} found, ${places.length - none.length - short.length} arrive (at most ${mm(worst)} m beside the place), longest ${longest.toFixed(1)} m, nearest to something ${mm(near)} m (${nearAt}), slowest search ${ms.toFixed(1)} ms${none.length ? `, no way: ${none}` : ''}${short.length ? `, not arrived: ${short}` : ''}`);
}

// ---------- the player of the tour ----------
{ // next and previous stop: always along the route, or far (then the pilot fades), never in a rush
  const t = new Tour(P.tour); t.load(route); let near = 0, far = 0, slow = 0, fast = 0, turn = 0, off = 0; const wrong = [];
  for (const step of [1, -1]) {
    t.direction = step; t.seek(step > 0 ? 1 : P.tour.frames);
    for (;;) {
      const next = t.find(step); if (!next) break; if (next.far) { far++; t.seek(next.frame); } else {
        near++; t.go(next.frame); let n = 0, last = t.pose();
        while (t.frame !== next.frame && n++ < 1200) { t.update(1 / 60); const p = t.pose(), i = Math.min(Math.floor(t.frame) - 1, route.length / 4 - 2) * 4; fast = Math.max(fast, Math.hypot(p.x - last.x, p.z - last.z) * 60); turn = Math.max(turn, Math.abs(p.yaw - last.yaw) * 60 / TAU * 360); off = Math.max(off, toPiece(p.x, p.z, route[i], route[i + 1], route[i + 4], route[i + 5])); last = p; }
        slow = Math.max(slow, n / 60);
      }
      if (t.frame !== next.frame || t.stop !== next.stop) wrong.push(`${next.stop} (at ${t.stop}, frame ${t.frame})`);
    }
  }
  say('f) next and previous stop', !wrong.length && near + far === 2 * (P.tour.stops.length - 1) && fast < 4.4 && turn < 145 && slow < 4 && off < 1e-5, `${near} by a glide along the route (at most ${slow.toFixed(1)} s, ${fast.toFixed(1)} m/s, ${turn.toFixed(0)}°/s), ${far} are too far for that and get a fade${wrong.length ? `, wrong: ${wrong}` : ''}`);
}
{ // change of direction, speed and pause in the middle of the way: no jump of the speed
  const t = new Tour(P.tour); t.load(route); t.play({ from: 700 }); let rate = 0, kick = 0; const run = s => { for (let i = 0; i < s * 60; i++) { t.update(1 / 60); kick = Math.max(kick, Math.abs(t.rate - rate)); rate = t.rate; } };
  run(2); const a = t.frame; t.play({ direction: -1 }); run(3); const b = t.frame; t.pace(2); run(2); const c = t.frame; t.pause(); run(1.5); const d = t.frame, still = t.rate; t.play({ direction: 1, speed: .5 }); run(2); const e = t.frame;
  say('f) turning, speed and pause', a > 740 && b < a - 60 && c < b - 90 && still === 0 && e > d + 20 && kick < .3, `frames 700 → ${a.toFixed(0)} → ${b.toFixed(0)} (backwards) → ${c.toFixed(0)} (speed 2) → ${d.toFixed(0)} (pause, rate ${still}) → ${e.toFixed(0)} (forwards, speed 0.5), biggest change of pace in one picture ${kick.toFixed(3)}`);
}

console.log(failed ? `${failed} FAILED` : 'ALL PASS'); process.exitCode = failed ? 1 : 0;
