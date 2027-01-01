// What is drawn over the picture: the ring on the floor where a click sends the visitor, the thumb stick, and the room names in the 3D plan view.
import { h, s, clamp } from './dom.js';

export class Overlay {
  constructor(ui) {
    this.ui = ui; this.moved = 0; const P = ui.office.plan;
    this.ring = s('path', {}); this.base = s('circle', { r: 48 }); this.knob = s('circle', { r: 20 });
    this.stick = s('g', { class: 'stick' }, this.base, this.knob);
    this.svg = s('svg', { class: 'marks', 'aria-hidden': 'true' }, s('g', { class: 'ring' }, this.ring), this.stick);
    // First the rooms, then the parts of the open office, the larger ones before the smaller: where a name finds no place it waits until the visitor comes closer.
    const ends = (ring, i) => [Math.min(...ring.map(p => p[i])), Math.max(...ring.map(p => p[i]))], name = ({ name, label }, [x0, x1], [z0, z1], first) => ({ name, at: label, box: [[x0, z0], [x1, z0], [x0, z1], [x1, z1]], rank: first + (x1 - x0) * (z1 - z0), dx: 0, dy: 0 });
    this.names = [...P.rooms.filter(r => !r.unnamed).map(r => name(r, ends(r.ring, 0), ends(r.ring, 1), 1000)), ...P.areas.filter(a => /^(COLLAB|WAITING|BOOTHS|REPRO|WS-)/.test(a.id)).map(a => name(a, [a.rect[0], a.rect[2]], [a.rect[1], a.rect[3]], 0))].sort((a, b) => b.rank - a.rank);
    this.labels = h('div', { class: 'names', 'aria-hidden': 'true' }, this.names.map(n => n.el = h('span', {}, n.name)));
    ui.pilot.on('target', t => { if (t) this.target = { ...t, t: 0 }; else if (this.target) this.target.gone = true; });
    ui.pilot.on('stick', t => { this.stick.classList.toggle('on', !!t.active); if (t.active) { this.base.setAttribute('transform', `translate(${t.x} ${t.y})`); this.knob.setAttribute('transform', `translate(${t.x + t.dx * 48} ${t.y + t.dy * 48})`); } });
  }
  show(n, on) { if (n.on !== on) { n.on = on; n.since = performance.now(); n.el.classList.toggle('on', on); } }
  // Place of a point of the office on the screen in CSS pixels, null behind the camera. Uses the matrices of the last frame.
  project(x, y, z) {
    const { camera, canvas } = this.ui, v = camera.matrixWorldInverse.elements, p = camera.projectionMatrix.elements, m = (e, a, b, c, d, i) => e[i] * a + e[i + 4] * b + e[i + 8] * c + e[i + 12] * d;
    const a = m(v, x, y, z, 1, 0), b = m(v, x, y, z, 1, 1), c = m(v, x, y, z, 1, 2), w = m(p, a, b, c, 1, 3); if (w <= .02) return null;
    return [(m(p, a, b, c, 1, 0) / w + 1) / 2 * canvas.clientWidth, (1 - m(p, a, b, c, 1, 1) / w) / 2 * canvas.clientHeight];
  }
  frame(dt) {
    const t = this.target;
    if (t) {
      t.t += dt; const show = t.gone ? (t.fade = (t.fade ?? 1) - dt * 4) : clamp(1.6 - t.t, 0, 1) * clamp(t.t * 8, 0, 1), r = .2 + .05 * Math.exp(-t.t * 6), pts = [];
      for (let i = 0; i < 28; i++) { const p = this.project(t.x + Math.cos(i / 14 * Math.PI) * r, .01, t.z + Math.sin(i / 14 * Math.PI) * r); if (p) pts.push(p.map(v => v.toFixed(1)).join()); }
      this.ring.setAttribute('d', pts.length === 28 ? `M${pts.join('L')}Z` : ''); this.ring.style.opacity = Math.max(0, show); if (show <= 0 && t.t > .3) { this.target = null; this.ring.setAttribute('d', ''); }
    }
    // The pilot takes no clicks while it flies up, and names would stand at odd places: they come when the camera has arrived. High up and still, because the flight also starts slowly.
    const { pilot, camera: { position: c } } = this.ui, was = this.eye || c, still = Math.hypot(c.x - was.x, c.y - was.y, c.z - was.z) < .002; this.eye = { x: c.x, y: c.y, z: c.z };
    const on = pilot.mode === 'plan' && (this.on || (c.y > 6 && still)), first = on && !this.on; if (on !== this.on) { this.on = on; this.labels.classList.toggle('on', on); for (const n of this.names) { this.show(n, false); n.k = n.free = 0; } } if (!on) return;
    const now = performance.now(), w = this.ui.canvas.clientWidth, hgt = this.ui.canvas.clientHeight;
    // Names keep clear of the words and buttons around the picture.
    if (now > (this.look || 0)) { this.look = now + 400; const { mark, corner, room, note, controls, help } = this.ui; this.edge = [mark, corner, room, note, controls, help.hint].map(e => e.getBoundingClientRect()).filter(r => r.width).map(r => [r.left - 6, r.top - 4, r.right + 6, r.bottom + 4]); }
    const taken = [...this.edge], gap = Math.min(w, hgt) < 720 ? 3 : 0, line = 20 + gap;      // a small picture carries fewer names, with more air around each
    const moves = [[0, 0], [0, -line], [0, line], [28, 0], [-28, 0], [28, -line], [-28, -line], [28, line], [-28, line]];
    // While the view turns, the names on show keep their places and the others wait for a free one. At rest the rooms come first again.
    if (!still) this.moved = now; const calm = first || now - this.moved > 400;
    for (const n of calm ? this.names : [...this.names].sort((a, b) => b.on - a.on)) {
      if (!n.w) { n.w = n.el.offsetWidth; n.h = n.el.offsetHeight; }
      const p = this.project(n.at[0], 1.2, n.at[1]), a = n.w / 2 + 2 + gap, b = n.h / 2 + 1 + gap; let at, own;
      // Where a name would cover another one it moves a little, but never off its own room. Its last place comes first, so that it does not jump while the view turns.
      if (p && p[0] > 0 && p[0] < w) for (const k of [n.k, ...moves.keys()]) {
        const [dx, dy] = moves[k], x = p[0] + dx, y = p[1] + dy, c = clamp(x, a + 4, w - a - 4), q = [c - a, y - b, c + a, y + b];
        if (k) { own ||= n.box.map(e => this.project(e[0], 1.2, e[1]) || p); if (own.every(e => e[0] < x) || own.every(e => e[0] > x) || own.every(e => e[1] < y) || own.every(e => e[1] > y)) continue; }
        if (q[1] > 0 && q[3] < hgt && !taken.some(t => q[0] < t[2] && q[2] > t[0] && q[1] < t[3] && q[3] > t[1])) { n.k = k; at = q; break; }
      }
      // Nothing blinks: a name comes back when its place has been free for a moment, fades where it is, and glides from one place to the next.
      if (at) { taken.push(at); n.free ||= now; if (first || now - n.free > 300) this.show(n, true); } else { n.free = 0; this.show(n, false); }
      if (!p) continue; const s = first || (!n.on && now - n.since > 300) ? 1 : 1 - Math.exp(-dt * 12), [dx, dy] = moves[n.k]; n.dx += (dx - n.dx) * s; n.dy += (dy - n.dy) * s;
      n.el.style.transform = `translate(${(clamp(p[0] + n.dx, a + 4, w - a - 4) - n.w / 2).toFixed(1)}px,${(p[1] + n.dy - n.h / 2).toFixed(1)}px)`;
    }
  }
}
