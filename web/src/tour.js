// Plays the camera route of the drawing: data/tour.bin, 30 poses a second, linear in between. The camera is never anywhere else than on this route.
// No three.js and no DOM in here, it also runs in Node.

const DEG = Math.PI / 180;
// The quick way to the next stop: at most so many m/s, rad/s, m/s² and times the normal pace; the pace changes by `gain` a second. Holds are rushed through, the camera stands still there.
// What would take longer than `longest` seconds is too far for it.
const QUICK = { speed: 4.2, turn: 130 * DEG, push: 6, rate: 3.2, gain: 4, holdRate: 40, holdGain: 120, longest: 3.6 };

/** Follows a target softly and never overshoots, the same at every frame rate (critically damped spring, exact step). `quick` in 1/s. */
export class Soft {
  constructor(value = 0, quick = 8) { this.value = value; this.speed = 0; this.quick = quick; }
  set(value, speed = 0) { this.value = value; this.speed = speed; return this; }
  to(target, dt) {
    const w = this.quick, e = this.value - target, c = this.speed + w * e, k = Math.exp(-w * dt);
    this.speed = (this.speed - w * c * dt) * k; return this.value = target + (e + c * dt) * k;
  }
}

export class Tour {
  playing = false; direction = 1; speed = 1; frame = 1; stop = 0;                      // frame counts from 1 and may lie between two poses
  #data = null; #rate = new Soft(0, 7); #hold = null; #cap = null; #goal = null; #changed;

