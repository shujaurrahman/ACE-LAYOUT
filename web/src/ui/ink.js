// Words and icons lie directly on the picture, without boxes. This looks at the picture under each of them eight times a second, takes dark or light ink,
// and puts as much soft veil behind them as a contrast of 5 : 1 needs, 3.5 : 1 for icons. On a white ceiling or a dark wall that is none at all.
// The worst piece of the width of one icon decides: a bright strip of floor under a single button counts as well.
// Of the two inks it takes the one whose veil changes the picture less. What stands along one edge shares it; left and right differ only where that clearly pays, as with a white wall on one side and a dark floor on the other.
// The line of the tour crosses light and dark ground at the same time. It has an ink of its own and no veil, only a thin halo, like a line on a map.
// Words that change their colour every two seconds are restless. So while somebody walks only the veil follows the picture, and the ink changes after a lasting advantage: in the tour about every nine seconds for the name, every twenty for the note.
// Only what can be seen has a vote: the controls that rest take the ink of the name.
// The better ink comes at once when the visitor stands, and together with the name of a new room, where nobody sees the change.
import { clamp } from './dom.js';

const W = 192, H = 108, WORDS = [.55, .41], ICONS = [.46, .52];   // grey values: dark ink needs a ground above the first one, light ink one below the second
const DARK = .08, PALE = .95;   // grey values of the two veils, the pale one lies behind dark ink
const PAIRS = [[false, false], [true, true], [false, true], [true, false]];   // light ink on the left, on the right
const PATIENCE = 1.4, HASTE = .3, LEAK = .05, EASE = .06;   // the advantage of the other ink, less LEAK, adds up at each reading. It is taken above PATIENCE, above HASTE when the visitor stands. A veil comes at once and goes by EASE
const EVERY = 125, AHEAD = .025;   // ms between two readings. While the picture moves it also looks this part of the width to the left and right of the words, so that the veil is there before a dark post is
export { ICONS };
// Whoever reads pixels waits until the graphics card has finished, up to a tenth of a second when it is busy. A worker waits, the picture does not.
const READER = `const g = new OffscreenCanvas(${W}, ${H}).getContext('2d', { willReadFrequently: true });
onmessage = ({ data }) => { g.drawImage(data, 0, 0); data.close(); const { buffer } = g.getImageData(0, 0, ${W}, ${H}).data; postMessage(buffer, [buffer]); };`;

