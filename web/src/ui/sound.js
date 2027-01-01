// Sound: quiet, made in code (noise.js), off until somebody asks for it.
// A step, a door or a lift goes straight to the ears and, weaker, into the echo of the room. The air conditioning runs all the time and follows the size of the room.
import { RATE, FLOOR, STOP, ROLL, TONE, chance, pair, air, echo, step, stop } from './noise.js';
import { clamp, wait } from './dom.js';

const dB = v => 10 ** (v / 20);
const STEP = { stone: -21, terrazzo: -22, tile: -22, carpet: -30 };      // dBFS, the loudest moment of a step at 1.35 m/s
// What is heard of each thing 1 m away, [sound, dBFS]: as it leaves the frame, while it runs, when it is open, when it is shut
export const THING = {
  glass: { shut: ['glass', -28] },
  double: { shut: ['glass', -26] },
  timber: { start: ['latch', -34], open: ['soft', -37], shut: ['timber', -25] },
  fire: { start: ['latch', -32], open: ['soft', -36], shut: ['fire', -23] },
  lift: { start: ['latch', -42], run: ['lift', -42], open: ['lift', -31], shut: ['lift', -27] },
  drawer: { start: ['soft', -42], run: ['drawer', -50], open: ['soft', -36], shut: ['soft', -32] },
  cabinet: { run: ['drawer', -50], open: ['soft', -38], shut: ['soft', -32] },
};

export class Sound {
  constructor(office, pilot) {
    Object.assign(this, { office, pilot, on: false, steps: {}, stops: {}, runs: {}, moving: new Map(), floor: 'stone' });
    pilot.on('step', s => this.step(s)); office.on('mover', m => this.move(m));
    for (const n of ['room', 'mode']) pilot.on(n, () => this.place());
    document.addEventListener('visibilitychange', () => { if (this.on) document.hidden ? this.ctx.suspend() : this.ctx.resume(); });
  }

  /** A browser allows sound only after a click or a key, so everything begins here. */
  toggle() {
    if (!this.ctx) try { this.graph(new AudioContext({ sampleRate: RATE })); } catch (e) { console.warn('No sound on this device', e); return false; }
    const { ctx, out } = this; this.on = !this.on; clearTimeout(this.sleep);
    out.gain.setTargetAtTime(this.on ? 1 : 0, ctx.currentTime, this.on ? .4 : .12);
    if (this.on) ctx.resume(); else this.sleep = setTimeout(() => ctx.suspend(), 1000);
    return this.on;
  }

  graph(ctx) {
    const gain = (to, v = 1) => { const g = new GainNode(ctx, { gain: v }); g.connect(to); return g; };
    const buffer = (sides, rate = RATE) => { const b = ctx.createBuffer(sides.length, sides[0].length, rate); sides.forEach((s, i) => b.copyToChannel(s, i)); return b; };
    this.ctx = ctx; const random = chance(23), kit = { random, octaves: [] }, out = this.out = gain(ctx.destination, 0);
    this.near = gain(out); this.send = new GainNode(ctx); const rooms = { soft: .5, hard: .9 };      // seconds until the echo is gone
    for (const k in rooms) { rooms[k] = [new ConvolverNode(ctx, { disableNormalization: true }), rooms[k]]; rooms[k][0].connect(out); this.send.connect(this[k] = gain(rooms[k][0], 0)); }
    this.air = gain(out, 0); this.dull = new BiquadFilterNode(ctx, { type: 'lowpass', Q: .5 }); this.dull.connect(this.air);
    const tone = buffer(air(random, 2 ** 16, TONE, RATE / 2), RATE / 2);      // twice, at two speeds: so the loop is never heard as one
    for (const [rate, at] of [[1, 0], [.93, 1.4]]) { const s = new AudioBufferSourceNode(ctx, { buffer: tone, loop: true, playbackRate: rate }); s.connect(this.dull); s.start(0, at); }
    this.place(0);
    this.ready = (async () => {                                 // the rest in small pieces between the pictures, so that walking stays smooth
      for (const k of [0, 2, 4, 6]) { kit.octaves.push(...pair(random, k)); await wait(0); }
      for (const k in rooms) { rooms[k][0].buffer = buffer(echo(kit, rooms[k][1])); await wait(0); }
      for (let i = 0; i < 8; i++) for (const f in FLOOR) { const s = step(kit, FLOOR[f]); (this.steps[f] ||= []).push({ heel: buffer([s.heel]), toe: buffer([s.toe]) }); await wait(0); }
      for (const k in ROLL) { this.runs[k] = buffer(air(random, 2 ** 15, ROLL[k])); await wait(0); }
      for (let i = 0; i < 3; i++) for (const k in STOP) { (this.stops[k] ||= []).push(buffer([stop(kit, STOP[k])])); await wait(0); }
    })();
  }