  constructor({ fps, frames, stops }, changed = () => {}) { this.fps = fps; this.frames = frames; this.stops = stops; this.#changed = changed; }

  /** data: Float32Array x, z, yaw, pitch per pose. */
  load(data) {
    const n = data.length / 4, F = this.fps, hold = this.#hold = new Uint8Array(n), top = new Float32Array(n), W = 4;      // piece i lies between pose i and i + 1 (both from 0)
    this.stops.forEach((s, i) => hold.fill(1, this.begin(i) - 1, s.frame - 1));
    for (let i = 0; i < n; i++) {                                              // how fast each piece may be passed; measured over ± W poses, so that one uneven pose does not count
      const at = k => { const a = Math.min(Math.max(i + k, 0), n - 1) * 4; return [data[a], data[a + 1], data[a + 2], data[a + 3]]; }, a = at(-W), b = at(0), c = at(W), v = [0, 1, 2, 3].map(k => (b[k] - a[k]) * F / W), w = [0, 1, 2, 3].map(k => (c[k] - b[k]) * F / W);
      const speed = Math.max(Math.hypot(v[0], v[1]), Math.hypot(w[0], w[1])), turn = Math.max(Math.hypot(v[2], v[3]), Math.hypot(w[2], w[3])), push = Math.hypot(w[0] - v[0], w[1] - v[1]) * F / W;
      top[i] = hold[i] ? QUICK.holdRate : Math.max(1, Math.min(QUICK.rate, QUICK.speed / speed, QUICK.turn / turn, Math.sqrt(QUICK.push / push)));
    }
    // … and so slowly that the slower pieces ahead are met at their own pace, for both directions
    this.#cap = { 1: top.slice(), [-1]: top.slice() }; const ahead = (cap, i, next) => { cap[i] = Math.min(cap[i], Math.sqrt(cap[next] ** 2 + 2 * this.#gain(i) / F)); };
    for (let i = n - 2; i >= 0; i--) ahead(this.#cap[1], i, i + 1); for (let i = 1; i < n; i++) ahead(this.#cap[-1], i, i - 1); this.#data = data;
  }
  #gain(i) { return this.#hold[i] ? QUICK.holdGain : QUICK.gain; }
  #piece(frame, dir) { return Math.min(Math.max(dir > 0 ? Math.floor(frame) - 1 : Math.ceil(frame) - 2, 0), this.frames - 2); }
  /** Pace allowed at a frame on the quick way to `goal`. At a stop the route itself stands still, so it may arrive at normal pace. */
  #quick(frame, goal, dir) { const i = this.#piece(frame, dir); return Math.min(this.#cap[dir][i], Math.sqrt(1 + 2 * this.#gain(i) * Math.abs(goal - frame) / this.fps)); }
  /** Seconds the quick way takes. */
  #lasts(goal) { const dir = Math.sign(goal - this.frame); let t = 0, r = Math.max(0, this.rate * dir); for (let f = this.frame; dir && (goal - f) * dir > 0; f += dir) { const was = r; r = Math.min(this.#quick(f, goal, dir), Math.sqrt(r * r + 2 * this.#gain(this.#piece(f, dir)) / this.fps)); t += 2 / this.fps / (was + r); } return t; }

  get ready() { return !!this.#data; }
  get moving() { return this.#rate.value !== 0; }
  /** Poses per normal pace right now: 1 = as filmed, below 0 = backwards. */
  get rate() { return this.#rate.value; }

  begin(i) { return Math.max(1, Math.round(this.stops[i].frame - this.stops[i].hold * this.fps)); }      // first and last frame of a stop, the camera stands still in between
  end(i) { return this.stops[i].frame; }

  pose(frame = this.frame) {
    const d = this.#data, f = Math.min(Math.max(frame, 1), this.frames) - 1, i = Math.min(Math.floor(f), this.frames - 2), t = f - i, a = i * 4, v = k => d[a + k] + (d[a + 4 + k] - d[a + k]) * t;
    return { x: v(0), z: v(1), yaw: v(2), pitch: v(3) };
  }

  play({ direction = this.direction, speed = this.speed, from } = {}) {
    if (from != null) this.seek(from);
    this.direction = direction < 0 ? -1 : 1; this.speed = Math.min(2, Math.max(.5, speed)); this.playing = true;
    if (this.#goal == null && (this.direction > 0 ? this.frame >= this.frames : this.frame <= 1)) this.#put(this.direction > 0 ? 1 : this.frames);      // at the end: begin again, it is the same place
    this.#changed();
  }
  pause() { this.playing = false; this.#goal = null; this.#changed(); }
  pace(speed) { this.speed = Math.min(2, Math.max(.5, speed)); this.#changed(); }
  /** Puts the camera on a frame at once. */
  seek(frame) { this.#goal = null; this.#rate.set(0); this.#put(Math.min(Math.max(frame, 1), this.frames)); this.#changed(); }

  /** Next (1) or previous (−1) stop, seen from where the camera is or is going to: { stop, frame, time, far } or null at the end. */
  find(step, at = this.#goal ?? this.frame) {
    const i = step > 0 ? this.stops.findIndex((s, k) => this.begin(k) > at + 1) : this.stops.findLastIndex(s => s.frame < at - 1); if (i < 0) return null;
    const frame = this.direction > 0 ? this.begin(i) : this.end(i), time = this.ready ? this.#lasts(frame) : 0; return { stop: i, frame, time, far: time > QUICK.longest };
  }
  /** Goes there quickly along the route. */
  go(frame) { this.#goal = frame; this.#changed(); }

  /** One picture. wait = something is in the way, stand still. Returns true while the camera moves. */
  update(dt, wait = false) {
    if (!this.ready) return false;
    const was = this.frame, goal = this.#goal; let f = was, rate = this.#rate.value;
    if (goal != null) {
      const dir = Math.sign(goal - f) || 1; let r = rate * dir;                // gets quicker by `gain`; gets slower as the pieces ahead ask for it
      for (let n = Math.ceil(Math.abs(r)) + 2, h = dt / n; n && (goal - f) * dir > 0; n--) { const g = this.#gain(this.#piece(f, dir)) * h; r = wait ? Math.max(0, r - 3 * g) : Math.min(r + g, this.#quick(f, goal, dir)); f += dir * r * this.fps * h; }
      if ((goal - f) * dir <= 0) { f = goal; this.#goal = null; r = this.playing ? this.speed : 0; rate = this.direction * r; } else rate = dir * r;      // the route stands still at a stop, so nothing jerks here
      this.#rate.set(rate);
    } else {
      const want = wait || !this.playing ? 0 : this.direction * this.speed; rate = this.#rate.to(want, dt); if (!want && Math.abs(rate) < .004) { this.#rate.set(0); rate = 0; }
      f += rate * this.fps * dt;
    }
    const last = f >= this.frames && rate > 0 || f <= 1 && rate < 0; if (last) { f = Math.min(Math.max(f, 1), this.frames); this.#rate.set(0); }
    this.#put(f); if (last && this.playing && this.#goal == null) { this.playing = false; this.#changed(); }
    return this.frame !== was;
  }

  // The stop is the last one that was reached in the direction of travel
  #put(frame) {
    this.frame = frame; let i;
    if (this.direction > 0) { i = this.stops.findLastIndex((s, k) => this.begin(k) <= frame + .01); if (i < 0) i = 0; } else { i = this.stops.findIndex(s => s.frame >= frame - .01); if (i < 0) i = this.stops.length - 1; }
    if (i !== this.stop) { this.stop = i; this.#changed(); }
  }
}
