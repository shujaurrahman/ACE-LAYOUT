// Stand-in for pilot.js with the same interface (web/ENGINE.md). It walks through walls and knows no way round furniture.
// For writing and testing the interface: ?pilot=mock. Never part of the delivered viewer.
const { PI } = Math, mix = (a, b, t) => a + (b - a) * t, soft = t => t * t * (3 - 2 * t), clamp = (v, a, b) => Math.min(b, Math.max(a, v));
const WALK = /^(Key[WASDQR]|Arrow.*|Shift.*)$/, FLOOR = { CAFETERIA: 'terrazzo', 'FEMALE-TOILET': 'tile', 'MALE-TOILET': 'tile', COLLAB: 'carpet', WAITING: 'carpet' };

export class Pilot {
  constructor(office, canvas) {
    const P = office.plan, [x, z, yaw] = P.start;
    Object.assign(this, { office, canvas, mode: 'walk', enabled: true, listeners: {}, keys: new Set(), pose: { x, y: P.eye, z, yaw, pitch: 0 }, walked: 0, foot: 'right', time: 0, left: null });
    this.tour = { playing: false, direction: 1, speed: 1, frame: 1, frames: P.tour.frames, stop: 0, stops: P.tour.stops };
    fetch(office.data + P.tour.file).then(r => r.arrayBuffer()).then(b => { this.track = new Float32Array(b); });
    office.fovAcross(P.fov); this.where(true);
    addEventListener('keydown', e => {
      if (e.metaKey || e.ctrlKey || e.altKey || e.target.closest?.('dialog, textarea, input:not([type=range])') || (e.target.matches?.('input') && e.code.startsWith('Arrow'))) return;
      if (this.mode === 'opening') { if (WALK.test(e.code) || /^(Space|Enter|Escape)$/.test(e.code)) this.skipOpening(); } else this.key(e);
    });
    addEventListener('keyup', e => this.keys.delete(e.code));
    this.pointers();
  }
  on(n, f) { (this.listeners[n] ||= []).push(f); return () => { this.listeners[n] = this.listeners[n].filter(g => g !== f); }; }
  emit(n, v) { for (const f of this.listeners[n] || []) f(v); }
  set(mode) { if (mode !== this.mode) { this.mode = mode; this.emit('mode', mode); } }

  key(e) {
    if (!this.enabled || !WALK.test(e.code)) return;
    if (this.mode === 'tour' && !e.code.startsWith('Shift')) this.leaveTour();
    if (e.code === 'KeyQ') this.turnRound(); else if (e.code === 'KeyR') this.home(); else this.keys.add(e.code);
    this.goal = null; this.emit('target', null);
  }
  // For every long way: cover the picture, change the place, show it again.
  async far(change) { this.emit('fade', { on: true, ms: 220 }); await new Promise(r => setTimeout(r, 240)); change(); this.emit('fade', { on: false, ms: 420 }); }
  pointers() {
    const c = this.canvas, down = new Map();
    c.addEventListener('pointerdown', e => { down.set(e.pointerId, { x: e.clientX, y: e.clientY, x0: e.clientX, y0: e.clientY, stick: e.pointerType === 'touch' && e.clientX < c.clientWidth / 2 }); try { c.setPointerCapture(e.pointerId); } catch { /* made by a test */ } });
    c.addEventListener('pointermove', e => {
      const d = down.get(e.pointerId); if (!d || !this.enabled) return;
      if (d.stick) { if (Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 8) { this.stick = { active: true, x: d.x0, y: d.y0, dx: clamp((e.clientX - d.x0) / 48, -1, 1), dy: clamp((e.clientY - d.y0) / 48, -1, 1) }; this.emit('stick', this.stick); } }
      else { this.pose.yaw += (e.clientX - d.x) * .004; this.pose.pitch = clamp(this.pose.pitch + (e.clientY - d.y) * .004, -1.2, 1.2); }
      d.x = e.clientX; d.y = e.clientY;
    });
    const up = e => {
      const d = down.get(e.pointerId); down.delete(e.pointerId); if (!d) return;
      if (d.stick && this.stick) { this.stick = null; return this.emit('stick', { active: false, x: 0, y: 0, dx: 0, dy: 0 }); }
      if (this.mode === 'opening') return this.skipOpening();
      if (e.type === 'pointercancel' || !this.enabled || Math.hypot(e.clientX - d.x0, e.clientY - d.y0) > 6) return;
      const hit = this.office.pick(e.clientX / c.clientWidth * 2 - 1, 1 - e.clientY / c.clientHeight * 2); if (!hit) return;
      if (this.mode === 'plan') { if (hit.room) this.goTo(hit.room); }
      else if (hit.mover) this.office.move(hit.mover, this.office.movers.find(m => m.id === hit.mover).target ? 0 : 1);
      else if (hit.floor) this.walkTo(hit.point.x, hit.point.z);
    };
    c.addEventListener('pointerup', up); c.addEventListener('pointercancel', up);
  }