  /** Air and echo for the room the visitor stands in. Seen from above the building is quieter. */
  place(ms = 700) {
    if (!this.ctx) return;
    const { plan } = this.office, ring = plan.rooms.find(r => r.id === this.pilot.room?.id)?.ring, t = this.ctx.currentTime, glide = (p, v) => ms ? p.setTargetAtTime(v, t, ms / 2000) : p.value = v;
    const size = ring ? Math.abs(ring.reduce((a, [x, z], i) => a + x * ring[(i + 1) % ring.length][1] - ring[(i + 1) % ring.length][0] * z, 0)) / 2 : 250, large = clamp(Math.log2(size / 8) / 5, 0, 1);      // 8 m² … 250 m²
    glide(this.air.gain, dB(-53 + 2.5 * large - (this.pilot.mode === 'plan' || this.pilot.mode === 'opening' ? 9 : 0))); glide(this.dull.frequency, 1000 * 2 ** (1.7 * large));
    const hard = this.floor !== 'carpet'; glide(this.hard.gain, hard ? .1 : .02); glide(this.soft.gain, hard ? .03 : .06);      // weak: a loud echo turns steps into knocks
  }

  play(buffer, level, { pan = 0, low = 9000, wet = 1, rate = 1, at = 0, loop = false } = {}) {
    const { ctx } = this, s = new AudioBufferSourceNode(ctx, { buffer, loop, playbackRate: rate }), g = new GainNode(ctx, { gain: dB(level) }), p = new StereoPannerNode(ctx, { pan }), w = new GainNode(ctx, { gain: wet });
    s.connect(new BiquadFilterNode(ctx, { type: 'lowpass', frequency: low, Q: .5 })).connect(g).connect(p).connect(this.near); p.connect(w).connect(this.send);
    s.start(ctx.currentTime + at, loop ? Math.random() * .6 : 0); return { s, g: g.gain };
  }

  step({ floor, foot, pace }) {
    if (!this.on || !this.steps[floor]) return;
    if (floor !== this.floor) { this.floor = floor; this.place(); }
    const set = this.steps[floor], n = set.length, k = this.last = ((this.last || 0) + 1 + Math.floor(Math.random() * (n - 1))) % n, brisk = clamp(pace / 1.35, .5, 1.9);      // never the same heel twice, any toe with any heel
    const level = STEP[floor] + 6 * Math.log2(brisk) + 4 * Math.random() - 2, more = { pan: foot === 'left' ? -.1 : .1, low: 8000 * brisk, rate: .96 + .08 * Math.random() };
    this.play(set[k].heel, level, more); this.play(set[Math.floor(Math.random() * n)].toe, level - 2 - 8 * Math.random(), { ...more, at: (.098 + .045 * Math.random()) / brisk });
  }

  move({ id }) {
    const { office, pilot } = this, m = office.movers.find(m => m.id === id); if (!this.on || !m || !this.stops.latch) return;
    const door = office.plan.doors.find(d => d.id === id), { x, y, z, yaw } = pilot.pose, [mx, my, mz] = m.at, far = Math.hypot(mx - x, my - y, mz - z), now = this.ctx.currentTime;
    if (far > 11 || Math.abs(m.target - m.open) < .05 || this.moving.size > 3) return;
    for (const v of this.moving.values()) if (v.m === m || now - v.since < .08 && Math.hypot(v.m.at[0] - mx, v.m.at[2] - mz) < 1.6) return;      // turned round on the way, or the other half of a pair
    const shut = id => office.plan.rooms.some(r => r.id === id), there = door?.rooms || [m.room], here = pilot.room?.id, wall = !there.includes(here) && (shut(here) || there.every(shut));
    const about = Math.atan2(z - mz, mx - x) - yaw, v = { m, thing: THING[door?.kind || m.kind], since: now, was: m.open, less: 20 * Math.log10(Math.max(far, 1)) + (wall ? 9 : 0), more: { pan: -.7 * Math.sin(about) * Math.min(1, far / 2), low: wall ? 700 : 9000 / Math.max(1, far / 3), wet: 1 + far / 4 } };
    if (!v.thing) return; this.moving.set(id, v); if (m.open < .5) this.hit(v, 'start');
    if (v.thing.run) { v.run = this.play(this.runs[v.thing.run[0]], -90, { ...v.more, loop: true }); v.run.g.value = 0; }
  }
  hit(v, when) { const [name, level] = v.thing[when] || []; if (name) this.play(this.stops[name][Math.floor(Math.random() * this.stops[name].length)], level - v.less, { ...v.more, rate: .97 + Math.random() * .06 }); }

  /** A lift or a drawer is heard as fast as it moves, and everything when it arrives. */
  frame(dt) {
    for (const [id, v] of this.moving) {
      const { m, run } = v, now = this.ctx.currentTime, speed = Math.abs(m.open - v.was) / Math.max(dt, .001), there = Math.abs(m.target - m.open) < .015; v.was = m.open;
      if (run) { run.g.setTargetAtTime(there ? 0 : dB(v.thing.run[1] - v.less) * clamp(speed / .9, 0, 1), now, .05); if (there) run.s.stop(now + .4); }
      if (there) { this.hit(v, m.target ? 'open' : 'shut'); this.moving.delete(id); }
    }
  }
}
