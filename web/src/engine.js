// The picture of the office: loads the baked pieces, draws them, moves doors and light. Interface: web/ENGINE.md. Nothing here decides where the visitor goes (pilot.js).
import * as THREE from 'three';
import { U, VIEW, SKY, BEYOND_V, BEYOND_F, OUTSIDE, viewTable } from './engine/shared.js';
import { surface, glass, roomDefines } from './engine/material.js';
import { unpack, geometry, joined, fields, picture, seatLight } from './engine/data.js';
import { LightmapLoader } from './engine/lightmaps.js';
import { FloorMirror } from './engine/mirror.js';
import { PaneMirrors, panePlanes } from './engine/panes.js';
import { evened, glassPieces, glassMoved, farToNear } from './engine/glass.js';
import { RoomProbes } from './engine/probes.js';
import { Sun } from './engine/sun.js';
import { Eye } from './engine/eye.js';
import { PlanVisibility, before } from './engine/visibility.js';
import { Pace, screenPeriod } from './engine/pace.js';
import { Steady } from './engine/steady.js';
import { Lens, LENS, LENS_ON } from './engine/lens.js';

const V = (...a) => new THREE.Vector3(...a), CUT = 2.695, MAIN = 0, ECHO = 1, PROBE = 2, PANE = 3, FULL = 4, CALM = 18, NEAR = 4.5, MID = 10, smooth = t => t * t * (3 - 2 * t), clamp = (x, a, b) => Math.min(b, Math.max(a, x));
const QUALITY = {
  desktop: { ratio: 1.5, mirror: .5, taps: 1, near: 1.5, pane: .6, panes: 7, anisotropy: 8, still: 16, steady: true }, film: { ratio: 2, mirror: 1, taps: 3, near: 99, pane: 1, panes: 7, anisotropy: 16, still: 32, live: true },
  phone: { ratio: 1.5, mirror: .34, taps: 0, near: 1, pane: .4, panes: 1, anisotropy: 4, still: 16, small: true, steady: true },
};
// Strength of the two bakes per time of day. Day keeps the lamps a little lower; evening and night tint what is left of the daylight.
const TINT = { day: [1, 1, 1], sunset: [1.28, .95, .72], night: [.62, .92, 1.5] };
const radical = (i, b) => { let f = 1, r = 0; while (i > 0) { f /= b; r += f * (i % b); i = Math.floor(i / b); } return r; }, shift = i => [radical(i + 1, 2) - .5, radical(i + 1, 3) - .5];   // evenly spread places inside a pixel
const inside = (ring, x, z) => { let c = false; for (let i = 0, j = ring.length - 1; i < ring.length; j = i++) { const [ax, az] = ring[i], [bx, bz] = ring[j]; if (az > z !== bz > z && x < (bx - ax) * (z - az) / (bz - az) + ax) c = !c; } return c; };