  place(id) { const P = this.office.plan; return P.rooms.find(r => r.id === id) || P.areas.find(a => a.id === id); }
  where(first) {
    const id = this.office.roomAt(this.pose.x, this.pose.z); if (!id || id === this.room?.id) return;
    this.room = { id, name: this.place(id).name }; if (!first) this.emit('room', this.room);
  }
  startOpening() { this.time = 0; this.set('opening'); }
  skipOpening() { if (this.mode === 'opening' && !this.skipped) { this.skipped = true; this.far(() => { this.time = 8; }); } }
  goTo(id) { const [x, z, yaw] = this.place(id).enter; this.setPlanView(false); if (this.mode === 'tour') this.leaveTour(); Object.assign(this.pose, { x, z, yaw, pitch: 0 }); this.goal = null; this.where(); }
  walkTo(x, z) { this.goal = { x, z }; this.emit('target', { x, z }); }
  turnRound() { this.turn = this.pose.yaw + PI; }
  home() { const [x, z, yaw] = this.office.plan.start, go = () => { Object.assign(this.pose, { x, z, yaw, pitch: 0 }); this.where(); }; if (Math.hypot(x - this.pose.x, z - this.pose.z) > 2) this.far(go); else go(); }
  setPlanView(on) { if (on === (this.mode === 'plan')) return; if (on && this.mode === 'tour') this.leaveTour(); this.office.setPlanView(on); this.set(on ? 'plan' : 'walk'); }

  told() { this.emit('tour', this.tour); }
  playTour({ direction = 1, speed = this.tour.speed, from } = {}) {
    const t = this.tour; this.setPlanView(false); if (from != null) t.frame = from; if (direction > 0 && t.frame >= t.frames) t.frame = 1; if (direction < 0 && t.frame <= 1) t.frame = t.frames;
    Object.assign(t, { playing: true, direction, speed }); this.left = null; this.set('tour'); this.told();
  }
  pauseTour() { this.tour.playing = false; this.told(); }
  setTourSpeed(v) { this.tour.speed = clamp(v, .5, 2); this.told(); }
  seekTour(f) { this.tour.frame = clamp(f, 1, this.tour.frames); this.set('tour'); this.atStop(); this.told(); }
  // The real one glides to a near stop; this one is there at once, and covers the picture when the stop is far.
  begin(s) { return Math.max(1, s.frame - s.hold * this.office.plan.tour.fps); }
  toStop(s) { const f = this.begin(s), go = () => this.seekTour(f); if (Math.abs(f - this.tour.frame) > 300) this.far(go); else go(); }
  nextStop() { const t = this.tour; this.toStop(t.stops.find(s => this.begin(s) > t.frame + 1) || t.stops.at(-1)); }
  prevStop() { const t = this.tour; this.toStop(t.stops.findLast(s => s.frame < t.frame - 1) || t.stops[0]); }
  leaveTour() { if (this.mode !== 'tour') return; this.left = this.tour.frame; this.tour.playing = false; this.set('walk'); this.told(); }
  returnToTour() { const go = () => this.playTour({ direction: this.tour.direction, from: this.left ?? 1 }); this.far(go); }
  // The last stop that was reached in the direction of travel.
  atStop() { const t = this.tour, n = t.stops.length, i = t.direction > 0 ? Math.max(0, t.stops.findLastIndex(s => this.begin(s) <= t.frame + .01)) : t.stops.findIndex(s => s.frame >= t.frame - .01), k = i < 0 ? n - 1 : i, was = t.stop; t.stop = k; return k !== was; }

