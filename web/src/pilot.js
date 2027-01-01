// Moves the visitor and the camera: free walk, click to walk, doors near by, guided tour, plan view, opening (web/ENGINE.md, "Pilot").
// Nothing jumps in here: a value follows its goal through a soft spring (`Soft`), or the picture is covered first (event `fade`).
import { Walker, buildWorld, roomAt, inside, away } from './walk.js';
import { Soft, Tour } from './tour.js';
import { Input } from './input.js';

const { PI, min, max, abs, hypot, sin, cos, tan, atan, atan2, exp, sqrt, round } = Math, TAU = 2 * PI, DEG = PI / 180;
const clamp = (v, a, b) => v < a ? a : v > b ? b : v, smooth = t => t * t * (3 - 2 * t);
const turnTo = (a, b) => b - a - TAU * round((b - a) / TAU);               // the shorter way round from angle a to b
const heading = (a, b) => atan2(a.z - b.z, b.x - a.x);                     // yaw of somebody who stands in a and looks at b

const RUN = 2.2, GAZE = -.0286;                                            // m/s with Shift; where the eye rests, a little below the horizon: the pitch the tour begins with
const TILT = 72 * DEG, KEY_TURN = 80 * DEG, HEAD_TURN = 85 * DEG;           // limit of looking up and down; speed of the turning keys; of the head on the way to a clicked place
const COMES = 2.1, GONE = 3.5;                                             // metres: a door opens for somebody who comes; shuts again when they are this far away
const HAND = 1.5;                                                          // seconds the look stays where the hand has put it, before the way or the tour leads it again
const LONG = 3.5;                                                          // metres: up to here a glide, further away the picture is covered for a jump

// What one walks on, for the sound of the steps: from model/floors.py, plan.json does not say it
const CARPET = [[0, 0, 11, 2.998], [11.4, 0, 18, 2.998], [13.894, 0, 22, 9.872], [9.4, 7.238, 12.395, 9.829], [13.894, 16.557, 22, 19.358], [13.898, 10.95, 16.257, 15.679], [9.508, 17.378, 12.395, 18.448]];
const floorAt = (id, x, z) => id === 'CAFETERIA' ? 'terrazzo' : /MALE-TOILET$/.test(id) ? 'tile' : /^(HEAD-)?CABIN|^MEETING|^CONFERENCE/.test(id) || CARPET.some(r => x > r[0] && x < r[2] && z > r[1] && z < r[3]) ? 'carpet' : 'stone';

export class Pilot {
  mode = 'walk'; room = null; doors = {};                                  // doors: { id: open 0…1 } at this moment, for the walker
  #on = {}; #enabled = true; #clock = 0; #fov = 0; #above = false; #later = null; #held = false;      // held: a key or the stick is down since before the tour, it does not end it
  #ahead = new Soft(0, 10); #right = new Soft(0, 10); #turn = new Soft(0, 8);      // m/s along and across the line of sight; rad/s of the turning keys
  #want = { yaw: 0, pitch: 0 }; #yaw = new Soft(0, 22); #pitch = new Soft(0, 22);  // where to look, and the look that follows. In the tour both count from the route
  #speed = { x: 0, z: 0, yaw: 0, pitch: 0 }; #aim = { x: 0, z: 0 };        // measured from picture to picture; what the keys ask for
  #still = 9; #roll = 0; #spin = null;                                     // seconds since the hand moved the look; metres the wheel still asks for; seconds of turning round
  #way = null; #glide = null; #flight = null; #fade = null; #orbit; #leaf = {};
  #sought = -9; #stride = .3; #foot = 'right'; #new = 0;