export class Office {
  constructor(canvas, { data = 'data/', quality = 'auto' } = {}) {
    if (quality === 'auto') quality = matchMedia('(pointer: coarse)').matches && Math.min(screen.width, screen.height) < 820 ? 'phone' : 'desktop';
    Object.assign(this, { canvas, data, base: data, quality, Q: QUALITY[quality], time: 'day', movers: [], listeners: {}, across: 84, planView: false, grow: 1, stats: { calls: 0, triangles: 0, ms: 0, ratio: 1 } });
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: false, stencil: false, powerPreference: 'high-performance' }); this.renderer.info.autoReset = false; this.renderer.autoClear = true; this.renderer.outputColorSpace = THREE.LinearSRGBColorSpace;
    this.scene = new THREE.Scene(); this.scene.matrixWorldAutoUpdate = false; this.camera = new THREE.PerspectiveCamera(60, 1, .05, 400); this.camera.rotation.order = 'YXZ'; this.eye = new THREE.PerspectiveCamera(); this.eye.matrixAutoUpdate = this.eye.matrixWorldAutoUpdate = false;
    this.items = []; this.joins = []; this.covers = []; this.panes = []; this.clock = { from: null, to: null, t: 1, span: 1 }; this.ev = null; this.still = { n: 0, key: '' }; this.at = V(0, 0, 0);
  }
  on(n, f) { (this.listeners[n] ||= []).push(f); return () => { this.listeners[n] = this.listeners[n].filter(g => g !== f); }; }
  emit(n, v) { for (const f of this.listeners[n] || []) f(v); }

  // ------------------------------------------------------------------ loading
  async load(progress = () => {}) {
    const D = this.base, json = async f => (await fetch(D + f)).json(), q = this.Q; let loaded = 0, total = 1, step = 'plan'; const tell = (b, s) => { loaded += b; step = s || step; progress({ loaded: Math.min(loaded, total), total, step }); }; tell(0, 'plan');
    const [S, P, sky, view] = await Promise.all([json('scene.json'), json('plan.json'), json('sky/sky.json'), fetch(D + 'view.bin').then(r => r.arrayBuffer())]); this.model = S; this.plan = P; viewTable(view);
    const pics = new Map(); S.materials.forEach(m => { for (const k of ['color', 'nr', 'cover']) if (m[k]) pics.set(m[k], { srgb: k === 'color' }); });
    const LM = 9e5, TEX = 2e5, lm = q.small ? LM / 3 : LM; total = Object.values(S.files).reduce((a, f) => a + f.packed, 0) + S.zones.length * 2 * lm + pics.size * TEX + 1.3e6;
    const R = S.rooms; roomDefines.ROOM_COUNT = R.length; roomDefines.ROOM_LEVELS = 6; U.uRoomPos.value = R.map(r => V(...r.at)); U.uRoomMin.value = R.map(r => V(...r.min)); U.uRoomMax.value = R.map(r => V(...r.max));
    const loader = new LightmapLoader(4), files = {}, tex = {}, maps = []; this.sky = {};
    await Promise.all([
      ...Object.entries(S.files).map(async ([k, f]) => { files[k] = await unpack(D + f.file); tell(f.packed, 'rooms'); }),
      ...[...pics].map(async ([f, o]) => { tex[f] = await picture(D + f, { ...o, half: q.small, anisotropy: q.anisotropy }); tell(TEX, 'materials'); }),
      ...S.zones.map(async (z, i) => { const [day, lamps] = await Promise.all(['day', 'lamps'].map(k => loader.load(D + z[q.small ? 'small_' + k : k]).then(t => { tell(lm, 'light'); return t; }))); maps[i] = { day, lamps }; }),
      ...Object.entries(sky).map(async ([k, s]) => { const t = await picture(D + (q.small ? s.small : s.file), { anisotropy: 4 }); t.wrapT = THREE.ClampToEdgeWrapping; this.sky[k] = { tex: t, gain: S.look.states[k].outside * s.scale }; tell(s.bytes[q.small ? 1 : 0]); }),
    ]);
    loader.dispose(); tell(0, 'building'); await new Promise(r => setTimeout(r));
    this.#light(); this.#pieces(files, tex, maps); this.images = new PaneMirrors(panePlanes(this.panes), PANE, this.Q.live ? PANE : PROBE); this.#doors(); this.#seats(files, tex); this.#background(); this.#closures(); await this.#drawing();
    this.probes = new RoomProbes(this.renderer, this.scene, R.map(r => ({ name: r.id, min: V(...r.min), max: V(...r.max), position: V(...r.at) })), { size: q.small ? 128 : 256, layer: PROBE, array: true }); U.uRooms.value = this.probes.array.texture;
    this.probes.before = i => { U.uExposure.value = 2 ** this.#roomEv(i); this.#show(null, R[i].at[0], R[i].at[2]); };
    this.resize(); if (this.model.sun) { this.sun = new Sun(this.renderer, this.scene, this.model.sun, new THREE.Box3(V(-.5, -.05, -.5), V(21.8, 3.45, 25.8)), this.model.cells.map(c => c.ring), q.small); this.#mix(); }
    await this.renderer.compileAsync(this.scene, this.camera); this.#sunlight(); this.#passes(() => this.probes.captureAll(2));
    this.period = await screenPeriod(); this.pace = new Pace(this.renderer, { max: q.ratio, period: this.period, onChange: r => { this.stats.ratio = r; } }); this.resize(); this.ready = true; loaded = total; tell(0, 'ready');
  }
  #light() { // which cell and which reflection room lies under a point, 10 cm grid
    const C = this.model.cells, b = C.flatMap(c => c.ring), x0 = Math.min(...b.map(p => p[0])), z0 = Math.min(...b.map(p => p[1])), nx = Math.ceil((Math.max(...b.map(p => p[0])) - x0) * 10) + 1, nz = Math.ceil((Math.max(...b.map(p => p[1])) - z0) * 10) + 1, g = new Int16Array(nx * nz).fill(-1);
    C.forEach((c, k) => { const xs = c.ring.map(p => p[0]), zs = c.ring.map(p => p[1]); for (let j = Math.floor((Math.min(...zs) - z0) * 10); j <= (Math.max(...zs) - z0) * 10; j++) for (let i = Math.floor((Math.min(...xs) - x0) * 10); i <= (Math.max(...xs) - x0) * 10; i++) if (i >= 0 && j >= 0 && inside(c.ring, x0 + (i + .5) / 10, z0 + (j + .5) / 10)) g[j * nx + i] = c.room; });
    this.cellRoom = (x, z) => { const i = Math.floor((x - x0) * 10), j = Math.floor((z - z0) * 10); return i < 0 || j < 0 || i >= nx || j >= nz ? -1 : g[j * nx + i]; }; this.evMap = new Eye(g, nx, nz, x0, z0, 10, this.model.rooms); this.#state('day');
  }
  #pieces(files, tex, maps) {
    const S = this.model, { at, step } = S.grid, matrix = new THREE.Matrix4().makeTranslation(...at).scale(V(step, step, step)), made = new Map(), q = this.Q; this.materials = made;
    this.mirror = new FloorMirror({ height: 0, scale: q.mirror, layer: ECHO }); this.mirror.floors = []; const same = new Map(), panes = [], fix = m => { m.matrixAutoUpdate = m.matrixWorldAutoUpdate = false; m.matrix.copy(matrix); m.matrixWorld.copy(matrix); this.scene.add(m); return m; };
    for (const c of S.chunks) {
      const set = c.mat == null ? null : S.materials[c.mat], lit = 'day' in c.at || 'uv1' in c.at, key = [c.form, c.mat ?? '', 'uv1' in c.at ? c.zone : lit ? 'v' : 'n', c.movers ? 1 : 0, c.mirror ? 1 : 0, c.plan ? 1 : 0].join('|');
      const pane = c.form === 'glass'; if (!pane && !made.has(key)) { const m = { maps: set ? { color: tex[set.color], nr: tex[set.nr], cover: tex[set.cover] } : {}, set, mover: !!c.movers }; made.set(key, surface({ ...m, form: c.form, unlit: !lit && (c.plan ? 1.25 : .3), lights: 'uv1' in c.at ? maps[c.zone] : null, mirror: c.mirror ? this.mirror : null, taps: q.taps })); }
      const geo = geometry(files[c.file], c, at, step), leaf = set?.kind === 'leaf';
      const layers = m => { // which pictures a piece belongs to. An echo is the coarse copy of a region: only for the floor's image while walking and for the reflection pictures of the rooms
        if (c.echo) { m.layers.set(ECHO); m.layers.enable(PROBE); return m; }
        m.layers.enable(PANE); if (!c.mirror && !leaf) m.layers.enable(FULL); if (c.movers) m.layers.enable(ECHO); if (c.mirror || c.movers || leaf) m.layers.enable(PROBE); return m;
      };
      if (c.mirror) for (const r of c.rects) this.mirror.floors.push(new THREE.Box3(V(r[0], -.02, r[1]), V(r[2], .02, r[3])));
      if (pane) { panes.push({ geo: evened(geo, !!set?.cover), c, cover: tex[set?.cover], striped: !!set?.cover, echo: !!c.movers || set?.name !== 'glass' }); continue; }
      if (c.plan) { const mesh = fix(new THREE.Mesh(geo, made.get(key))); mesh.frustumCulled = !c.movers; mesh.userData = { key }; mesh.visible = false; this.covers.push(mesh); continue; }
      const name = key + (c.echo ? '|echo' : ''); if (!same.has(name)) same.set(name, { key, set, layers, list: [], parts: [] }); const s = same.get(name); s.list.push(c); s.parts.push(geo);
    }
    { // all glass: one drawing command in every picture, its pieces in order from far to near (glass.js). Clear panes and jars stay out of the floor's image
      const { geometry: geo, first } = joined(panes.map(p => p.geo)), list = glassPieces(geo, first, panes, S.movers, at, step), cover = panes.find(p => p.cover)?.cover, clear = glass({ cover });
      const make = (m, order, ...on) => { const mesh = fix(new THREE.Mesh(geo, m)); mesh.renderOrder = order; mesh.layers.set(on[0]); on.forEach(l => mesh.layers.enable(l)); return this.#many(mesh, list.length, 'glass'); };
      this.glass = { list, all: make(clear, 1000, MAIN, PANE, FULL, PROBE), floor: make(clear, 1000, ECHO), marks: cover && q.steady ? make(glass({ cover, depth: true }), 1500, MAIN) : null }; this.panes.push(this.glass.all);   // marks: the stripes on glass once more, only for steady.js: how far away they are
    }
    for (const { key, set, layers, list, parts } of same.values()) { // everything with one surface is one drawing command for the whole floor; #show names the pieces in view
      const { geometry: geo, first } = joined(parts), cut = list.some(c => c.echo) && list.flatMap((c, i) => fields(geo, first[i], c.i, at, step, 2)), mesh = this.#many(layers(fix(new THREE.Mesh(geo, made.get(key)))), cut ? cut.length : list.length, key); if (set?.cover) mesh.renderOrder = -1000;
      if (cut) { for (const { range, rect } of cut) this.items.push({ join: mesh, n: this.items.length, rects: [rect], ceiling: false, whole: range }); continue; }   // the coarse copies: field by field
      list.forEach((c, i) => this.items.push({ join: mesh, n: this.items.length, rects: c.rects || [[-99, -99, 99, 99]], ceiling: !!c.ceiling, whole: [first[i], c.i], lod: c.lod?.map(([a, b]) => [a + first[i], b]) }));
    }
    const rect = r => { const xs = r.map(p => p[0]), zs = r.map(p => p[1]), b = [Math.min(...xs), Math.min(...zs), Math.max(...xs), Math.max(...zs)]; return r.length === 4 && r.every(p => (Math.abs(p[0] - b[0]) < .002 || Math.abs(p[0] - b[2]) < .002) && (Math.abs(p[1] - b[1]) < .002 || Math.abs(p[1] - b[3]) < .002)) ? b : null; };
    const solid = (...kinds) => this.plan.solids.filter(s => kinds.includes(s.kind) && s.y0 < .05 && s.y1 > 2.6).flatMap(s => { const r = rect(s.ring); if (!r) return []; const a = s.kind === 'wall' && (this.plan.windows || []).filter(w => w.wall === s.id).sort((p, q) => p.from - q.from) || [], out = []; let at = a[0]?.axis === 'y' ? r[1] : r[0]; for (const w of a) { out.push(w.axis === 'y' ? [r[0], at, r[2], w.from] : [at, r[1], w.from, r[3]]); at = w.to; } out.push(a[0]?.axis === 'y' ? [r[0], at, r[2], r[3]] : [at, r[1], r[2], r[3]]); return out; });   // one sees through windows: neighbouring fronts, the glass itself
    this.opaque = solid('wall', 'column', 'shaft'); this.cores = solid('wall', 'column').map(([a, b, c, d]) => [a + .015, b + .015, c - .015, d - .015]).filter(r => r[2] - r[0] > .01 && r[3] - r[1] > .01);
    this.vis = new PlanVisibility(this.opaque);
    this.stand = this.plan.solids.filter(s => ['wall', 'column', 'shaft'].includes(s.kind) && s.y0 < .05).map(s => rect(s.ring)).filter(Boolean).map(([a, b, c, d]) => [a - .03, b - .03, c + .03, d + .03]);   // where the floor ends, windows or not, with their finish
    this.feet = new PlanVisibility(this.stand);
  }
  #many(mesh, n, key) { // one drawing command for up to n ranges of the index, see #put
    mesh.frustumCulled = false; Object.assign(mesh, { isBatchedMesh: true, _colorsTexture: null, _multiDrawInstances: null, _multiDrawStarts: new Int32Array(n), _multiDrawCounts: new Int32Array(n), _multiDrawCount: 0 }); mesh.userData = { key, size: mesh.geometry.index.array.BYTES_PER_ELEMENT }; this.joins.push(mesh); return mesh;
  }
  #doors() {
    const M = this.model.movers, P = this.plan; this.table = new Float32Array(M.length * 16); const t = new THREE.DataTexture(this.table, 4, M.length, THREE.RGBAFormat, THREE.FloatType); t.minFilter = t.magFilter = THREE.NearestFilter; t.needsUpdate = true; U.uMovers.value = t; this.inverse = M.map(() => new THREE.Matrix4());
    const groups = new Map(); M.forEach((m, i) => { const d = /^(D\d+)_LEAF/.exec(m.name)?.[1], l = /^Lift (\d)/.exec(m.name)?.[1], id = d || (l && 'LIFT-0' + l) || m.thing; if (!groups.has(id)) groups.set(id, []); groups.get(id).push(i); });
    const leaf = ([a, b, d, e], c) => d - a < e - b ? [c.x - .005, b, c.x + .005, e] : [a, c.z - .005, d, c.z + .005];   // a shut door closes the wall where the leaf stands, not over the whole depth of the opening
    for (const [id, parts] of groups) {
      const m = M[parts[0]], door = P.doors.find(d => d.id === id), lift = P.lifts.find(d => d.id === id), b = new THREE.Box3(); parts.forEach(i => b.union(new THREE.Box3(V(...M[i].box.slice(0, 3)), V(...M[i].box.slice(3))))); const c = b.getCenter(V()), rest = door?.rest ?? lift?.rest ?? m.rest;
      const kind = door ? 'door' : lift ? 'lift' : m.name === 'Drawer' ? 'drawer' : 'cabinet', r = door ? [(door.opening[0] + door.opening[2]) / 2, 1.05, (door.opening[1] + door.opening[3]) / 2] : c.toArray();
      const g = { id, kind, room: door ? door.rooms[0] : lift ? 'LIFT-LOBBY' : this.roomAt(c.x, c.z), name: door ? door.leads : m.name === 'CONF_TV_DOOR' ? 'TV cabinet' : m.name, at: r, open: rest, target: rest };
      Object.defineProperties(g, { parts: { value: parts }, speed: { value: 0, writable: true }, wall: { value: door && !['glass', 'double', 'fire'].includes(door.kind) ? leaf(door.opening, c) : null } }); this.movers.push(g); parts.forEach(i => { M[i].group = g; }); this.#place(g);
    }
    this.#walls();
  }
  #place(g) { // opening 0 .. 1 -> one row of the movers' table: turned or shifted position, and the opening for the baked light
    const a = new THREE.Matrix4(), b = new THREE.Matrix4(); for (const i of g.parts) {
      const m = this.model.movers[i], o = g.open; if (m.type === 'hinge') a.makeTranslation(...m.at).multiply(b.makeRotationAxis(V(...m.axis), m.turn * o)).multiply(b.makeTranslation(-m.at[0], -m.at[1], -m.at[2])); else a.makeTranslation(m.by[0] * o, m.by[1] * o, m.by[2] * o);
      const e = a.elements; this.table.set([e[0], e[4], e[8], e[12], e[1], e[5], e[9], e[13], e[2], e[6], e[10], e[14], o, 0, 0, 0], i * 16); this.inverse[i].copy(a).invert(); this.images.moved(i, a, g.open === g.target); glassMoved(this.glass.list, i, e);
    }
    U.uMovers.value.needsUpdate = true;
  }
  #walls() { const key = this.movers.filter(m => m.wall && m.open < .01).map(m => m.id).join(); if (key === this.shut) return; this.shut = key; const on = this.movers.filter(m => m.wall && m.open < .01).map(m => m.wall); this.vis.walls = [...this.opaque, ...on].map(w => [w[0] - .001, w[1] - .001, w[2] + .001, w[3] + .001]); this.feet.walls = [...this.stand, ...on]; }
  #seats(files, tex) { // chairs and sofas: one model, many places; fine near the visitor, light copies far away, in the floor and in the reflection pictures
    const S = this.model; U.uSeatLight.value = seatLight(files[S.seatlight.file], S.seatlight); this.chairs = []; const made = new Map(), M = new THREE.Matrix4(), one = new THREE.Matrix4();
    const mat = p => { const k = p.form + '|' + (p.mat ?? ''); if (!made.has(k)) { const s = p.mat == null ? null : S.materials[p.mat]; made.set(k, surface({ form: p.form, set: s, maps: s ? { color: tex[s.color], nr: tex[s.nr], cover: tex[s.cover] } : {} })); } return made.get(k); };
    for (const [name, m] of Object.entries(S.models)) {
      const seats = S.seats.filter(s => s.model === name); if (!seats.length) continue; const r = Math.max(...[0, 3].map(k => Math.hypot(Math.max(Math.abs(m.box[k]), .01), Math.max(Math.abs(m.box[k + 2]), .01))));
      const list = seats.map(s => ({ m: M.makeTranslation(...s.at).multiply(one.makeRotationY(s.turn)).multiply(one.makeTranslation(...m.at)).multiply(one.makeScale(m.step, m.step, m.step)).toArray(), n: S.seats.indexOf(s), first: s.first, room: s.room, x: s.at[0], z: s.at[2], rects: [[s.at[0] - r, s.at[2] - r, s.at[0] + r, s.at[2] + r]] }));
      const group = (parts, layers, level = null) => { const g = { matrix: new THREE.InstancedBufferAttribute(new Float32Array(list.length * 16), 16), seat: new THREE.InstancedBufferAttribute(new Float32Array(list.length * 2), 2), key: null, meshes: [] }; g.matrix.setUsage(THREE.DynamicDrawUsage); g.seat.setUsage(THREE.DynamicDrawUsage);
        for (const p of parts) { const all = made.get(p) || made.set(p, geometry(files[p.file], p, m.at, m.step)).get(p), geo = new THREE.BufferGeometry(); for (const k in all.attributes) geo.setAttribute(k, all.attributes[k]); geo.setIndex(all.index); if (level != null) geo.setDrawRange(...p.lod[level]); geo.setAttribute('seat', g.seat); const mesh = new THREE.InstancedMesh(geo, mat(p), list.length); mesh.instanceMatrix = g.matrix; mesh.frustumCulled = false; mesh.matrixAutoUpdate = mesh.matrixWorldAutoUpdate = false; mesh.layers.disableAll(); layers.forEach(l => mesh.layers.enable(l)); if (p.mat != null && S.materials[p.mat].cover) mesh.renderOrder = -1000; g.meshes.push(mesh); this.scene.add(mesh); } return g; };
      const net = p => p.mat != null && !!S.materials[p.mat].cover; // the woven back is missing in the light copies: it is drawn whole at every distance
      this.chairs.push({ name, list, net: group(m.parts.filter(net), [MAIN, PANE, ECHO, PROBE, FULL]), near: group(m.parts.filter(p => !net(p)), [MAIN]), mid: group([m.low], [MAIN], 0), far: group([m.low], [MAIN, PANE], 1), echo: group([m.low], [ECHO, PROBE, FULL], this.Q.live ? 1 : 2) });
    }
  }
  #background() { // the world outside as real surfaces: near (ground and front row of trees) and far (town and sky). Both show the same finished picture, so their common edge cannot be seen; the distances are true, which keeps the picture calm while walking
    const names = ['uSkyA', 'uSkyB', 'uSkyGain', 'uSkyMix', 'uPaper', 'uExposure', 'uView', 'uDither', 'uLut'], [x, y, z] = OUTSIDE.middle, [a, b] = OUTSIDE.wall, low = y + OUTSIDE.ground, v = [], quad = (...p) => [0, 1, 2, 0, 2, 3].forEach(i => v.push(...p[i])), near = [];
    const add = (data, order, defines) => {
      const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(data, 3));
      const m = new THREE.ShaderMaterial({ defines, uniforms: Object.fromEntries(names.map(n => [n, U[n]])), side: THREE.DoubleSide, toneMapped: false, vertexShader: BEYOND_V, fragmentShader: `${VIEW}${SKY}${BEYOND_F}` });
      const mesh = new THREE.Mesh(g, m); mesh.frustumCulled = false; mesh.renderOrder = order; [PROBE, ECHO, PANE, FULL].forEach(l => mesh.layers.enable(l)); mesh.matrixAutoUpdate = mesh.matrixWorldAutoUpdate = false; this.skyBox.add(mesh);
    };
    this.skyBox = new THREE.Group(); this.skyBox.matrixAutoUpdate = this.skyBox.matrixWorldAutoUpdate = false; this.scene.add(this.skyBox);
    const c = [[-a, -b], [a, -b], [a, b], [-a, b]].map(([p, q]) => [x + p, z + q]), wall = (ring, y0, y1) => ring.forEach((p, i) => { const q = ring[(i + 1) % ring.length]; quad([p[0], y0, p[1]], [q[0], y0, q[1]], [q[0], y1, q[1]], [p[0], y1, p[1]]); });
    wall(c, low, y + 10.5); quad(...c.map(p => [p[0], low, p[1]])); near.push(...v.splice(0)); add(near, 500, { NEAR: '' });
    const n = 72, r = OUTSIDE.far / Math.cos(Math.PI / n), round = Array.from({ length: n }, (_, i) => [x + r * Math.cos(i / n * 2 * Math.PI), z + r * Math.sin(i / n * 2 * Math.PI)]);
    wall(round, low - 12, y + OUTSIDE.top); for (const h of [low - 12, y + OUTSIDE.top]) round.forEach((p, i) => { const q = round[(i + 1) % n]; v.push(x, h, z, p[0], h, p[1], q[0], h, q[1]); }); add(v, 501, {});
  }
  #closures() { // nearly black plates under the floor (round the stair, which goes down), above the ceilings and inside the walls: through a joint one sees dark, never the sky
    const names = ['uPaper', 'uExposure', 'uView', 'uDither', 'uLut'], material = new THREE.ShaderMaterial({ uniforms: Object.fromEntries(names.map(n => [n, U[n]])), toneMapped: false, vertexShader: 'void main() { gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }', fragmentShader: `${VIEW} void main() { gl_FragColor = vec4(finish(vec3(.004)), 1.); }` });
    const room = this.plan.outline, flat = this.plan.rooms.find(r => r.id === 'STAIR').ring, mean = k => flat.reduce((t, p) => t + p[k], 0) / flat.length, stair = flat.map(p => p.map((v, k) => v + Math.sign(v - mean(k)) * .04)), plate = (ring, hole, y, up) => {
      const shape = new THREE.Shape(ring.map(p => new THREE.Vector2(p[0], p[1]))); if (hole) shape.holes.push(new THREE.Path(hole.map(p => new THREE.Vector2(p[0], p[1])))); const g = new THREE.ShapeGeometry(shape), p = g.attributes.position, k = [...g.index.array]; if (up) k.reverse(); return k.flatMap(i => [p.getX(i), y, p.getY(i)]);
    };
    const rim = (ring, a, b, out = false) => { // seen from inside or from outside only
      const turn = ring.reduce((t, p, i) => { const q = ring[(i + 1) % ring.length]; return t + p[0] * q[1] - q[0] * p[1]; }, 0) > 0 !== out; return ring.flatMap((p, i) => { const q = ring[(i + 1) % ring.length], [s, e] = turn ? [q, p] : [p, q]; return [s[0], a, s[1], s[0], b, s[1], e[0], b, e[1], s[0], a, s[1], e[0], b, e[1], e[0], a, e[1]]; });
    };
    const made = at => { const m = new THREE.Mesh(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(at, 3)), material); m.frustumCulled = m.matrixAutoUpdate = m.matrixWorldAutoUpdate = false; [ECHO, PROBE, PANE, FULL].forEach(l => m.layers.enable(l)); this.scene.add(m); return m; };
    made([...plate(room, stair, -.03, true), ...rim(room, -.03, 0), ...plate(stair, null, -1.69, true), ...rim(stair, -1.69, -.03)]); this.lid = made([...plate(room, null, 3.14, false), ...rim(room, 3, 3.14), ...this.cores.flatMap(([a, b, c, d]) => rim([[a, b], [c, b], [c, d], [a, d]], .001, 3.1, true))]);
  }
  async #drawing() { // the real drawing as a sheet on the floor, for the opening
    const r = this.plan.map.rect, t = await picture(this.base + this.plan.map[this.Q.small ? 'small' : 'file'], { repeat: false, anisotropy: 16 }), g = new THREE.PlaneGeometry(r[2] - r[0], r[3] - r[1]).rotateX(-Math.PI / 2).translate((r[0] + r[2]) / 2, 0, (r[1] + r[3]) / 2);
    const uv = g.attributes.uv; for (let i = 0; i < uv.count; i++) uv.setY(i, 1 - uv.getY(i));
    this.sheet = new THREE.Mesh(g, new THREE.ShaderMaterial({ uniforms: { map: { value: t }, strength: { value: 1 }, paper: U.uPaper }, transparent: true, depthTest: false, depthWrite: false, toneMapped: false, vertexShader: 'varying vec2 vUv; void main() { vUv = uv; gl_Position = projectionMatrix * viewMatrix * vec4(position, 1.); }',
      fragmentShader: 'varying vec2 vUv; uniform sampler2D map; uniform float strength; uniform vec4 paper; void main() { gl_FragColor = vec4(texture2D(map, vUv).rgb * paper.rgb, strength); }' }));
    this.sheet.renderOrder = 3000; this.sheet.visible = false; this.sheet.frustumCulled = false; this.sheet.matrixAutoUpdate = this.sheet.matrixWorldAutoUpdate = false; this.scene.add(this.sheet);
  }

  // ------------------------------------------------------------------ light
  #levels(name) { const s = this.model.look.states[name], t = TINT[name]; return { day: t.map(v => v * s.sky), lamps: s.lamps, sun: s.sun ?? 0, name }; }
  #state(name) { const a = this.#levels(name); this.clock = { from: a, to: a, t: 1, span: 1 }; this.#mix(); }
  #mix() {
    const c = this.clock, k = smooth(c.t), soft = (a, b) => (Math.sqrt(a) + (Math.sqrt(b) - Math.sqrt(a)) * k) ** 2, d = c.from.day.map((v, i) => soft(v, c.to.day[i])), l = soft(c.from.lamps, c.to.lamps); // mixed the way the eye sees: strong daylight does not jump in with the first picture
    U.uDay.value.set(...d); U.uLamps.value.set(l, l, l); this.sunNow = soft(c.from.sun, c.to.sun); this.sun?.strength(this.sunNow); const w = this.model.look.states, pane = n => w[n].window ?? 1; U.uWindow.value = pane(c.from.name) + (pane(c.to.name) - pane(c.from.name)) * k; if (this.images) { const dark = { day: 0, sunset: .4, night: 1 }, a = dark[c.from.name] ?? 0; this.images.dark = a + ((dark[c.to.name] ?? 0) - a) * k; }
    const a = this.sky?.[c.from.name], b = this.sky?.[c.to.name]; if (a) { U.uSkyA.value = a.tex; U.uSkyB.value = b.tex; U.uSkyGain.value.set(a.gain, b.gain); U.uSkyMix.value = c.from === c.to ? 0 : k; }
  }
  setTime(name, seconds = 1.2) {
    if (!this.model) { this.time = name; return; } if (name === this.time && this.clock.t >= 1) return; this.time = name;
    if (seconds <= 0) { this.#state(name); this.ev = null; this.#passes(() => this.probes.captureAll(2)); } else if (this.clock.t >= 1) this.#turn(name, seconds); this.emit('time', name); // during a change the next one waits for its end
  }
  #turn(name, seconds = 1.2) { this.clock = { from: this.clock.to, to: this.#levels(name), t: 0, span: seconds }; this.probes.invalidate(2);
  }
  #roomEv(i) { const c = this.clock, r = this.model.rooms[i].ev; return r[c.from.name] + (r[c.to.name] - r[c.from.name]) * smooth(c.t); }
  #wantEv(x, z) { const c = this.clock, a = this.evMap.at(c.from.name, x, z); return a + (this.evMap.at(c.to.name, x, z) - a) * smooth(c.t); }
  #topEv() { return this.topEv ??= 0, this.model.rooms.reduce((a, r, i) => a + this.#roomEv(i) * (r.max[0] - r.min[0]) * (r.max[2] - r.min[2]), 0) / this.model.rooms.reduce((a, r) => a + (r.max[0] - r.min[0]) * (r.max[2] - r.min[2]), 0); }

  // ------------------------------------------------------------------ what the visitor can do
  move(id, target) { for (const m of this.movers) if (m.id === id && m.target !== target) { m.target = target; this.emit('mover', { id, kind: m.kind, opening: target > m.open }); } }
  setVisitor(x, z) { this.visitor = [x, z]; }
  setPlanView(on) { this.planView = on; }
  setGrow(t) { this.grow = t; U.uGrow.value = Math.max(smooth(clamp(t, 0, 1)), .0005); }
  fovAcross(deg) { this.across = deg; this.resize(); }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight; this.renderer.setSize(w, h, false); this.camera.aspect = w / h;
    this.camera.fov = Math.min(2 * Math.atan(Math.tan(this.across * Math.PI / 360) / this.camera.aspect) * 180 / Math.PI, 72); this.camera.updateProjectionMatrix(); this.still.key = '';
  }
  roomAt(x, z) { return this.plan.rooms.find(r => inside(r.ring, x, z))?.id ?? this.plan.areas.find(a => x >= a.rect[0] && x <= a.rect[2] && z >= a.rect[1] && z <= a.rect[3])?.id ?? null; }
  pick(nx, ny) {
    const c = this.camera; c.updateMatrixWorld(); const o = V().setFromMatrixPosition(c.matrixWorld), d = V(nx, ny, .5).unproject(c).sub(o).normalize(), top = this.planView ? CUT : 9, sides = []; let best = null;
    const hit = (t, n, more) => { if (t > .02 && (!best || t < best.t)) { const p = o.clone().addScaledVector(d, t); if (p.y <= top + 1e-3) best = { t, p, n, ...more }; } };
    if (d.y < 0) hit(-o.y / d.y, V(0, 1, 0), { floor: true });
    for (const s of this.plan.solids) { // upright prisms: sides and top
      const r = s.ring, y1 = Math.min(s.y1, top); if (d.y < 0) { const t = (y1 - o.y) / d.y; if (t > 0 && inside(r, o.x + d.x * t, o.z + d.z * t)) { if (s.kind === 'seat') sides.push({ t, n: V(0, 1, 0), r, seat: true }); else hit(t, V(0, 1, 0)); } }
      for (let i = 0, j = r.length - 1; i < r.length; j = i++) { const ex = r[i][0] - r[j][0], ez = r[i][1] - r[j][1], q = d.x * ez - d.z * ex; if (Math.abs(q) < 1e-9) continue; const wx = r[j][0] - o.x, wz = r[j][1] - o.z, t = (wx * ez - wz * ex) / q, u = (wx * d.z - wz * d.x) / q; if (t > 0 && u >= 0 && u <= 1) { const y = o.y + d.y * t; if (y >= s.y0 && y <= y1) { const n = V(ez, 0, -ex).normalize(); if (n.dot(d) > 0) n.negate(); if (s.kind === 'furniture' || s.kind === 'seat') sides.push({ t, n, r, seat: s.kind === 'seat' }); else hit(t, n); } } }
    }
    // a desk or a cupboard is one solid for walking, yet its own drawers and doors can be reached through its side, and past the chair in front of them
    const ray = new THREE.Ray(), b = new THREE.Box3(), at = V(), holds = (r, x, z) => r.some(p => p[0] > x - .08) && r.some(p => p[0] < x + .08) && r.some(p => p[1] > z - .08) && r.some(p => p[1] < z + .08); let mine = null; this.model.movers.forEach((m, i) => { if (!m.click) return; ray.set(o, d).applyMatrix4(this.inverse[i]); b.min.set(...m.box.slice(0, 3)).subScalar(.004); b.max.set(...m.box.slice(3)).addScalar(.004); if (ray.intersectBox(b, at)) { const t = at.distanceTo(ray.origin), x = o.x + d.x * t, z = o.z + d.z * t; if ((!mine || t < mine.t) && !sides.some(s => !s.seat && s.t < t - .002 && !holds(s.r, x, z))) mine = { t, x, z, id: m.group.id }; } });
    for (const s of sides) if (!mine || !s.seat && !holds(s.r, mine.x, mine.z)) hit(s.t, s.n); if (mine) hit(mine.t - .002, d.clone().negate().setY(0).normalize(), { mover: mine.id });
    if (!best) return null; return { point: { x: best.p.x, y: best.p.y, z: best.p.z }, normal: { x: best.n.x, y: best.n.y, z: best.n.z }, floor: !!best.floor, mover: best.mover || null, room: this.roomAt(best.p.x, best.p.z) };
  }

  // ------------------------------------------------------------------ every picture
  /** The shape (0 fine, 1, 2 coarse) a piece has now. The limits for finer and for coarser lie 3 % apart, so that nothing changes to and fro; a piece that was not in the last picture begins in its right shape. */
  #shape(S, i, d, a, b) {
    const s = S[i] ||= { now: 0, mark: -9 };
    if (s.mark !== this.mark) { const at = this.jump || s.mark < this.mark - 1 ? 9 : s.now; s.now = d < a * (at === 0 ? 1.03 : 1) ? 0 : d < b * (at <= 1 ? 1.03 : 1) ? 1 : 2; s.mark = this.mark; }
    return s.now;
  }
  #put(m, range) { if (!range[1]) return; const k = m._multiDrawCount++; m._multiDrawStarts[k] = range[0] * m.userData.size; m._multiDrawCounts[k] = range[1]; }
  #show(camera, x, z, all = false, side = null, store = camera === this.camera ? this : null) { // all = seen from above, nothing hides anything; side = mirror image in a pane: only what stands before it; store: where the shapes of this view are remembered. x, z = where the eye is
    const v = this.vis, sees = side ? r => before(r, side) && v.sees(r) : r => v.sees(r), any = side ? it => it.rects.some(sees) : it => v.any(it), k = this.Q.near, soft = side && !side.silver && !this.Q.live, [one, two] = this.model.lod, up = all ? Math.max(camera.matrixWorld.elements[13] - CUT, 0) : 0;
    if (side) v.before(camera, side); else if (!all) v.look(camera, x, z);
    for (const m of this.joins) m._multiDrawCount = 0; const S = store && (store.shapes ||= []), C = store && (store.sits ||= []);
    for (const it of this.items) { // the nearest part in view decides how fine a piece is drawn
      const on = all ? !it.ceiling : any(it), m = it.join; if (!on) continue; let range = it.whole;
      if (it.lod && soft) range = it.lod.at(-1);   // a pale image in glass: always the lightest shape
      else if (it.lod) { let d = camera ? 1e9 : 99; if (camera) for (const r of it.rects) { const q = Math.hypot(Math.max(r[0] - x, 0, x - r[2]), Math.max(r[1] - z, 0, z - r[3]), up); if (q < d && (all || it.rects.length === 1 || sees(r))) d = q; } range = it.lod[S ? this.#shape(S, it.n, d, one * k, two * k) : d < one * k ? 0 : d < two * k ? 1 : 2]; }
      this.#put(m, range);
    }
    const g = this.glass; for (const it of farToNear(g.list.filter(it => all || any(it)), x, z)) { this.#put(g.all, it.range); if (it.echo) this.#put(g.floor, it.range); if (it.striped && g.marks) this.#put(g.marks, it.range); }
    for (const m of this.joins) m.visible = m._multiDrawCount > 0;
    for (const c of this.chairs) {
      const on = [[], [], []], echo = []; c.list.forEach((s, i) => {
        if (!all && !any(s)) return; echo.push(i); const d = Math.hypot(s.x - x, s.z - z, up), j = !camera || side ? 2 : C ? this.#shape(C, s.n, d, NEAR * k, MID * k) : d < NEAR * k ? 0 : d < MID * k ? 1 : 2; on[j].push(i);
      });
      [c.near, c.mid, c.far].forEach((g, j) => this.#fill(g, c.list, on[j])); this.#fill(c.echo, c.list, echo); this.#fill(c.net, c.list, echo);
    }
  }
  #fill(g, list, on) { const key = on.join(); if (key === g.key) return; g.key = key; on.forEach((i, k) => { const s = list[i]; g.matrix.array.set(s.m, k * 16); g.seat.array.set([s.first, s.room], k * 2); }); g.matrix.needsUpdate = g.seat.needsUpdate = true; for (const m of g.meshes) { m.count = on.length; m.visible = on.length > 0; } }
  #sunlight() { // all pieces in their finest form, the ceilings are replaced by one flat roof
    if (!this.sun) return; this.sunOld = false; const near = this.Q.near, sky = this.skyBox, on = sky.visible, lid = this.lid.visible; this.Q.near = 99; sky.visible = this.lid.visible = false;
    this.#aside(() => this.#passes(() => { this.#show(this.sun.camera, 10.6, 12.6, true); this.sun.draw(); })); this.Q.near = near; sky.visible = on; this.lid.visible = lid; this.ease = 40;
  }
  #passes(draw) { const e = U.uExposure.value, p = U.uPaper.value.w, g = U.uGrow.value, c = this.covers.map(m => m.visible), info = this.mirror.uniforms.uMirrorInfo.value, on = info.z, panes = U.uPanePlane.value, w = panes.map(q => q.w); info.z = 0; panes.forEach(q => { q.w = 0; }); U.uPaper.value.w = 0; U.uGrow.value = 1; this.covers.forEach(m => { m.visible = false; }); draw(); panes.forEach((q, i) => { q.w = w[i]; }); U.uExposure.value = e; U.uPaper.value.w = p; U.uGrow.value = g; info.z = on; this.covers.forEach((m, i) => { m.visible = c[i]; }); }
  render(dt = 0) {
    if (!this.ready) return; const t0 = performance.now(), R = this.renderer, c = this.camera, info = R.info; info.reset(); this.besides = [0, 0]; let busy = false, light = 0;
    if (this.still.n === 0 && !this.busy) this.pace?.tick(dt * 1000);
    for (const m of this.movers) if (m.open !== m.target) { const w = m.kind === 'lift' ? 3.2 : 4.4, h = Math.min(dt, .05); m.speed += ((m.target - m.open) * w * w - 2 * w * m.speed) * h; m.open += m.speed * h; if (Math.abs(m.open - m.target) < .0004 && Math.abs(m.speed) < .004) { m.open = m.target; m.speed = 0; this.sunOld = true; } m.open = clamp(m.open, 0, 1); this.#place(m); this.#walls(); busy = true; }
    if (this.sunOld && (this.sunNow > 0 || this.clock.to.sun > 0) && !busy) this.#sunlight();
    if (this.clock.t < 1) { this.clock.t = Math.min(1, this.clock.t + dt / this.clock.span); if (this.clock.t >= 1) { this.clock.from = this.clock.to; if (this.clock.to.name !== this.time) this.#turn(this.time); } this.#mix(); light = 1; }
    c.updateMatrixWorld(); const p = c.matrixWorld.elements, x = p[12], y = p[13], z = p[14], above = y > CUT && (this.planView || this.grow < 1), top = above || this.grow < 1, want = top ? this.#topEv() : this.#wantEv(x, z);
    if (this.ev == null || this.cut || this.fixed) this.off = 0; else if (top !== this.wasTop) this.off = this.ev - want; this.wasTop = top; this.off = Math.abs(this.off) < .0004 ? 0 : this.off * Math.exp(-dt / .45); this.ev = want + this.off; // only between the drawing and the rooms the eye takes a moment
    const S = this.Q.steady && !this.Q.live ? this.steady ||= new Steady(R) : null; if (this.cut || above !== this.wasAbove || Math.hypot(x - this.at.x, z - this.at.z) > Math.max(.8, y / 3)) this.steady?.forget(); const cut = this.cut; this.cut = false; this.mark = (this.mark || 0) + 1; this.jump = cut || above !== this.wasAbove; this.wasAbove = above; this.at.set(x, y, z); U.uExposure.value = 2 ** this.ev;
    if (this.probes.dirty.size) { const q = this.clock, t = q.t; q.t = 1; this.#mix(); this.#aside(() => this.#passes(() => this.probes.update(x, z))); q.t = t; this.#mix(); } if (this.probes.way.size) { this.#aside(() => this.probes.fade(dt)); light = 1; } // the reflections of the new time are taken at once and faded in
    const key = `${Array.from(p, v => v.toFixed(5))}${c.fov.toFixed(3)}${R.domElement.width}${this.grow}${this.ev.toFixed(4)}`, rest = !busy && !light && !this.drift && key === this.still.key && !this.fixed; this.still.key = key; this.still.n = rest ? this.still.n + 1 : 0;
    this.covers.forEach(m => { m.visible = above; }); this.lid.visible = !above && this.grow >= 1; this.#images(c, x, z, above, cut || this.fixed ? 9 : dt); this.#show(c, x, z, above);
    const paper = clamp(above ? 1 : (1 - this.grow) * 4, 0, 1), s = this.sheet; U.uPaper.value.set(.957, .945, .922, paper); s.visible = this.grow < .62; s.material.uniforms.strength.value = 1 - smooth(clamp((this.grow - .1) / .5, 0, 1));
    this.busy = busy || light > 0; if (this.still.n > CALM) this.#refine(above, S); else if (S) this.#steady(S, c, busy || this.grow < 1 ? 1 : 0, above, light || (this.off ? 1 : 0)); else this.#frame(above, 0, 0, null);
    const st = this.stats; if (this.still.n <= 4) { st.calls = info.render.calls; st.triangles = info.render.triangles; const q = this.besides ||= [0, 0]; if (!above) this.weighs = [st.calls - q[0], st.triangles - q[1]]; } st.ms += (performance.now() - t0 - st.ms) * .1;
  }
  #steady(S, c, alive, above, light) { const ease = alive || !this.ease ? 0 : (this.ease--, 1); // glass leaves its share in alpha, so that the steady picture knows where two things lie over each other
    const scale = this.pace ? this.pace.scale : this.scale ?? 1, mark = on => { for (const m of this.panes) m.material.blendDstAlpha = on ? THREE.OneMinusSrcAlphaFactor : THREE.OneFactor; }; S.walk((jx, jy, to) => { this.#frame(above, jx, jy, to, null, mark); }, c, alive, above ? { P: this.#slant(this.slanted = (this.slanted || new THREE.Matrix4()).copy(c.projectionMatrix), c.matrixWorldInverse), far: Math.max(4, c.matrixWorld.elements[13]), plain: true, ease, light, scale } : { scale, ease });
  }
  #slant(P, inverse) { // near plane = the cut through the walls (Lengyel, oblique near plane)
    const k = new THREE.Plane(V(0, -1, 0), CUT * U.uGrow.value).applyMatrix4(inverse), a = P.elements, v = new THREE.Vector4(k.normal.x, k.normal.y, k.normal.z, k.constant), q = new THREE.Vector4((Math.sign(v.x) + a[8]) / a[0], (Math.sign(v.y) + a[9]) / a[5], -1, (1 + a[10]) / a[14]); v.multiplyScalar(2 / v.dot(q)); a[2] = v.x; a[6] = v.y; a[10] = v.z + 1; a[14] = v.w; return P;
  }
  #frame(above, jx, jy, target, number = null, mark = null) { // jx, jy: shift by parts of a pixel, number: which of the pictures that become one
    const e = this.eye, c = this.camera, R = this.renderer, P = e.projectionMatrix, w = target ? target.viewport.z : R.domElement.width, h = target ? target.viewport.w : R.domElement.height; e.matrixWorld.copy(c.matrixWorld); e.matrixWorldInverse.copy(c.matrixWorldInverse); e.near = c.near; e.far = c.far; e.fov = c.fov; e.aspect = c.aspect; P.copy(c.projectionMatrix); P.elements[8] += jx * 2 / w; P.elements[9] += jy * 2 / h; e.projectionMatrixInverse.copy(P).invert();
    if (above) { this.#slant(P, e.matrixWorldInverse); e.projectionMatrixInverse.copy(P).invert(); }
    if (!above && this.grow >= 1) if (number != null) this.#again(number, e); else if (!this.Q.live) this.#now(e);
    this.mirror.enabled = !above && this.grow >= 1; this.mirror.camera.layers.set(this.Q.live ? FULL : ECHO); this.mirror.update(R, this.scene, e, this.mirror.enabled && this.feet.look(e).depth); mark?.(true); R.setRenderTarget(target); R.render(this.scene, e); mark?.(false);
  }
  #image(s, c, k) { this.#passes(() => this.images.draw(s, this.renderer, this.scene, c, k, (e, side) => { const at = e.matrixWorld.elements; this.#show(e, at[12], at[14], false, side, s.plane); })); }
  /** The mirror images once more, shifted by a part of a pixel: in the film all of them by the shift of picture number n, else in turn, each with an evenly spread series of its own (every fourth shift of the common series falls into the same quarter of a pixel, and thin lights break into dashes). */
  #again(n, e) { const on = this.images.slots.filter(s => s.weight > 0 && (s.drawn || this.Q.live)), p = this.camera.matrixWorld.elements; if (!on.length) return;
    if (this.Q.live) for (const s of on) this.#image(s, e, 1);
    else { const k = on.length, two = k > 2 ? 2 : 1, a = e.projectionMatrix.elements, x = a[8], y = a[9], R = this.renderer.domElement, [nx, ny] = shift(n); for (let i = n * two; i < (n + 1) * two; i++) { const [jx, jy] = shift(Math.floor(i / k)); a[8] = x + (jx - nx) * 2 / R.width; a[9] = y + (jy - ny) * 2 / R.height; e.projectionMatrixInverse.copy(e.projectionMatrix).invert(); this.#image(on[i % k], e, 1); } a[8] = x; a[9] = y; e.projectionMatrixInverse.copy(e.projectionMatrix).invert(); }
    this.#show(this.camera, p[12], p[14]); }
  /** While walking: every chosen pane, from the same shifted eye as the picture itself. */
  #now(e) { const on = this.images.slots.filter(s => s.weight > 0), p = this.camera.matrixWorld.elements; if (!on.length) return; const i = this.renderer.info.render; this.#aside(() => { for (const s of on) { const a = i.calls, b = i.triangles; this.#image(s, e, this.Q.pane); s.cost = s.plane.cost = [i.calls - a, i.triangles - b]; if (!s.drawn) U.uPanePlane.value[s.i].w = 0; } }); this.#show(this.camera, p[12], p[14]); }
  #aside(draw) { const i = this.renderer.info.render, a = i.calls, b = i.triangles, q = this.besides ||= [0, 0]; draw(); q[0] += i.calls - a; q[1] += i.triangles - b; } // what is drawn besides the picture itself: the images in glass get only the room that the picture leaves under the limits
  #images(c, x, z, above, dt) { // mirror images in glass (panes.js): the same ones walking and standing, so that nothing appears or disappears when one stops
    const I = this.images; if (above || this.grow < 1) { this.drift = false; return I.off(); } this.drift = I.aim(c, this.vis.look(c, x, z), dt, this.Q.panes, this.Q.live ? null : this.weighs);
    if (this.Q.live) for (const s of I.slots) if (s.weight > 0) this.#image(s, c, 1);
  }
  /** nothing moves and the picture is finished */
  get settled() { return this.still.n > CALM + 1 + this.Q.still; }
  /** For stills and the film: the picture of this moment at once, the mean of k pictures that are each shifted by a part of a pixel. */
  exact(k = 4) { const y = this.camera.matrixWorld.elements[13], n = this.still.n; for (let i = 0; i < k; i++) { this.still.n = CALM + 1 + i; this.#refine(y > CUT && (this.planView || this.grow < 1)); } this.still.n = n; }
  #refine(above, steady = null) { // nobody moves: many pictures, each shifted by a part of a pixel, become one clean picture; then the graphics chip rests
    const R = this.renderer, n = this.still.n - CALM - 1, N = this.Q.still; if (n > N) return; const w = R.domElement.width, h = R.domElement.height;
    if (!this.acc) {
      const o = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, generateMipmaps: false }; this.one = this.steady?.one || new THREE.WebGLRenderTarget(w, h, { ...o, samples: 4 }); this.acc = new THREE.WebGLRenderTarget(w, h, { ...o, depthBuffer: false });
      const vertexShader = 'void main() { gl_Position = vec4(position.xy, 0., 1.); }', quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; this.flat = new THREE.Scene(); this.flat.add(quad); this.quad = quad;
      this.add = new THREE.ShaderMaterial({ uniforms: { t: { value: this.one.texture }, k: { value: 1 } }, vertexShader, fragmentShader: 'uniform sampler2D t; uniform float k; void main() { gl_FragColor = vec4(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb, k); }', transparent: true, depthTest: false, depthWrite: false });
      this.lens = new Lens(R); this.show = new THREE.ShaderMaterial({ uniforms: { ...this.lens.uniforms, t: { value: this.acc.texture }, uLut: U.uLut, uExposure: U.uExposure, uView: U.uView, uDither: U.uDither }, vertexShader, fragmentShader: `uniform sampler2D t; ${VIEW} ${LENS} void main() { vec2 size = vec2(textureSize(t, 0)); gl_FragColor = vec4(lens(texelFetch(t, ivec2(gl_FragCoord.xy), 0).rgb, gl_FragCoord.xy / size, size.x / size.y) + noise(), 1.); }`, depthTest: false, depthWrite: false });
    }
    for (const t of [this.acc, this.one]) if (t.width !== w || t.height !== h) t.setSize(w, h);
    const d = U.uDither.value, cam = this.flatCam ||= new THREE.Camera(); U.uDither.value = 0; this.one.viewport.set(0, 0, w, h); this.#frame(above, ...shift(n), this.one, n); U.uDither.value = d;
    R.autoClear = false; this.add.uniforms.k.value = 1 / (n + 1); this.quad.material = this.add; R.setRenderTarget(this.acc); R.render(this.flat, cam); R.setRenderTarget(null); if (steady) steady.rest(this.acc.texture, smooth((n + 1) / (N + 1))); else { const on = this.Q.live && !above; if (on) this.lens.look(this.acc.texture, w, h); this.lens.uniforms.uLens.value.set(...(on ? LENS_ON : [0, 0, 0])); R.autoClear = false; this.quad.material = this.show; R.render(this.flat, cam); } R.autoClear = true;
  }
}