  update(dt) {
    const p = this.pose, P = this.office.plan, cam = this.office.camera, k = this.keys, has = (...c) => c.some(x => k.has(x)); let moved = 0;
    if (this.mode === 'opening') {
      this.time += dt; const t = clamp(this.time / 8, 0, 1), s = soft(clamp((t - .45) / .55, 0, 1)); this.office.setGrow(clamp((t - .1) / .5, 0, 1));
      cam.position.set(mix(10.6, p.x, s), mix(27, p.y, s), mix(13.4, p.z, s)); cam.rotation.set(mix(-PI / 2, 0, s), mix(0, p.yaw - PI / 2, s), 0);
      if (t >= 1) { this.office.setGrow(1); this.set('walk'); } return;
    }
    if (this.mode === 'plan') { cam.position.set(10.6, 23, 33); cam.rotation.set(-.86, 0, 0); return; }
    if (this.mode === 'tour') {
      const t = this.tour; if (t.playing) { t.frame = clamp(t.frame + dt * P.tour.fps * t.speed * t.direction, 1, t.frames); if (this.atStop()) this.told(); if (t.frame === (t.direction > 0 ? t.frames : 1)) this.pauseTour(); }
      if (this.track) { const i = Math.floor(t.frame - 1) * 4, a = this.track; moved = Math.hypot(a[i] - p.x, a[i + 1] - p.z); Object.assign(p, { x: a[i], z: a[i + 1], yaw: a[i + 2], pitch: a[i + 3] }); if (moved > .5) moved = 0; }
    } else {
      const v = P.speed * (has('ShiftLeft', 'ShiftRight') ? 2 : 1) * dt, f = has('KeyW', 'ArrowUp') - has('KeyS', 'ArrowDown') - (this.stick?.dy || 0), s = has('KeyD') - has('KeyA') + (this.stick?.dx || 0);
      p.yaw += (has('ArrowLeft') - has('ArrowRight')) * 1.6 * dt; if (this.turn != null) { p.yaw += (this.turn - p.yaw) * Math.min(1, dt * 7); if (Math.abs(this.turn - p.yaw) < .01) this.turn = null; }
      if (f || s) { const x = (Math.cos(p.yaw) * f + Math.sin(p.yaw) * s) * v, z = (-Math.sin(p.yaw) * f + Math.cos(p.yaw) * s) * v; p.x += x; p.z += z; moved = Math.hypot(x, z); }
      else if (this.goal) { const dx = this.goal.x - p.x, dz = this.goal.z - p.z, d = Math.hypot(dx, dz); if (d < .05) { this.goal = null; this.emit('target', null); } else { const m = Math.min(v, d); p.x += dx / d * m; p.z += dz / d * m; moved = m; } }
    }
    this.walked += moved; if (this.walked > .72) { this.walked = 0; this.foot = this.foot === 'left' ? 'right' : 'left'; this.emit('step', { floor: FLOOR[this.room.id] || (/^WS-|CABIN|MEETING|CONFERENCE/.test(this.room.id) ? 'carpet' : 'stone'), foot: this.foot, pace: moved / dt }); }
    this.where(); this.office.setVisitor(p.x, p.z); cam.position.set(p.x, p.y, p.z); cam.rotation.set(p.pitch, p.yaw - PI / 2, 0);
  }
}
