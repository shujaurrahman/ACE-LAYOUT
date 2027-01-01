// The raw sounds of the office, worked out in code. No recordings, and nothing of the page in here, so it also runs in Node.
// When two things touch, we hear a burst of noise: how loud each octave is, how fast it swells, how long it takes to die away.
// Chance moves every one of these a little, because no two real steps are alike and a repeated sound is heard at once.

export const RATE = 48000;
const LOOP = 2 ** 15, db = v => 10 ** (v / 20);

/** Random numbers that are the same on every visit. */
export const chance = s => () => { s = s + 0x6d2b79f5 | 0; let t = Math.imul(s ^ s >>> 15, 1 | s); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 2 ** 32; };

/** Steady noise without a seam: every note that fits into the loop, `note(hz)` gives its strength left and right.
 *  Each note comes from a direction of its own and so reaches the second ear a little sooner or later, as in a real room. Loudness 1 (RMS). */
function weave(random, size, rate, note) {
  const re = new Float64Array(size), im = new Float64Array(size), turn = 2 * Math.PI;
  for (let i = 1; i < size / 2; i++) {
    const hz = i * rate / size, [l, r] = note(hz), p = turn * random(), q = p + hz * .0037 * (2 * random() - 1);
    const lx = l * Math.cos(p), ly = l * Math.sin(p), rx = r * Math.cos(q), ry = r * Math.sin(q);
    re[i] = lx - ry; im[i] = ly + rx; re[size - i] = lx + ry; im[size - i] = rx - ly;             // left becomes the real, right the imaginary part
  }
  for (let i = 1, j = 0; i < size; i++) { let b = size >> 1; for (; j & b; b >>= 1) j ^= b; j ^= b; if (i < j) { [re[i], re[j]] = [re[j], re[i]]; [im[i], im[j]] = [im[j], im[i]]; } }
  for (let n = 2; n <= size; n *= 2) for (let k = 0; k < n / 2; k++) {                            // fast Fourier transform
    const c = Math.cos(turn * k / n), s = Math.sin(turn * k / n);
    for (let i = k, j; i < size; i += n) { j = i + n / 2; const x = re[j] * c - im[j] * s, y = re[j] * s + im[j] * c; re[j] = re[i] - x; im[j] = im[i] - y; re[i] += x; im[i] += y; }
  }
  return [re, im].map(v => { let sum = 0; for (const x of v) sum += x * x; const g = 1 / Math.sqrt(sum / size); return Float32Array.from(v, x => x * g); });
}

/** Noise that goes on and on. `levels`: one for each octave from 63 Hz to 8 kHz, in dB. */
export const air = (random, size, levels, rate = RATE) => weave(random, size, rate, hz => {
  const o = Math.log2(hz / 63), k = Math.min(Math.max(Math.floor(o), 0), 6), a = db(o < 0 ? levels[0] + 18 * o : levels[k] + (levels[k + 1] - levels[k]) * Math.min(o - k, 1.5)) / Math.sqrt(hz); return [a, a];
});

/** What the bursts are cut from: a loop of noise for each octave, made two at a time. */
export const pair = (random, k) => { const of = hz => Math.round(Math.log2(hz / 62.5)); return weave(random, LOOP, RATE, hz => [of(hz) === k ? hz ** -.5 : 0, of(hz) === k + 1 ? hz ** -.5 : 0]); };

/** One touch, added to `out` at `at` ms. It swells for `rise` ms and is 20 dB weaker after `fade` ms, one value or one for each octave.
 *  Chance moves every octave by about `loose` dB, and by `rough` dB again every 11 ms. */
function burst(out, { random, octaves }, at, levels, { level = 0, rise = 2, fade, loose = 3, rough = 0 }) {
  const some = dB => (random() + random() + random() - 1.5) * 2 * dB, all = some(loose / 2), from = Math.round(at * RATE / 1000), every = 528;
  levels.forEach((v, k) => {
    const up = Math.max(rise, 5.6 / 2 ** k) * RATE / 1000, down = (fade[k] ?? fade) * RATE / 1000, n = Math.min(Math.ceil(up + 1.8 * down), out.length - from), less = .1 ** (1 / down), skip = Math.floor(random() * LOOP), noise = octaves[k];
    let e = db(level + v + all + some(loose)), a, b = db(some(rough));
    for (let i = 0; i < n; i++) {
      const j = i % every; if (!j) { a = b; b = db(some(rough)); }
      if (i > up) e *= less;
      out[from + i] += noise[skip + i & LOOP - 1] * e * (i < up ? Math.sin(Math.PI / 2 * i / up) ** 2 : 1) * (a + (b - a) * j / every) * Math.min(1, 6 - 6 * i / n);
    }
  });
}
const empty = ms => new Float32Array(Math.ceil(ms * RATE / 1000));
const full = sound => { let top = 0; for (const v of sound) top = Math.max(top, Math.abs(v)); for (let i = 0; i < sound.length; i++) sound[i] /= top; return sound; };

/** What a room gives back, 60 dB weaker after `seconds`, the high notes sooner. The left and the right ear hear it differently. */
export const echo = (kit, seconds) => [0, 1].map(() => {
  const out = empty(seconds * 640); burst(out, kit, 6, [-8, -4, -1, -2, -6, -10, -14, -18], { rise: .1, fade: [1.1, 1.05, 1, 1, .95, .8, .6, .4].map(v => v * seconds * 333), loose: 0 });
  let sum = 0; for (const v of out) sum += v * v; return out.map(v => v / Math.sqrt(sum));
});