  constructor(office, canvas) {
    const plan = office.plan, world = buildWorld(plan), [x, z, yaw] = plan.start; Object.assign(this, { office, canvas, plan, walker: new Walker(world) });
    for (const d of world.doors) {
      const m = office.movers.find(m => m.id === d.id) || { open: d.rest, target: d.rest }; this.doors[d.id] = m.open;
      this.#leaf[d.id] = { ...d, m, opening: [...plan.doors, ...plan.lifts].find(e => e.id === d.id).opening, sweep: Array.from({ length: 11 }, (_, i) => d.leaves(i / 10)).flat(), again: 0 };
    }
    this.pose = { x, y: plan.eye, z, yaw, pitch: GAZE }; this.#orbit = new Orbit(plan.bounds); this.#stand(this.pose); this.#show(this.pose, plan.fov);
    this.tour = new Tour(plan.tour, () => this.#emit('tour', this.tour));
    fetch(office.data + plan.tour.file).then(r => r.ok ? r.arrayBuffer() : Promise.reject(r.status)).then(b => { this.tour.load(new Float32Array(b)); this.#later?.(); }).catch(e => console.error('The tour could not be loaded:', e));
    office.on('mover', e => this.#emit('door', e));
    this.input = new Input(canvas, {
      look: (dx, dy, touch) => this.#look(dx, dy, touch), click: (x, y) => this.#click(x, y), wheel: (d, x, y) => this.#wheel(d, x, y), key: code => this.#key(code),
      pinch: (k, x, y, dx, dy) => { if (!this.#flight) { this.#orbit.zoom(1 / k, this.#floor(x - dx, y - dy, this.#orbit.camera())); this.#pan(dx, dy, x, y); } }, pan: (dx, dy, x, y) => this.#pan(dx, dy, x, y),
      stick: s => { if (!s.active || this.mode !== 'opening' && !this.#flight) this.#emit('stick', s); },
    });
  }

  on(name, fn) { (this.#on[name] ||= new Set()).add(fn); return () => this.#on[name].delete(fn); }
  #emit(name, value) { for (const fn of [...this.#on[name] || []]) fn(value); }
  get enabled() { return this.#enabled; }
  set enabled(on) { this.#enabled = this.input.enabled = !!on; }

  /** Once per picture, before office.render(dt). */
  update(dt) {
    dt = min(dt, .1); if (!(dt > 0)) return; this.#clock += dt; this.#still += dt;
    for (const id in this.#leaf) this.doors[id] = this.#leaf[id].m.open;
    if (this.#fade) this.#fading(dt);
    const { pose, office } = this, was = { ...pose }, v = this.#speed;
    if (this.#flight) this.#fly(dt); else if (this.mode === 'plan') this.#circle(dt);
    else {
      if (this.#glide) this.#gliding(dt); else if (this.mode === 'tour') this.#touring(dt); else this.#walking(dt);
      v.x = (pose.x - was.x) / dt; v.z = (pose.z - was.z) / dt; v.yaw = turnTo(was.yaw, pose.yaw) / dt; v.pitch = (pose.pitch - was.pitch) / dt;
      this.#walked(dt); this.#where(dt); if (this.mode === 'walk' && !this.#glide) this.#tend(); this.#show(pose, this.plan.fov);
    }
    office.setVisitor(pose.x, pose.z);
  }

  #show(c, fov) {
    const { office } = this, cam = office.camera; cam.position.set(c.x, c.y, c.z); cam.rotation.set(c.pitch, c.yaw - PI / 2, 0); cam.updateMatrixWorld();
    if (fov !== this.#fov) office.fovAcross(this.#fov = fov);
  }
  #enter(mode) {
    if (mode === this.mode) return; if (this.mode === 'tour') { this.tour.playing = false; this.tour.seek(this.tour.frame); }      // it stays at the frame where it was left
    this.mode = mode; this.#held = mode === 'tour'; this.input.plan = mode === 'plan'; this.#emit('mode', mode);
  }
  /** Room name. A new one counts after a quarter of a second, so that it does not flicker in a doorway; inside a door frame or a lift the last one stays. */
  #where(dt, now) {
    const r = roomAt(this.plan, this.pose.x, this.pose.z); if (!r || r.id === this.room?.id) { this.#new = 0; return; }
    this.#new += dt; if (now || this.#new > .25) { this.#new = 0; this.room = { id: r.id, name: r.name }; this.#emit('room', this.room); }
  }
  #walked(dt) {
    const { pose } = this, pace = hypot(this.#speed.x, this.#speed.z); if (pace < .15) { this.#stride = .3; return; } if (pace > 3) return;
    this.#stride -= pace * dt; if (this.#stride > 0) return;
    this.#stride = .35 + .26 * pace; this.#foot = this.#foot === 'left' ? 'right' : 'left'; this.#emit('step', { floor: floorAt(this.room.id, pose.x, pose.z), foot: this.#foot, pace });
  }

  // ---- Walking -----------------------------------------------------------------------------------------------------------------------------------------

  /** Puts the visitor somewhere at once, everything at rest. */
  #stand({ x, z, yaw, pitch = GAZE }) {
    Object.assign(this.pose, { x, z, yaw, pitch }); this.#hold(yaw, pitch); for (const s of [this.#ahead, this.#right, this.#turn]) s.set(0);
    this.#roll = 0; this.#spin = null; this.#still = 9; this.#stride = .3; Object.assign(this.#speed, { x: 0, z: 0, yaw: 0, pitch: 0 }); this.#where(0, true);
  }
  /** The look rests at these angles, or comes to rest from the given speeds without swinging back. */
  #hold(yaw, pitch, vy = 0, vp = 0) { this.#want = { yaw: yaw + vy / this.#yaw.quick, pitch: pitch + vp / this.#pitch.quick }; this.#yaw.set(yaw, vy); this.#pitch.set(pitch, vp); }
  /** The springs of the free walk take over the speed the visitor has. */
  #inherit() { const { x, z } = this.#speed, c = cos(this.pose.yaw), s = sin(this.pose.yaw); this.#ahead.set(x * c - z * s); this.#right.set(x * s + z * c); }

  #walking(dt) {
    const { pose, input, plan } = this, m = input.move, keys = m.ahead || m.right, top = input.fast ? RUN : plan.speed, want = this.#want;
    if (input.turn) this.#still = 0; want.yaw += this.#turn.to(input.turn * KEY_TURN, dt) * dt;
    if (this.#spin != null) { const a = smooth(this.#spin / .9); this.#spin = min(.9, this.#spin + dt); const d = (smooth(this.#spin / .9) - a) * PI; want.yaw += d; this.#yaw.value += d; if (this.#spin === .9) this.#spin = null; }
    if (keys) { this.#roll = 0; if (this.#way) this.#halt(); }
    if (this.#way) this.#follow(dt);
    else {
      const a = this.#ahead.to(keys ? m.ahead * top : clamp(this.#roll * 3, -plan.speed, plan.speed), dt), r = this.#right.to(m.right * top, dt), left = this.#roll - a * dt; this.#roll = left * this.#roll > 0 && abs(left) > .004 ? left : 0;
      if (!keys && !this.#roll && hypot(a, r) < .003) { this.#ahead.set(0); this.#right.set(0); }
      const c = cos(pose.yaw), s = sin(pose.yaw), x = this.#aim.x = c * a + s * r, z = this.#aim.z = c * r - s * a;
      // It looks .2 s ahead and already gives way there: a wall is met softly, not with a bump
      const h = max(.2, dt), p = this.walker.step(pose, x * h, z * h, this.doors), q = this.walker.step(pose, (p.x - pose.x) * dt / h, (p.z - pose.z) * dt / h, this.doors); pose.x = q.x; pose.z = q.z;
    }
    pose.yaw = this.#yaw.to(want.yaw, dt); pose.pitch = this.#pitch.to(want.pitch, dt);
  }

  /** Walks to a place around the furniture, or as near as a body gets. look: point { x, y, z } to look at in the end. Returns false if there is no way. */
  walkTo(x, z, look = null) {
    if (this.mode === 'plan' || this.mode === 'opening' || this.#flight || this.#fade || this.#glide) return false; this.leaveTour();
    const { pose, walker, plan } = this, state = open => Object.fromEntries(Object.entries(this.#leaf).map(([id, d]) => [id, d.rest || open || d.m.target])), stay = [pose, { x: pose.x, z: pose.z }];      // doors that stand open at rest will open again
    let pts = hypot(x - pose.x, z - pose.z) < .1 ? stay : walker.path(pose, { x, z }, state(0));
    if (!pts) {                                                            // behind a door that only opens by a click: go there and look at it
      const shut = Object.values(this.#leaf).filter(d => !d.rest && !d.m.target); pts = walker.path(pose, { x, z }, state(1)); if (!pts) return false; let door;
      const mid = ({ opening: o }) => ({ x: (o[0] + o[2]) / 2, y: 1.5, z: (o[1] + o[3]) / 2 }), i = pts.findIndex(p => door = shut.find(d => hypot(mid(d).x - p.x, mid(d).z - p.z) < 1 || d.sweep.some(ring => away(ring, p.x, p.z) < plan.radius + .05))); if (i < 0) return false;
      pts = i > 1 ? pts.slice(0, i) : stay; look = mid(door);              // a metre before it, and out of the way of its leaf
    }
    const way = lane(pts.map(p => ({ x: p.x, z: p.z }))), end = way.at(way.len), a = way.at(.2), l = hypot(a.x - pose.x, a.z - pose.z) || 1, { x: vx, z: vz } = this.#speed, along = max(0, (vx * (a.x - pose.x) + vz * (a.z - pose.z)) / l);
    this.#way = { ...way, end, look, s: 0, goal: null, pace: new Soft(along, 7), head: new Soft(0, 3.2), nod: new Soft(0, 2.2), x: 0, z: 0, dx: vx - along * (a.x - pose.x) / l, dz: vz - along * (a.z - pose.z) / l, wait: 0, tries: 0, t: 0 };
    this.#roll = 0; this.#still = 9; this.#emit('target', { x: end.x, z: end.z }); return true;
  }
  #halt() { this.#way = null; this.#inherit(); this.#emit('target', null); }

  #follow(dt) {
    const w = this.#way, { pose, plan } = this, want = this.#want, left = w.len - w.s; let face = 1, done = true; w.t += dt;
    if (this.#still < HAND) w.head.speed = w.nod.speed = 0;                // the visitor looks around: leave the look alone and go on
    else if (w.look || w.len > .8) {                                       // the head turns to where the way leads, before the body gets there
      const near = w.look && left < .9; if (near) w.goal = heading(w.end, w.look); else if (left > .5) w.goal = heading(pose, w.at(w.s + 1.3));
      if (w.goal != null) { const e = turnTo(want.yaw, w.goal), lim = 2 * HEAD_TURN / 3.2; w.head.value = want.yaw; want.yaw = w.head.to(want.yaw + clamp(e, -lim, lim), dt); done = !near || abs(e) < DEG || w.t > 30; if (left > .5) face = clamp(1.5 - abs(e) / (50 * DEG), 0, 1); }
      w.nod.value = want.pitch; want.pitch = w.nod.to(near ? clamp(atan2(w.look.y - plan.eye, hypot(w.look.x - w.end.x, w.look.z - w.end.z)), -25 * DEG, 12 * DEG) : GAZE, dt);
    }
    let v = w.pace.to((this.input.fast ? RUN : plan.speed) * face, dt); const brake = min(sqrt(2.4 * left), 3.5 * left + .02), held = hypot(w.x, w.z) > .15; if (v > brake) w.pace.set(v = brake, 0); if (!held) w.s = min(w.len, w.s + v * dt);      // something in the way: the way waits for the body
    const p = w.at(w.s), k = exp(-4 * dt), e = exp(-7 * dt); w.dx *= e; w.dz *= e; let x = p.x + w.x * k + w.dx * dt - pose.x, z = p.z + w.z * k + w.dz * dt - pose.z; const l = max(1, hypot(x, z) / (RUN * 1.1 * dt));
    const q = this.walker.step(pose, x / l, z / l, this.doors); w.x = q.x - p.x; w.z = q.z - p.z; pose.x = q.x; pose.z = q.z;
    w.wait = held ? w.wait + dt : 0; if (w.wait > 2.5) { const tries = w.tries + 1; if (tries > 1 || !this.walkTo(w.end.x, w.end.z, w.look)) return this.#halt(); this.#way.tries = tries; return; }
    if (left < .005 && done) { this.#way = null; this.#ahead.set(0); this.#right.set(0); this.#emit('target', null); }
  }

  /** Turns round in .9 s. */
  turnRound() {
    if (this.mode === 'plan') { this.#orbit.goal.yaw += PI; return; } if (this.mode === 'opening' || this.#flight || this.#fade || this.#spin != null) return;
    this.leaveTour(); if (this.#way) this.#halt(); this.#spin = 0;
  }
  /** Back to the entrance. */
  home() {
    if (this.mode === 'opening') return this.skipOpening(); const [x, z, yaw] = this.plan.start, to = { x, z, yaw, pitch: GAZE };
    if (this.mode === 'plan' || this.#flight) return this.#drop(to); this.leaveTour(); if (this.#way) this.#halt();
    const way = this.#near(to); if (way) this.#slide(way, to, () => this.#stand(to)); else this.#jump(() => { this.#land(); this.#stand(to); });
  }
  /** Stands in a room at once, from wherever. The caller covers the picture. */
  goTo(id) {
    const r = [...this.plan.rooms, ...this.plan.areas].find(r => r.id === id); if (!r) return false;
    if (this.#fade) { this.#fade = null; this.#emit('fade', { on: false, ms: 420 }); }
    this.#land(); this.#stand(this.#entry(r)); this.#enter('walk'); this.#show(this.pose, this.plan.fov); return true;
  }
  /** Place at the door of a room; a step aside if a leaf stands there just now. */
  #entry(r) {
    const [x, z, yaw] = r.enter, { walker, doors } = this, free = (x, z) => walker.clearance(x, z, doors) > this.plan.radius + .01;
    const p = free(x, z) ? { x, z } : this.#spot(x, z, yaw, (a, b) => free(a, b) && roomAt(this.plan, a, b) === r && !walker.crosses(x, z, a, b)) || { x, z }; return { x: p.x, z: p.z, yaw };
  }
  /** Nearest place that is ok, within 1.3 m; rather backwards than forwards. */
  #spot(x, z, yaw, ok) {
    let best = null, cost = Infinity; const c = cos(yaw), s = sin(yaw);
    for (let d = .1; d < 1.35 && d < cost; d += .1) for (let i = 0; i < 24; i++) { const u = cos(i * TAU / 24), v = sin(i * TAU / 24), w = d * (1.4 + .4 * (u * c - v * s)); if (w < cost && ok(x + u * d, z + v * d)) { cost = w; best = { x: x + u * d, z: z + v * d }; } }
    return best;
  }

  // ---- Hand -------------------------------------------------------------------------------------------------------------------------------------------

  #look(dx, dy, touch) {
    if (this.mode === 'opening' || this.#flight || this.#glide?.to) return; if (this.mode === 'plan') return this.#orbit.turn(dx, dy);
    const k = 2 * tan(this.office.camera.fov * DEG / 2) / this.canvas.clientHeight * (touch ? 2.4 : 1.35), base = this.mode === 'tour' ? this.tour.pose().pitch : 0, want = this.#want;      // the picture goes with the hand, a little quicker than it; a thumb has little room
    this.#yaw.quick = this.#pitch.quick = touch ? 18 : 22; want.yaw += dx * k; want.pitch = clamp(want.pitch + dy * k, -TILT - base, TILT - base); this.#still = 0;
  }
  #wheel(d, x, y) {
    if (this.#flight || this.#fade || this.mode === 'opening') return; if (this.mode === 'plan') return this.#orbit.zoom(exp(clamp(d, -240, 240) * .0016), this.#floor(x, y, this.#orbit.camera()));
    if (this.mode === 'tour') { if (this.tour.playing) return; this.leaveTour(); }
    if (!this.#way) this.#roll = clamp(this.#roll - d * .006, -1.8, 1.8);     // one notch is a step of .6 m. On the way to a clicked place nothing happens: a trackpad still rolls on after the fingers have left it
  }
  #pan(dx, dy, x, y) { if (this.#flight || this.mode !== 'plan') return; const c = this.#orbit.camera(); this.#orbit.move(this.#floor(x - dx, y - dy, c), this.#floor(x, y, c)); }
  #key(code) {
    if (this.mode === 'opening') { if (code.startsWith('Shift')) return false; this.skipOpening(); return true; }
    if (code === 'KeyQ') this.turnRound(); else if (code === 'KeyR') this.home(); else { if (/^(Key|Arrow)/.test(code)) this.leaveTour(); return false; } return true;
  }

  #click(px, py) {
    if (this.mode === 'opening') return this.skipOpening(); if (this.#flight || this.#fade || this.#glide) return;
    if (this.mode === 'plan') { const r = this.#below(px, py); if (r) this.#drop(this.#entry(r)); return; }
    const { clientWidth: w, clientHeight: h } = this.canvas, { office } = this, hit = office.pick(2 * px / w - 1, 1 - 2 * py / h);
    const m = hit?.mover && office.movers.find(m => m.id === hit.mover);
    if (this.mode === 'tour' && this.tour.playing && (!m || this.#leaf[m.id])) return;      // a tap only wakes the buttons then
    if (m) return this.#swing(m.id, m.target > .5 ? 0 : 1); if (hit?.floor) return void this.walkTo(hit.point.x, hit.point.z);
    const f = this.#floor(px, py, this.pose), [x0, z0, x1, z1] = this.plan.bounds; if (f && f.x > x0 && f.x < x1 && f.z > z0 && f.z < z1 && this.#reaches(this.pose, f) === 1) return void this.walkTo(f.x, f.z);      // floor behind a glass wall
    if (!hit || hit.point.y > 2.2) return;
    // A wall or a thing: walk up to it, stop about a metre before it and look at it
    const { point: p, normal: n } = hit, { pose } = this, l = .35 / max(.35, hypot(n.x, n.z)), x = p.x + n.x * l, z = p.z + n.z * l, d = hypot(pose.x - x, pose.z - z) || 1, ux = (pose.x - x) / d, uz = (pose.z - z) / d;
    for (let s = 0; s < d; s += .05) if (hypot(x + ux * s - p.x, z + uz * s - p.z) >= .9 && this.walker.clearance(x + ux * s, z + uz * s, this.doors) >= .3) { if (this.walkTo(x + ux * s, z + uz * s, p)) return; s += .3; }      // no way into that corner: a little nearer to the visitor
    this.walkTo(pose.x, pose.z, p);
  }

  /** Where the line of sight through a point of the picture meets the floor, for a camera at c: { x, z }, or null above the horizon. */
  #floor(px, py, c) {
    const { clientWidth: w, clientHeight: h } = this.canvas, t = tan(this.office.camera.fov * DEG / 2), a = (2 * px / w - 1) * t * w / h, b = (1 - 2 * py / h) * t, cy = cos(c.yaw), sy = sin(c.yaw), cp = cos(c.pitch), sp = sin(c.pitch);
    const y = sp + cp * b, k = -c.y / y; return y < -.02 ? { x: c.x + (cy * cp + sy * a - cy * sp * b) * k, z: c.z + (cy * a - sy * cp + sy * sp * b) * k } : null;
  }
  /** How far the straight line from a camera to a place on the floor gets before something is in the way that one cannot look through: 0…1, 1 = all the way. */
  #reaches(c, f) {
    const dx = f.x - c.x, dz = f.z - c.z; let far = 1;
    for (const { kind, ring, y0, y1 } of this.plan.solids) {
      if (kind === 'glass') continue; const cut = inside(ring, f.x, f.z) ? [1] : [];
      ring.forEach(([ax, az], i) => { const [bx, bz] = ring[(i + 1) % ring.length], ex = bx - ax, ez = bz - az, n = dx * ez - dz * ex, u = ((ax - c.x) * ez - (az - c.z) * ex) / n, v = ((ax - c.x) * dz - (az - c.z) * dx) / n; if (u > 0 && u < 1 && v >= 0 && v <= 1) cut.push(u); });
      const u = max(min(...cut), 1 - y1 / c.y); if (cut.length > 1 && u <= min(max(...cut), 1 - y0 / c.y)) far = min(far, u);      // in between it is below the top of the thing and above its bottom
    }
    return far;
  }
  /** The room one sees at a point of the picture from above. A wall belongs to the side that is turned to the camera. */
  #below(px, py) {
    const { plan } = this, c = this.#orbit.camera(true), f = this.#floor(px, py, c); if (!f) return null; const dx = f.x - c.x, dz = f.z - c.z, far = this.#reaches(c, f), u = far < 1 ? far - .05 / hypot(dx, dz) : 1;
    return roomAt(plan, c.x + dx * u, c.z + dz * u) || roomAt(plan, f.x, f.z);
  }

  // ---- Doors ------------------------------------------------------------------------------------------------------------------------------------------

  /** Doors that stand open at rest open again for somebody who comes; the others open only by a click and shut behind the visitor. */
  #tend() {
    const { pose, office, plan } = this;
    for (const id in this.#leaf) {
      const d = this.#leaf[id], { m, opening: o } = d;
      if (m.open !== m.target && d.leaves(m.open).some(ring => away(ring, pose.x, pose.z) < plan.radius - .03)) office.move(id, m.target ? 0 : 1);      // somebody is in its way and has no room: it goes back
      else if (d.rest && !m.target) { if (this.#clock > d.again && this.#heads(o, COMES)) this.#swing(id, 1); }
      else if (!d.rest && m.target && hypot(pose.x - (o[0] + o[2]) / 2, pose.z - (o[1] + o[3]) / 2) > GONE && !this.#heads(o, 6)) office.move(id, 0);
    }
  }
  /** Does the way, or the direction of walking, lead through this opening within so many metres? */
  #heads([x0, z0, x1, z1], far) {
    const w = this.#way, { pose } = this, a = this.#aim, v = hypot(a.x, a.z); if (!w && v < .3) return false;
    for (let d = 0; d <= far; d += .1) { const x = w ? w.at(w.s + d).x : pose.x + a.x / v * d, z = w ? w.at(w.s + d).z : pose.z + a.z / v * d; if (x > x0 - .05 && x < x1 + .05 && z > z0 - .05 && z < z1 + .05) return true; }
    return false;
  }
  /** Starts a leaf. Whoever stands where it will pass steps aside first; if there is no room for that, it stays as it is. */
  #swing(id, target) {
    const d = this.#leaf[id], { office, pose, walker, doors } = this; if (!d) return office.move(id, target);                  // a drawer or a cabinet
    const b = d.box, free = (x, z) => x < b[0] || x > b[2] || z < b[1] || z > b[3] || d.sweep.every(ring => away(ring, x, z) > this.plan.radius + .01); if (free(pose.x, pose.z)) return office.move(id, target);
    const p = this.#spot(pose.x, pose.z, pose.yaw, (x, z) => { const q = walker.step(pose, x - pose.x, z - pose.z, doors); return hypot(q.x - x, q.z - z) < .01 && free(x, z); }); if (!p) { d.again = this.#clock + .5; return; }
    const w = this.#way; this.#way = null; this.#slide(lane([{ ...pose }, p]), null, () => { office.move(id, target); if (w && !this.walkTo(w.end.x, w.end.z, w.look)) this.#emit('target', null); }, .35 + .5 * hypot(p.x - pose.x, p.z - pose.z));
  }

  // ---- Glide and jump ---------------------------------------------------------------------------------------------------------------------------------

  /** A way for a short glide to a pose, or null if it is too far. */
  #near(to) {
    const { pose, walker, doors } = this, d = hypot(to.x - pose.x, to.z - pose.z); if (d > LONG || this.#fade) return null;
    const pts = d < .3 && !walker.crosses(pose.x, pose.z, to.x, to.z) ? [{ ...pose }, to] : walker.path(pose, to, doors), way = pts && lane(pts), e = way?.at(way.len); return way && way.len <= LONG && hypot(e.x - to.x, e.z - to.z) < .01 ? way : null;
  }
  /** Glides along a short way; to = pose to end with, null = the look stays free. It begins with the speed the visitor has. */
  #slide(way, to, then, T) {
    const { yaw, pitch } = this.pose, turn = to ? turnTo(yaw, to.yaw) : 0; this.#spin = null; this.#roll = 0;
    this.#glide = { way, to, then, t: 0, T: T ?? clamp(max(way.len / 1.6, abs(turn) / 1.7) + .5, .6, 3), yaw, pitch, turn, v: { ...this.#speed } };
  }
  #gliding(dt) {
    const g = this.#glide, { pose } = this; g.t = min(g.T, g.t + dt); const k = smooth(g.t / g.T), e = (1 - exp(-6 * g.t)) / 6, p = g.way.at(g.way.len * k), mix = (at, v, b) => (at + v * e) * (1 - k) + b * k;
    const q = this.walker.step(pose, p.x + g.v.x * e * (1 - k) - pose.x, p.z + g.v.z * e * (1 - k) - pose.z, this.doors); pose.x = q.x; pose.z = q.z;
    if (g.to) { pose.yaw = mix(g.yaw, g.v.yaw, g.yaw + g.turn); pose.pitch = mix(g.pitch, g.v.pitch, g.to.pitch); } else { pose.yaw = this.#yaw.to(this.#want.yaw, dt); pose.pitch = this.#pitch.to(this.#want.pitch, dt); }
    if (g.t === g.T) { this.#glide = null; this.#ahead.set(0); this.#right.set(0); g.then?.(); }
  }

  /** Too far for a glide: the picture is covered, something changes, the picture is shown again. A second jump meanwhile takes the place of the first. */
  #jump(change, frame = null, plan = false) {
    const f = this.#fade; if (f) { Object.assign(f, { change, frame, plan, done: false }); return; }
    this.#fade = { t: 0, shown: 0, change, frame, plan, done: false }; this.#emit('fade', { on: true, ms: 260 });
  }
  /** In the plan view, or soon, behind the covered picture: the last wish counts. */
  get #wished() { const f = this.#fade; return f && !f.done ? f.plan : this.mode === 'plan'; }
  #fading(dt) {
    const f = this.#fade; f.t += dt; if (f.t < .3) return; if (!f.done) { f.done = true; f.shown = 0; f.change(); } else if (++f.shown > 2) { this.#fade = null; this.#emit('fade', { on: false, ms: 420 }); }      // two pictures of the new place first, the engine may need them
  }
  /** Ends whatever is going on; the office stands there as one walks through it. */
  #land() { this.#flight = this.#glide = null; if (this.#way) { this.#way = null; this.#emit('target', null); } if (this.mode === 'opening') this.office.setGrow(1); this.#cut(false); }
  #cut(on) { if (on !== this.#above) this.office.setPlanView(this.#above = on); }

  // ---- Tour -------------------------------------------------------------------------------------------------------------------------------------------

  #touring(dt) {
    const { tour, input, pose } = this, m = input.move, want = this.#want; if (hypot(m.ahead, m.right) <= .35 && !input.turn) this.#held = false; else if (!this.#held) { this.leaveTour(); return this.#walking(dt); }
    tour.update(dt, !this.#enabled || this.#blocked()); const p = tour.pose(), over = TAU * round(want.yaw / TAU); want.yaw -= over; this.#yaw.value -= over;
    if (tour.playing && this.#still > HAND) { const k = exp(-1.8 * min(1, this.#still - HAND) * dt); want.yaw *= k; want.pitch *= k; }      // the look comes back to the route by itself
    pose.x = p.x; pose.z = p.z; pose.yaw = p.yaw + this.#yaw.to(want.yaw, dt); pose.pitch = p.pitch + this.#pitch.to(want.pitch, dt);
  }
  /** Is a leaf that is not at rest yet in the next metre of the route? */
  #blocked() {
    const { tour, doors } = this, late = Object.values(this.#leaf).filter(d => abs(doors[d.id] - d.rest) > .02), dir = tour.rate < 0 || !tour.rate && tour.direction < 0 ? -1 : 1; if (!late.length) return false;
    for (let i = 0; i <= 24; i += 6) { const p = tour.pose(tour.frame + dir * i); if (late.some(d => d.leaves(doors[d.id]).some(ring => away(ring, p.x, p.z) < .25))) return true; } return false;
  }
  #rest() { for (const m of this.office.movers) this.office.move(m.id, this.#leaf[m.id]?.rest ?? 0); }
  /** Brings the visitor onto the route and starts there: by a short glide, or by a jump. */
  #join(frame, start) {
    const to = this.tour.pose(frame), on = () => { this.#rest(); this.#hold(0, 0); this.#still = 9; this.#spin = null; start(); this.#enter('tour'); }, way = this.mode === 'walk' && !this.#flight && !this.#glide && this.#near(to);
    if (way) { if (this.#way) this.#halt(); this.#slide(way, to); on(); } else this.#jump(() => { this.#land(); this.#stand(to); on(); }, frame);
  }

  /** From the walk it goes on where it was left, or begins at `from` (frame). */
  playTour({ direction = this.tour.direction, speed = this.tour.speed, from } = {}) {
    const { tour } = this; if (!tour.ready) { this.#later = () => this.playTour({ direction, speed, from }); return; } this.#later = null;
    if (this.mode === 'tour' && !this.#fade && (from == null || abs(from - tour.frame) < 2)) { this.#rest(); return tour.play({ direction, speed }); }
    const frame = from ?? this.#fade?.frame ?? (direction > 0 ? tour.frame >= tour.frames ? 1 : tour.frame : tour.frame <= 1 ? tour.frames : tour.frame); this.#join(frame, () => tour.play({ direction, speed, from: frame }));
  }
  pauseTour() { this.#later = null; const f = this.#fade; this.tour.pause(); if (f?.frame != null && !f.done) this.#seek(f.frame); }      // still on the way there: it arrives and stands
  setTourSpeed(v) { this.tour.pace(v); }
  nextStop() { this.#stop(1); }
  prevStop() { this.#stop(-1); }
  #stop(step) {
    const { tour } = this, f = tour.ready && tour.find(step, this.#fade?.frame ?? undefined); if (!f) return;
    if (this.mode === 'tour' && !this.#fade && !f.far) { this.#rest(); tour.go(f.frame); } else this.#seek(f.frame);
  }
  #seek(frame) { this.#jump(() => { this.#land(); this.#stand(this.tour.pose(frame)); this.#rest(); this.#hold(0, 0); this.tour.seek(frame); this.#enter('tour'); }, frame); }
  /** For a slider: the first far call covers the picture, the next ones follow the hand at once. */
  seekTour(frame) {
    const { tour } = this, scrub = this.#clock - this.#sought < .6; this.#sought = this.#clock; if (!tour.ready) return; frame = clamp(frame, 1, tour.frames);
    if (this.mode === 'tour' && (!this.#fade || this.#fade.done) && (scrub || abs(frame - tour.frame) <= 90)) { this.#glide = null; tour.seek(frame); } else this.#seek(frame);
  }
  /** Stays where the camera is, with the speed it has. */
  leaveTour() {
    const f = this.#fade; this.#later = null; if (f?.frame != null && !f.done) this.#jump(() => {}, null, this.mode === 'plan');      // on the way into it: called off
    if (this.mode !== 'tour') return; const { pose } = this, v = this.#speed; this.#glide = null; this.#hold(pose.yaw, pose.pitch, v.yaw, v.pitch); this.#inherit(); this.#turn.set(0); this.#still = 9; this.#enter('walk');
  }
  returnToTour() { this.playTour(); }

  // ---- Opening and plan view ----------------------------------------------------------------------------------------------------------------------------

  /** 8 s: the drawing lies flat, the walls grow out of it, the camera sinks into the lift lobby and stands exactly at plan.start. */
  startOpening() {
    const { office, plan, canvas } = this, [x, z, yaw] = plan.start, [x0, z0, x1, z1] = plan.map.rect, cx = (x0 + x1) / 2, cz = (z0 + z1) / 2, a = canvas.clientWidth / canvas.clientHeight, fov = lens(a), t = tan(fov * DEG / 2);
    const top = { x: cx, z: cz, y: 1.05 * max((x1 - x0) / 2 / t, (z1 - z0) / 2 / t * a), yaw: PI / 2, pitch: -PI / 2, fov }, over = (x, z, y, yaw, pitch) => ({ x: x - cos(yaw) * y / tan(-pitch), z: z + sin(yaw) * y / tan(-pitch), y, yaw, pitch });      // camera at height y that looks at the floor in (x, z)
    this.#land(); this.#stand({ x, z, yaw }); this.#enter('opening'); office.setGrow(0); this.#cut(true); this.#rest();
    this.#flight = new Flight([{ ...top, t: 0 }, { ...top, t: 1 }, { ...over(8, 12.8, 15, 50 * DEG, -62 * DEG), t: 4 }, { x, z, y: 3.7, pitch: -60 * DEG, t: 6 }, { y: 2.3, pitch: -46 * DEG, t: 6.7 }, { x, z, y: plan.eye, yaw, pitch: GAZE, fov: this.#wide(), t: 8 }]);
    this.#show(top, fov);
  }
  skipOpening() { const f = this.#flight; if (this.mode !== 'opening' || f.T - f.t < .5) return; const [x, z, yaw] = this.plan.start; this.#jump(() => { this.#land(); this.#stand({ x, z, yaw }); this.#enter('walk'); }); }
  /** The angle across the picture that the engine really gives for plan.fov; on tall screens it is less. */
  #wide() { const { office, plan } = this, c = office.camera; office.fovAcross(plan.fov); const a = 2 * atan(tan(c.fov * DEG / 2) * c.aspect) / DEG; office.fovAcross(this.#fov || plan.fov); return a; }

  #fly(dt) {
    const f = this.#flight, { office } = this; f.t += f.rate.to(f.dir, dt) * dt; const c = f.at(f.t); if (this.mode === 'opening') office.setGrow(clamp((f.t - 1) / 3, 0, 1));
    this.#show(c, c.fov); this.#cut(c.pitch < -3 * DEG - office.camera.fov * DEG / 2);           // the ceiling comes back when the camera is below it and does not see it: the upper edge of the picture is still under the horizon
    if (f.t >= f.T && f.dir > 0) { this.#flight = null; this.#cut(false); this.#show(this.pose, this.plan.fov); this.#enter('walk'); } else if (f.t <= 0 && f.dir < 0) this.#flight = null;
  }
  /** From the camera above (0 s) down to a place in the office. The other way round it is the rise. */
  #descent(top, to) {
    const turn = turnTo(top.yaw, to.yaw), T = 3.2 + .8 * abs(turn) / PI;
    return new Flight([{ ...top, fov: lens(this.canvas.clientWidth / this.canvas.clientHeight), t: 0 }, { x: to.x, z: to.z, y: 3.7, pitch: -60 * DEG, t: T * .62 }, { y: 2.3, pitch: -46 * DEG, t: T * .77 }, { x: to.x, z: to.z, y: this.plan.eye, yaw: top.yaw + turn, pitch: to.pitch ?? GAZE, fov: this.#wide(), t: T }]);
  }
  #drop(to) {
    if (calm() || this.#fade || this.#flight) return this.#jump(() => { this.#land(); this.#stand(to); this.#enter('walk'); });
    const f = this.#descent(this.#orbit.camera(true), to); this.#stand(to); this.#enter('walk'); this.#flight = f;
  }
  setPlanView(on) {
    on = !!on; if (this.mode === 'opening' || on === this.#wished) return; const f = this.#flight, { pose, canvas } = this;
    if (on === (this.mode === 'plan')) return this.#jump(() => {}, null, on);                      // another mind before the picture was covered
    if (f && !this.#fade) { f.dir = on ? -1 : 1; return this.#enter(on ? 'plan' : 'walk'); }                       // in the middle of the flight: turn round
    if (!on) return this.#drop({ ...pose }); this.leaveTour(); if (this.#way) this.#halt(); this.#glide = null; const a = canvas.clientWidth / canvas.clientHeight; this.#orbit.start(tan(lens(a) * DEG / 2), a); this.#stand({ ...pose });
    if (calm() || this.#fade) return this.#jump(() => { this.#land(); this.#cut(true); this.#enter('plan'); }, null, true);
    this.#flight = Object.assign(this.#descent(this.#orbit.camera(true), pose), { dir: -1 }); this.#flight.t = this.#flight.T; this.#flight.rate.set(-1); this.#enter('plan');
  }
  #circle(dt) { const { input, canvas } = this, o = this.#orbit; o.drive(input.move, input.turn, dt); this.#show(o.to(dt), lens(canvas.clientWidth / canvas.clientHeight)); }
}

const calm = () => matchMedia('(prefers-reduced-motion: reduce)').matches;                       // no flights then, the picture is covered instead
const lens = aspect => aspect >= 1 ? 46 : 2 * atan(tan(23 * DEG) * aspect) / DEG;                 // longer lens from above: 46 degrees along the longer side

/** A way by its length: at(d) = the place after d metres, on a smooth curve through the points. */
function lane(pts) {
  const s = [0], e = pts.length - 1; for (let i = 1; i <= e; i++) s.push(s[i - 1] + hypot(pts[i].x - pts[i - 1].x, pts[i].z - pts[i - 1].z));
  const m = pts.map((_, i) => { const a = max(0, i - 1), b = min(e, i + 1), l = s[b] - s[a] || 1; return { x: (pts[b].x - pts[a].x) / l, z: (pts[b].z - pts[a].z) / l }; });
  return { len: s[e], at(d) { let i = 1; while (i < e && s[i] < d) i++; const a = pts[i - 1], b = pts[i], h = s[i] - s[i - 1], u = clamp((d - s[i - 1]) / (h || 1), 0, 1), f = k => a[k] + (b[k] - a[k]) * smooth(u) + h * u * (1 - u) * (m[i - 1][k] * (1 - u) - m[i][k] * u); return { x: f('x'), z: f('z') }; } };
}

/** A flight through key poses { t, x, y, z, yaw, pitch, fov }; a key may leave out values. Every value runs from key to key without overshooting and begins and ends at rest (monotone cubic), the height in equal ratios. */
class Flight {
  t = 0; dir = 1; rate = new Soft(1, 6);
  constructor(keys) {
    this.T = keys.at(-1).t; this.tracks = ['x', 'y', 'z', 'yaw', 'pitch', 'fov'].map(k => {
      const p = keys.filter(q => q[k] != null).map(q => [q.t, k === 'y' ? Math.log(q[k]) : q[k]]), s = p.slice(1).map((b, i) => (b[1] - p[i][1]) / (b[0] - p[i][0]));
      return [k, p, p.map((_, i) => i && i < s.length && s[i - 1] * s[i] > 0 ? 2 * s[i - 1] * s[i] / (s[i - 1] + s[i]) : 0)];
    });
  }
  at(t) {
    const c = {}; for (const [k, p, m] of this.tracks) {
      let i = 0; while (i < p.length - 2 && t > p[i + 1][0]) i++;
      const [a, v] = p[i], [b, w] = p[i + 1], u = clamp((t - a) / (b - a), 0, 1), q = v + (w - v) * smooth(u) + (b - a) * u * (1 - u) * (m[i] * (1 - u) - m[i + 1] * u); c[k] = k === 'y' ? exp(q) : q;
    }
    return c;
  }
}

/** Camera above the plan. It turns round a point on the floor. All values follow their goals with the same spring, so that what lies under the pointer stays there. */
class Orbit {
  #now = Object.fromEntries(['x', 'z', 'd', 'yaw', 'pitch'].map(k => [k, new Soft(0, 7)]));
  constructor([x0, z0, x1, z1]) { this.box = [x0, z0, x1, z1]; this.goal = { x: 0, z: 0, d: 30, yaw: PI / 2, pitch: -58 * DEG }; }
  /** The whole office in the picture, north up. t = tangent of half the angle across, a = aspect. */
  start(t, a) {
    const [x0, z0, x1, z1] = this.box, g = Object.assign(this.goal, { x: (x0 + x1) / 2, z: (z0 + z1) / 2, yaw: PI / 2, pitch: -58 * DEG }), c = cos(g.pitch), s = -sin(g.pitch); let d = 0;
    for (const x of [x0, x1]) for (const z of [z0, z1]) for (const y of [0, 2.7]) { const r = abs(x - g.x), n = g.z - z, f = n * c - y * s, u = abs(n * s + y * c); d = max(d, r / (t * .92) - f, u / (t / a * .88) - f); }      // north of the middle n, seen along the view f and upwards u
    this.fit = g.d = d; for (const k in g) this.#now[k].set(g[k]);
  }
  #limit() {
    const g = this.goal, [x0, z0, x1, z1] = this.box; g.pitch = clamp(g.pitch, -88 * DEG, -18 * DEG); g.d = clamp(g.d, 4.6 / -sin(g.pitch), this.fit * 1.25); g.x = clamp(g.x, x0 - 2, x1 + 2); g.z = clamp(g.z, z0 - 2, z1 + 2);      // never lower than 4.6 m, above the walls
  }
  turn(dx, dy) { const g = this.goal; g.yaw -= dx * .25 * DEG; g.pitch -= dy * .2 * DEG; this.#limit(); }
  /** k times as far away; the floor point f stays where it is in the picture. */
  zoom(k, f) { const g = this.goal, was = g.d; f ||= g; const x = clamp(f.x, this.box[0] - 5, this.box[2] + 5), z = clamp(f.z, this.box[1] - 5, this.box[3] + 5); g.d *= k; this.#limit(); k = g.d / was; g.x = x + (g.x - x) * k; g.z = z + (g.z - z) * k; this.#limit(); }
  /** The floor point a goes to where b is now. */
  move(a, b) { if (!a || !b) return; const g = this.goal, x = a.x - b.x, z = a.z - b.z, k = min(1, 4 / (hypot(x, z) || 1)); g.x += x * k; g.z += z * k; this.#limit(); }
  drive({ ahead, right }, turn, dt) { if (!ahead && !right && !turn) return; const g = this.goal, c = cos(g.yaw), s = sin(g.yaw), v = g.d * .45 * dt; g.x += (c * ahead + s * right) * v; g.z += (c * right - s * ahead) * v; g.yaw += turn * 50 * DEG * dt; this.#limit(); }
  to(dt) { for (const k in this.goal) this.#now[k].to(this.goal[k], dt); return this.camera(true); }
  /** Where it will come to rest, or with `now` where it is. */
  camera(now) { const g = now ? Object.fromEntries(Object.entries(this.#now).map(([k, s]) => [k, s.value])) : this.goal, c = cos(g.pitch) * g.d; return { x: g.x - cos(g.yaw) * c, y: -sin(g.pitch) * g.d, z: g.z + sin(g.yaw) * c, yaw: g.yaw, pitch: g.pitch }; }
}