export class Ink {
  constructor(canvas) {
    this.canvas = canvas; this.items = []; this.asked = []; const edge = () => ({ light: PAIRS[0], debt: 0, free: 3 }); this.edges = { upper: edge(), lower: edge(), line: edge() }; this.paper = null; this.next = 0; this.mean = [200, 194, 184];
    this.copy = new OffscreenCanvas(W, H).getContext('2d'); this.copy.imageSmoothingQuality = 'medium';
    this.reader = new Worker(URL.createObjectURL(new Blob([READER], { type: 'text/javascript' }))); this.reader.onmessage = ({ data }) => { this.px = new Uint8ClampedArray(data); this.busy = false; this.judge(); };
  }
  add(els, { need = WORDS, edge = null, rests = true } = {}) { for (const el of els) { el.classList.add('ink'); this.items.push({ el, need, edge, rests, veil: 0 }); } }
  /** In another place or another light the better ink comes at once. Three readings, because the first may still show the place before. The promise holds as soon as the next choice is made. */
  fresh(readings = 3, names = Object.keys(this.edges)) { for (const n of names) this.edges[n].free = Math.max(readings, this.edges[n].free); this.next = 0; return new Promise(done => this.asked.push(done)); }
  /** Above eye height the ground is the paper of the drawing: dark ink ('still'). In a 'flight' the picture changes faster than the words could follow, so the veil is the one that would do over black. null: back in the rooms. */
  over(state) { if (state === this.paper) return; const other = state === null || this.paper === null; this.paper = state; if (other) this.fresh(); else this.next = 0; }
  // Directly after office.render and in the same task, later the drawing buffer is empty. An engine that rests draws nothing: then this copy is empty, changes nothing in the reader, and the last picture still holds.
  look(now, stands) {
    if (now < this.next || this.busy || !this.canvas.width) return; this.next = now + EVERY; this.patience = stands ? HASTE : PATIENCE; this.ahead = stands ? 0 : AHEAD * W;
    this.copy.drawImage(this.canvas, 0, 0, W, H); const b = this.copy.canvas.transferToImageBitmap(); this.busy = true; this.reader.postMessage(b, [b]);
  }
  judge() {
    const { px } = this, box = this.canvas.getBoundingClientRect(), kx = W / box.width, ky = H / box.height; let r = 0, g = 0, b = 0;
    for (let i = 0; i < px.length; i += 4) { r += px[i]; g += px[i + 1]; b += px[i + 2]; } this.mean = [r, g, b].map(v => Math.round(v / (W * H)));
    const found = this.items.flatMap(item => { const { el, need: [D, L] } = item;
      const q = el.getBoundingClientRect(); if (!q.width || !q.height) return []; const v = [], columns = [], wide = Math.max(1, Math.round(24 * kx)), mean = l => l.reduce((a, b) => a + b, 0) / l.length;
      const from = (v, k, n) => clamp(Math.floor(v * k), 0, n - 1), to = (v, k, n) => clamp(Math.ceil(v * k) - 1, 0, n - 1);
      for (let x = from(q.left - this.ahead / kx, kx, W); x <= to(q.right + this.ahead / kx, kx, W); x++) { const l = []; for (let y = from(q.top, ky, H); y <= to(q.bottom, ky, H); y++) { const i = (y * W + x) * 4; l.push((px[i] * .3 + px[i + 1] * .59 + px[i + 2] * .11) / 255); } v.push(...l); columns.push(mean(l)); }
      const pieces = columns.slice(0, Math.max(1, columns.length - wide + 1)).map((_, i) => mean(columns.slice(i, i + wide))); v.sort((m, n) => m - n);
      const low = Math.min(v[Math.floor(v.length * .06)], ...pieces), high = Math.max(v[Math.ceil(v.length * .94) - 1], ...pieces);
      const dark = low < D ? (D - low) / (PALE - low) : 0, light = high > L ? (high - L) / (high - DARK) : 0, change = veil => mean(v.map(x => Math.abs(x - veil)));
      return { item, edge: item.edge || (q.top + q.bottom < box.height ? 'upper' : 'lower'), side: +(q.left + q.right > box.width), wide: q.left < box.width * .3 && q.right > box.width * .7, dark, light, seen: [dark * change(PALE), light * change(DARK)] };
    });
    for (const name in this.edges) {
      const edge = this.edges[name], free = edge.free-- > 0, own = found.filter(f => f.edge === name), votes = own.filter(f => !(this.resting && f.item.rests)), split = votes.some(f => f.wide) ? 9 : .06;   // what reaches across the whole picture binds both sides
      const cost = pair => Math.hypot(...votes.map(f => f.seen[+pair[f.side]])) / Math.sqrt(votes.length || 1) + (pair[0] === pair[1] ? 0 : split);   // one strong veil is worse than two weak ones
      const best = this.paper === null ? PAIRS.reduce((a, b) => cost(b) < cost(a) ? b : a) : PAIRS[0], lead = cost(edge.light) - cost(best) - LEAK; edge.debt = Math.max(0, edge.debt + lead);
      if (this.paper !== null || (free ? lead > 0 : edge.debt > this.patience)) { edge.light = best; edge.debt = 0; }
      for (const { item, side, ...f } of own) {
        const ink = edge.light[side] ? 'light' : 'dark', need = this.paper === 'flight' ? item.need[0] / PALE : f[ink], { el } = item;
        item.veil = free || ink !== el.dataset.ink ? need : Math.max(need, item.veil - EASE); el.dataset.ink = ink; el.style.setProperty('--veil', item.veil.toFixed(2));
      }
    }
    for (const done of this.asked.splice(0)) done();
  }
}
