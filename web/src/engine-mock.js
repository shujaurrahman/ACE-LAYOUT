// Stand-in for engine.js with the same interface (web/ENGINE.md): plain boxes from plan.json, no materials, no baked light.
// For writing and testing the pilot and the interface. Never part of the delivered viewer.
import * as THREE from 'three';

const COLOR = { wall: 0xe9e4da, column: 0xded8cc, shaft: 0xcfc9bd, glass: 0x9fc3cf, stair: 0xbdb7ab, furniture: 0xb08d68, seat: 0x3d4a4e };
const mix = (a, b, t) => a + (b - a) * t, ease = t => t * t * (3 - 2 * t);

export class Office {
  constructor(canvas, { data = 'data/', quality = 'auto' } = {}) {
    this.canvas = canvas; this.data = data; this.quality = quality; this.time = 'day'; this.movers = []; this.stats = { calls: 0, triangles: 0, ms: 0, ratio: 1 };
    this.listeners = {}; this.leaves = []; this.planView = false; this.grow = 1;
    this.renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
    this.scene = new THREE.Scene(); this.scene.background = new THREE.Color(0xdfe6ea);
    this.camera = new THREE.PerspectiveCamera(60, 1, .05, 120); this.camera.rotation.order = 'YXZ'; this.across = 84;
  }
  on(n, f) { (this.listeners[n] ||= []).push(f); return () => { this.listeners[n] = this.listeners[n].filter(g => g !== f); }; }
  emit(n, v) { for (const f of this.listeners[n] || []) f(v); }

