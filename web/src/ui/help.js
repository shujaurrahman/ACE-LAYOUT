// Help (H), and the two short hints of the very first visit.
import { h, s, button, icon, coarse, wait } from './dom.js';

const cap = k => h('kbd', {}, /^(up|down|left|right)$/.test(k) ? icon(k) : k), caps = ks => h('span', { class: 'caps' }, ks.map(cap));
const MOUSE = [['Look round', 'Drag'], ['Go there', 'Click the floor'], ['One step', 'Scroll'], ['Open', 'Click a door, lift or drawer']];
const WALK = [['Walk', ['W', 'S', 'up', 'down']], ['Step sideways', ['A', 'D']], ['Turn', ['left', 'right']], ['Faster', ['Shift']], ['Turn round', ['Q']], ['Back to the lift lobby', ['R']]];
const VIEW = [['Plan', ['M']], ['3D plan view', ['O']], ['Day, sunset, night', ['1', '2', '3']], ['Sound, full screen', ['V', 'F']]];
const TOUR = [['Tour', ['T']], ['Pause', ['Space']], ['Backwards', ['B']], ['Previous, next room', ['P', 'N']], ['Slower, faster', ['−', '+']], ['Close, leave', ['Esc']]];
const TOUCH = [['Walk', 'Left thumb'], ['Look round', 'Right thumb'], ['Go there', 'Tap the floor'], ['Open', 'Tap a door, lift or drawer'], ['Zoom in the 3D plan view', 'Pinch']];
const ICONS = [['plan', 'Plan'], ['view3d', '3D plan view'], ['tour', 'Tour'], ['mute', 'Sound'], ['day', 'Day'], ['sunset', 'Sunset'], ['night', 'Night'], ['full', 'Full screen']];

// The screen with its two halves: a stick under the left thumb, looking under the right one.
const thumbs = (w, hgt, cls) => { const y = hgt - 58, a = w * .25, b = w * .75; return s('svg', { viewBox: `0 0 ${w} ${hgt}`, class: cls, 'aria-hidden': 'true' },
  s('rect', { x: 1, y: 1, width: w - 2, height: hgt - 2, rx: 13 }), s('path', { class: 'faint', d: `M${w / 2} ${y - 34}V${hgt - 1}` }), s('circle', { cx: a, cy: y, r: 20 }), s('circle', { class: 'solid', cx: a, cy: y - 9, r: 8 }),
  s('path', { d: `M${b} ${y - 19}v38M${b - 19} ${y}h38M${b - 4} ${y - 15}l4-4 4 4M${b - 4} ${y + 15}l4 4 4-4M${b - 15} ${y - 4}l-4 4 4 4M${b + 15} ${y - 4}l4 4-4 4` }), ...[[a, 'Walk'], [b, 'Look']].map(([x, t]) => s('text', { x, y: hgt - 14 }, t))); };

export class Help {
  constructor(ui) {
    this.ui = ui; const list = (rows, cls) => h('dl', { class: cls }, rows.map(([a, b]) => h('div', {}, h('dt', {}, a), h('dd', {}, Array.isArray(b) ? caps(b) : b))));
    this.el = h('dialog', { id: 'help-panel', class: 'sheet help', 'aria-labelledby': 'help-title' },
      h('header', {}, h('h2', { id: 'help-title' }, 'Moving about'), button('help-close', 'Close help', 'Esc', 'close', () => ui.panel(null))),
      h('div', { class: 'body keys' }, h('div', {}, list(MOUSE), list(WALK)), h('div', {}, list(VIEW), list(TOUR))),
      h('div', { class: 'body touch' }, thumbs(150, 190, 'tall'), thumbs(220, 118, 'wide'), list(TOUCH), h('ul', {}, ICONS.filter(([i]) => i !== 'full' || document.fullscreenEnabled).map(([i, t]) => h('li', {}, icon(i), t)))));
    this.hint = h('p', { id: 'hint', hidden: true });
  }
  // A line that stays, for the 3D plan view.
  stay(text) { this.kept = text; this.hint.classList.toggle('on', !!text); this.hint.hidden = !text; if (text) this.hint.textContent = text; }
  // Only once per browser. A first step or a first look round is proof enough that the hint did its work.
  async first() {
    try { if (localStorage.getItem('ace-hints')) return; localStorage.setItem('ace-hints', '1'); } catch { /* private window: show them */ }
    const phone = coarse.matches; await wait(900); await this.show(phone ? 'Left thumb walks, right thumb looks. Tap the floor to go there.' : 'Walk with W A S D or the arrows. Drag to look round. Click the floor to go there.', 9000, true);
    await this.show(phone ? 'Plan and tour are at the bottom.' : 'M opens the plan, T starts the tour, H shows all keys.', 6000);
  }
  async show(text, ms, untilMoved) {
    const { ui, hint } = this, { pilot } = ui, over = () => pilot.mode !== 'walk' || ui.open || this.kept; if (over()) return;
    const from = { ...pilot.pose }, t0 = performance.now(), age = () => performance.now() - t0; hint.textContent = text; hint.hidden = false; await wait(40); hint.classList.add('on');
    while (age() < ms && !over()) { const p = pilot.pose; if (untilMoved && age() > 2500 && Math.hypot(p.x - from.x, p.z - from.z) + Math.abs(p.yaw - from.yaw) > 1.3) break; await wait(150); }
    if (this.kept) return; hint.classList.remove('on'); await wait(450); if (!this.kept) hint.hidden = true;
  }
}