// ---------------------------------------------------------------- the floors
// heel, toe: how they land. sole: what rubs in between, quiet, but without it a step sounds like a hammer. rise: ms the landing takes, soft floors take longer.
const FADE = [36, 27, 19, 12, 10, 9, 8, 8], CLOTH = [-50, -40, -20, -10, -5, -3, -5, -10];
export const FLOOR = {
  stone: { heel: [-24, -16, -6, 0, -3, -13, -25, -36], toe: [-27, -20, -8, -1, -2, -11, -22, -33], sole: [-38, -27, -7, -2, -2, -7, -14, -20], rise: 2, dull: 1, roll: -22 },
  terrazzo: { heel: [-26, -18, -7, -1, -3, -12, -24, -34], toe: [-29, -22, -9, -2, -2, -10, -21, -31], sole: [-38, -27, -7, -2, -2, -7, -14, -20], rise: 1.6, dull: .9, roll: -22 },
  tile: { heel: [-27, -19, -7, -1, -3, -12, -23, -33], toe: [-30, -23, -9, -2, -2, -10, -20, -30], sole: [-38, -27, -7, -2, -2, -7, -14, -20], rise: 1.4, dull: 1, roll: -22 },
  carpet: { heel: [-15, -8, -3, -4, -9, -18, -28, -37], toe: [-19, -11, -4, -3, -7, -16, -26, -35], sole: [-32, -22, -9, -4, -3, -5, -9, -14], rise: 5, dull: 1.4, roll: -19 },
};

/** One step in two pieces, so that the time between them can follow the pace. The heel lands 24 ms after the start of its piece, the toe 14 ms. */
export function step(kit, { heel, toe, sole, rise, dull, roll }) {
  const { random } = kit, fade = FADE.map(v => v * dull), a = empty(360), b = empty(460);
  burst(a, kit, 16 * random(), heel, { level: -15, rise: 5, fade: 9, loose: 4 });                 // the edge of the heel, its landing, its flat side
  burst(a, kit, 24, heel, { rise, fade, loose: 5 });
  burst(a, kit, 29 + 9 * random(), heel, { level: -9, rise: rise * 1.5, fade, loose: 4 });
  burst(a, kit, 36, sole, { level: roll, rise: 18, fade: 170, rough: 3 });
  burst(b, kit, 0, toe, { level: -11, rise: 6, fade: 12, loose: 4 });
  burst(b, kit, 14, toe, { rise: rise * 3, fade, loose: 5 });
  burst(b, kit, 22, sole, { level: roll + 7, rise: 14, fade: 120, rough: 3 });
  burst(b, kit, 110 + 60 * random(), CLOTH, { level: -21, rise: 90, fade: 140, rough: 3 });       // the trouser leg
  return { heel: full(a), toe: full(b) };
}

// ---------------------------------------------------------------- what closes: [ms, levels, how]
// A door is heard as a door through its order: the latch, the leaf that meets its frame, what rattles after it.
const CLICK = [-40, -32, -20, -11, -6, -4, -5, -9], LEAF = [-9, -5, -6, -8, -12, -16, -22, -28], PANE = [-11, -6, -7, -10, -14, -19, -25, -30], SMALL = [-17, -7, -3, -5, -10, -17, -24, -32];
export const STOP = {
  glass: [[22, CLICK, { level: -16, rise: 1, fade: 9 }], [40, PANE, { rise: 4, fade: [100, 78, 56, 36, 24, 16, 11, 9] }], [95, CLICK, { level: -18, rise: 3, fade: 70, rough: 6 }], [145, PANE, { level: -14, rise: 4, fade: 30 }]],
  timber: [[0, CLICK, { level: -22, rise: 1, fade: 9 }], [60, LEAF, { rise: 1.8, fade: [117, 94, 65, 44, 31, 22, 16, 12] }], [72, CLICK, { level: -20, rise: 1, fade: 14, rough: 5 }], [176, CLICK, { level: -23, rise: 3, fade: 75, rough: 6 }]],
  fire: [[0, CLICK, { level: -24, rise: 1, fade: 10 }], [70, LEAF.map((v, k) => v + 4 - k), { rise: 1.6, fade: [150, 120, 84, 56, 38, 26, 18, 13] }], [84, CLICK, { level: -21, rise: 1, fade: 16, rough: 5 }], [200, CLICK, { level: -25, rise: 3, fade: 80, rough: 6 }]],
  lift: [[0, [-3, 0, -3, -10, -13, -19, -23, -30], { rise: 2.5, fade: [108, 83, 58, 37, 25, 18, 14, 11] }], [12, CLICK, { level: -22, rise: 3, fade: 60, rough: 6 }], [51, [-6, -2, -2, -8, -14, -21, -27, -34], { level: -18, rise: 3, fade: 30 }]],
  soft: [[0, SMALL, { rise: 2.5, fade: [70, 58, 42, 28, 20, 14, 11, 8] }], [8, CLICK, { level: -28, rise: 3, fade: 25, rough: 6 }], [30, SMALL, { level: -13, rise: 3, fade: 30 }]],
  latch: [[0, CLICK, { level: -10, rise: 1, fade: 8 }], [30, CLICK, { level: -9, rise: 4, fade: 30, rough: 6 }], [95, CLICK, { level: -2, rise: 1, fade: 12, rough: 5 }], [99, SMALL, { level: -10, rise: 2, fade: 30 }]],
};

/** The end of a movement, or the click with which it begins. */
export const stop = (kit, parts) => { const out = empty(400); for (const [at, levels, how] of parts) burst(out, kit, at, levels, how); return full(out); };

// ---------------------------------------------------------------- what goes on and on
export const TONE = [-4, -3, -7, -11.5, -16.5, -22.5, -30, -40];   // air conditioning, as quiet plant is designed: about 5 dB less in each octave
export const ROLL = { lift: [-13, -7, -6, -9, -14, -19, -23, -31], drawer: [-20, -9, -5, -5, -7, -11, -17, -28] };      // rollers in a rail
