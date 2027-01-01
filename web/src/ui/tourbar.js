// The tour (T): a dimension line across the picture. Every oblique tick is a stop, the bold part is what has been walked.
import { h, button, redraw, clamp } from './dom.js';

const SPEEDS = [.5, .75, 1, 1.5, 2], WORDS = { .5: '½', .75: '¾', 1.5: '1½' }, word = v => `${WORDS[v] || Math.round(v * 100) / 100}×`;
export class TourBar {
  constructor(ui) {
    const { pilot } = ui, { frames, stops } = pilot.tour; Object.assign(this, { ui, pilot, frames, stops });
    this.line = h('input', { type: 'range', id: 'tour-line', min: 1, max: frames, step: 1, value: 1, 'aria-label': 'Place in the tour', oninput: () => this.seek(+this.line.value) });
    this.name = h('span', { class: 'tag', hidden: true });
    this.track = h('div', { class: 'track' }, h('div', { class: 'rule' }, h('i', { class: 'walked' }), stops.map(t => h('i', { class: 'tick', style: `left:${(t.frame - 1) / (frames - 1) * 100}%` }))), this.line, this.name);
    this.ticks = [...this.track.querySelectorAll('.tick')];
    this.back = button('tour-back', 'Play backwards', 'B', 'back', () => this.play(-1)); this.forth = button('tour-play', 'Play', 'Space', 'play', () => this.play(1));
    this.speed = h('button', { id: 'tour-speed', type: 'button', class: 'btn speed', 'data-tip': 'Speed', 'data-key': '+ −', onclick: () => this.faster(1, true) });
    this.keys = h('div', { class: 'keys' }, button('tour-prev', 'Previous room', 'P', 'prev', () => pilot.prevStop()), this.back, this.forth, button('tour-next', 'Next room', 'N', 'next', () => pilot.nextStop()), this.speed);
    this.leave = button('tour-leave', 'Leave the tour', 'T', 'close', () => pilot.leaveTour()); this.el = h('div', { id: 'tour-bar', role: 'group', 'aria-label': 'Tour' }, this.keys, this.track, this.leave);
    this.track.addEventListener('pointermove', e => this.point(e)); this.track.addEventListener('pointerleave', () => { this.name.hidden = true; });
    pilot.on('tour', () => this.draw()); this.draw();
  }
  play(direction) { const t = this.pilot.tour; if (t.playing && t.direction === direction) this.pilot.pauseTour(); else this.pilot.playTour({ direction, speed: t.speed }); }
  pause() { const t = this.pilot.tour; if (t.playing) this.pilot.pauseTour(); else this.pilot.playTour({ direction: t.direction, speed: t.speed }); }
  faster(by, round) { const i = SPEEDS.findIndex(v => v >= this.pilot.tour.speed - .01), n = SPEEDS.length; this.pilot.setTourSpeed(SPEEDS[round ? (i + by) % n : clamp(i + by, 0, n - 1)]); }
  // Close to a tick the stop itself is meant.
  near(frame) { const s = this.stops.reduce((a, b) => Math.abs(b.frame - frame) < Math.abs(a.frame - frame) ? b : a); return { stop: s, close: Math.abs(s.frame - frame) / this.frames * this.track.clientWidth < 7 }; }
  seek(frame) { const n = this.near(frame); this.pilot.seekTour(n.close ? n.stop.frame : frame); }
  // The name of the stop that the pointer is on the way to.
  point(e) {
    const r = this.track.getBoundingClientRect(), f = 1 + clamp((e.clientX - r.left) / r.width, 0, 1) * (this.frames - 1), n = this.near(f), stop = n.close ? n.stop : this.stops.find(s => s.frame >= f) || this.stops.at(-1);
    this.name.hidden = false; this.name.textContent = stop.name; const half = this.name.offsetWidth / 2; this.name.style.left = clamp((stop.frame - 1) / (this.frames - 1) * r.width, half, r.width - half) + 'px';
  }
  draw() {
    const t = this.pilot.tour, on = d => t.playing && t.direction === d;
    for (const [b, d, name, label] of [[this.forth, 1, 'play', 'Play'], [this.back, -1, 'back', 'Play backwards']]) { redraw(b, on(d) ? 'pause' : name); const text = on(d) ? 'Pause' : label; b.setAttribute('aria-label', text); b.dataset.tip = text; }
    this.speed.textContent = word(t.speed); this.speed.setAttribute('aria-label', `Speed, ${t.speed} times`);
    this.ticks.forEach((e, i) => e.classList.toggle('now', i === t.stop));
  }
  frame() {
    const f = Math.round(this.pilot.tour.frame); if (f === this.at) return; this.at = f;
    if (document.activeElement !== this.line || this.pilot.tour.playing) this.line.value = f;
    this.track.style.setProperty('--at', (f - 1) / (this.frames - 1)); this.line.setAttribute('aria-valuetext', this.stops[this.pilot.tour.stop]?.name || '');
  }
}