  async load(progress = () => {}) {
    progress({ loaded: 0, total: 2, step: 'plan' });
    const P = this.plan = await (await fetch(this.data + 'plan.json')).json();
    progress({ loaded: 1, total: 2, step: 'drawing' });
    const s = this.scene, box = (x0, y0, z0, x1, y1, z1, mat) => { const m = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), mat); m.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2); return m; };
    s.add(new THREE.HemisphereLight(0xffffff, 0x9a8f80, 2.2)); const sun = new THREE.DirectionalLight(0xfff2dd, 1.6); sun.position.set(12, 14, 10); s.add(sun); this.sun = sun;
    const map = await new THREE.TextureLoader().loadAsync(this.data + P.map.file); map.colorSpace = THREE.SRGBColorSpace; map.anisotropy = 8;
    const r = P.map.rect, floor = new THREE.Mesh(new THREE.PlaneGeometry(r[2] - r[0], r[3] - r[1]).rotateX(-Math.PI / 2), new THREE.MeshBasicMaterial({ map, color: 0xd8d2c8 }));
    floor.position.set((r[0] + r[2]) / 2, 0, (r[1] + r[3]) / 2); floor.userData.floor = true; s.add(floor);
    this.solid = new THREE.Group(); s.add(this.solid); const mats = {};
    for (const k in COLOR) mats[k] = new THREE.MeshLambertMaterial({ color: COLOR[k], transparent: k === 'glass', opacity: k === 'glass' ? .35 : 1, side: THREE.DoubleSide });
    for (const o of P.solids) {
      const g = new THREE.ExtrudeGeometry(new THREE.Shape(o.ring.map(([x, z]) => new THREE.Vector2(x, -z))), { depth: o.y1 - o.y0, bevelEnabled: false }).rotateX(-Math.PI / 2);
      const m = new THREE.Mesh(g, mats[o.kind]); m.position.y = o.y0; m.userData.solid = o; this.solid.add(m);
    }
    this.ceiling = new THREE.Group(); s.add(this.ceiling);
    for (const o of [...P.rooms, { ring: P.outline, ceil: 3.02 }]) { const g = new THREE.ShapeGeometry(new THREE.Shape(o.ring.map(([x, z]) => new THREE.Vector2(x, -z)))).rotateX(Math.PI / 2); g.scale(1, 1, -1); const m = new THREE.Mesh(g, new THREE.MeshLambertMaterial({ color: 0xf4f1ea, side: THREE.DoubleSide })); m.position.y = o.ceil; this.ceiling.add(m); }
    for (const d of P.doors) {
      const mv = { id: d.id, kind: 'door', room: d.rooms[0], name: d.leads, at: [(d.opening[0] + d.opening[2]) / 2, 1.05, (d.opening[1] + d.opening[3]) / 2], open: d.rest, target: d.rest }; this.movers.push(mv);
      for (const l of d.leaves) {
        const g = new THREE.Group(); g.position.set(l.hinge[0], 0, l.hinge[1]);
        const a = Math.atan2(-l.shut[1], l.shut[0]), b = Math.atan2(-l.open[1], l.open[0]); let turn = b - a; turn = Math.atan2(Math.sin(turn), Math.cos(turn));
        const leaf = box(0, .004, turn > 0 ? 0 : -l.t, l.w, l.h, turn > 0 ? l.t : 0, mats[d.kind === 'glass' || d.kind === 'double' ? 'glass' : 'furniture']); leaf.userData.mover = d.id; g.add(leaf); this.scene.add(g);
        this.leaves.push({ mv, set: o => { g.rotation.y = a + turn * o; } });
      }
    }
    for (const d of P.lifts) {
      const [x0, z0, x1, z1] = d.opening, mv = { id: d.id, kind: 'lift', room: 'LIFT-LOBBY', name: d.id, at: [(x0 + x1) / 2, 1.05, (z0 + z1) / 2], open: 0, target: 0 }; this.movers.push(mv);
      for (const k of [-1, 1]) { const w = (x1 - x0) / 2, leaf = box(0, .004, 0, w, 2.1, .04, mats.shaft), at = k < 0 ? x0 : x0 + w; leaf.position.set(at + w / 2, 1.05, z0 + .03); leaf.userData.mover = d.id; this.scene.add(leaf); this.leaves.push({ mv, set: o => { leaf.position.x = at + w / 2 + k * w * .95 * o; } }); }
    }
    this.ray = new THREE.Raycaster(); this.resize(); progress({ loaded: 2, total: 2, step: 'ready' });
  }
  fovAcross(deg) { this.across = deg; this.resize(); }
  resize() {
    const w = this.canvas.clientWidth || innerWidth, h = this.canvas.clientHeight || innerHeight, a = w / h; this.stats.ratio = Math.min(devicePixelRatio, 1.5);
    this.renderer.setPixelRatio(this.stats.ratio); this.renderer.setSize(w, h, false); this.camera.aspect = a;
    this.camera.fov = Math.min(2 * Math.atan(Math.tan(this.across * Math.PI / 360) / a) * 180 / Math.PI, 72); this.camera.updateProjectionMatrix();
  }
  move(id, target) { for (const m of this.movers) if (m.id === id && m.target !== target) { m.target = target; this.emit('mover', { id, kind: m.kind, opening: target > m.open }); } }
  setTime(name) { this.time = name; const c = { day: [0xdfe6ea, 2.2, 1.6], sunset: [0xe8b48c, 1.5, .8], night: [0x1a2230, 1.0, 0] }[name]; this.scene.background.set(c[0]); this.scene.children[0].intensity = c[1]; this.sun.intensity = c[2]; }
  setVisitor(x, z) { this.visitor = [x, z]; }
  setPlanView(on) { this.planView = on; this.ceiling.visible = !on && this.grow > .98; }
  setGrow(t) { this.grow = t; const y = Math.max(ease(t), .002); this.solid.scale.y = y; for (const l of this.leaves) l.mv.hidden = t < .98; this.scene.traverse(o => { if (o.userData.mover) o.visible = t >= .98; }); this.ceiling.visible = !this.planView && t > .98; }
  roomAt(x, z) {
    const inside = r => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };
    return this.plan.rooms.find(r => inside(r.ring))?.id ?? this.plan.areas.find(a => x >= a.rect[0] && x <= a.rect[2] && z >= a.rect[1] && z <= a.rect[3])?.id ?? null;
  }
  pick(nx, ny) {
    this.camera.updateMatrixWorld(); this.ray.setFromCamera(new THREE.Vector2(nx, ny), this.camera);
    const hit = this.ray.intersectObjects(this.scene.children, true).find(h => h.object.visible && h.object.parent?.visible !== false && !(this.planView && h.point.y > 2.695)); if (!hit) return null;
    const n = hit.face.normal.clone().transformDirection(hit.object.matrixWorld);
    return { point: { x: hit.point.x, y: hit.point.y, z: hit.point.z }, normal: { x: n.x, y: n.y, z: n.z }, floor: !!hit.object.userData.floor, mover: hit.object.userData.mover || null, room: this.roomAt(hit.point.x, hit.point.z) };
  }
  render(dt) {
    const t0 = performance.now();
    for (const m of this.movers) if (m.open !== m.target) { m.open += (m.target - m.open) * (1 - Math.exp(-4 * dt)); if (Math.abs(m.open - m.target) < .002) m.open = m.target; }
    for (const l of this.leaves) l.set(l.mv.open);
    this.renderer.render(this.scene, this.camera); const i = this.renderer.info.render; Object.assign(this.stats, { calls: i.calls, triangles: i.triangles, ms: mix(this.stats.ms, performance.now() - t0, .1) });
  }
}
