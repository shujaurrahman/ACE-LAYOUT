// Everything around the picture. It listens to engine and pilot, calls their methods, and keeps out of the way while somebody walks.
import { h, button, redraw, wait, calm, coarse, small, upright, clamp } from './dom.js';
import { Ink, ICONS } from './ink.js';
import { PlanPanel } from './planpanel.js';
import { TourBar } from './tourbar.js';
import { Overlay } from './overlay.js';
import { Help } from './help.js';
import { Sound } from './sound.js';

const TIMES = [['day', 'Day', '1'], ['sunset', 'Sunset', '2'], ['night', 'Night', '3']];
const KEYS = { m: 'plan', o: 'view3d', t: 'tour', v: 'sound', h: 'help', '?': 'help', f: 'full', 1: 'day', 2: 'sunset', 3: 'night' };
const TOUR_KEYS = { ' ': 'pause', b: 'tour-back', p: 'tour-prev', n: 'tour-next', '+': 'faster', '=': 'faster', '-': 'slower', _: 'slower' };
const twoFrames = () => new Promise(r => { requestAnimationFrame(() => requestAnimationFrame(r)); setTimeout(r, 120); });   // the timer helps where the page is hidden

export class Interface {
  constructor(office, pilot) {
    Object.assign(this, { office, pilot, camera: office.camera, canvas: document.getElementById('view'), open: null, touched: 0, still: 0, going: 0 });
    this.ink = new Ink(this.canvas); this.sound = new Sound(office, pilot);
    const toggle = { 'aria-pressed': 'false' }, group = (name, ...b) => h('div', { class: 'group', role: 'group', 'aria-label': name }, b);
    this.mark = h('div', { class: 'mark' }, h('strong', {}, 'ACE INSURANCE'), h('span', {}, '2nd floor office'));
    this.room = h('p', { id: 'room' }); this.note = h('p', { id: 'note' }, office.plan.note);
    this.full = button('full', 'Full screen', 'F', 'full', () => this.screen(), toggle); this.full.hidden = !document.fullscreenEnabled; this.corner = h('div', { class: 'corner' });
    this.controls = h('div', { class: 'controls' },
      group('Ways round the office', button('plan', 'Plan', 'M', 'plan', () => this.panel(this.open === 'plan' ? null : 'plan'), { 'aria-expanded': 'false', 'aria-controls': 'plan-panel' }), button('view3d', '3D plan view', 'O', 'view3d', () => pilot.setPlanView(pilot.mode !== 'plan'), toggle), button('tour', 'Tour', 'T', 'tour', () => this.touring(), toggle)),
      group('Light', ...TIMES.map(([id, label, key]) => button(id, label, key, id, () => { office.setTime(id); this.times(); this.ink.fresh(12); }, toggle))),
      group('Sound and help', button('sound', 'Sound', 'V', 'mute', () => this.sounding(), toggle), button('help', 'Help', 'H', 'help', () => this.panel(this.open === 'help' ? null : 'help'), { 'aria-expanded': 'false', 'aria-controls': 'help-panel' })));
    this.skip = h('button', { id: 'skip', type: 'button', class: 'word', 'aria-label': 'Skip the opening', onclick: () => pilot.skipOpening() }, 'Skip');
    this.back = h('button', { id: 'tour-return', type: 'button', class: 'word', 'aria-label': 'Back to the tour', hidden: true, onclick: () => pilot.returnToTour() }, 'Back to the tour');
    this.veilEl = h('div', { id: 'veil' }); this.tip = h('div', { id: 'tip', role: 'tooltip', hidden: true }); this.say = h('p', { id: 'say', 'aria-live': 'polite' });
    this.overlay = new Overlay(this); this.tour = new TourBar(this); this.plan = new PlanPanel(this); this.help = new Help(this);
    this.el = h('div', { id: 'ui' }, this.veilEl, this.overlay.svg, this.overlay.labels, h('div', { class: 'frame' }, this.mark, this.corner, this.help.hint, this.tour.el, this.room, this.note, h('div', { class: 'side' }, this.back, this.skip), this.controls), this.plan.el, this.help.el, this.tip, this.say);
    this.ink.add([this.room, this.note, this.help.hint], { rests: false }); this.ink.add([this.mark, this.back, this.skip]); this.ink.add([this.corner, this.controls, this.tour.keys, this.tour.leave], { need: ICONS }); this.ink.add([this.tour.track], { need: ICONS, edge: 'line' });
    document.body.append(this.el); this.listen(); this.fit(); this.mode(pilot.mode); this.times();
  }

  listen() {
    const { pilot, el } = this, wake = () => { this.touched = performance.now(); this.rest(false); };
    pilot.on('mode', m => this.mode(m)); pilot.on('fade', ({ on, ms }) => this.veil(on, ms));
    pilot.on('room', r => { clearTimeout(this.later); if (!this.chosen) this.later = setTimeout(() => this.name(r.name), this.covered ? 0 : 350); });   // at once while the picture is covered
    addEventListener('keydown', e => this.key(e));
    // Looking round with a pressed button is walking, not a wish for the controls.
    addEventListener('pointermove', e => { if (e.pointerType === 'mouse' && !e.buttons && (Math.abs(e.movementX) + Math.abs(e.movementY) > 0)) wake(); });
    addEventListener('pointerdown', e => { if (e.pointerType !== 'mouse' || el.contains(e.target)) wake(); this.hideTip(); }, true);
    el.addEventListener('focusin', wake);
    // After a click with mouse or finger the keys belong to the picture again; whoever uses Tab keeps the focus.
    el.addEventListener('click', e => { const b = e.target.closest('button'); if (b && e.detail) { if (!this.modal) document.activeElement.blur(); if (coarse.matches && /^(day|sunset|night|sound)$/.test(b.id)) this.showTip(b, 1400); } });
    this.tour.line.addEventListener('pointerup', () => this.tour.line.blur());
    this.tour.line.addEventListener('keydown', e => { if (/^(Arrow|Home|End|Page)/.test(e.key)) e.stopPropagation(); });
    el.addEventListener('pointerover', e => { const b = e.target.closest('[data-tip]'); if (e.pointerType !== 'mouse' || b === this.tipFor) return; this.hideTip(); if (b) { this.tipFor = b; this.tipLater = setTimeout(() => this.showTip(b), 350); } });
    el.addEventListener('pointerleave', () => this.hideTip()); el.addEventListener('focusin', e => { if (e.target.matches('[data-tip]:focus-visible')) this.showTip(e.target); }); el.addEventListener('focusout', () => this.hideTip());
    for (const d of [this.plan.el, this.help.el]) { d.addEventListener('focus', () => { if (!this.modal) d.blur(); }); d.addEventListener('cancel', e => { e.preventDefault(); this.panel(null); }); d.addEventListener('click', e => { if (e.target === d && this.modal) this.panel(null); }); }
    document.addEventListener('fullscreenchange', () => { const on = !!document.fullscreenElement; redraw(this.full, on ? 'window' : 'full'); this.full.setAttribute('aria-pressed', on); });
    small.addEventListener('change', () => { const was = this.open; if (was) { this.panel(null); this.panel(was); } }); upright.addEventListener('change', () => this.fit());
  }
  // Nine buttons of 44 px do not fit side by side on a phone held upright: full screen goes to the top corner.
  fit() { (upright.matches ? this.corner : this.controls.lastElementChild).append(this.full); }

  // One way for mouse, touch, keys and tests: a key presses the button.
  key(e) {
    if (e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || e.target.matches?.('input:not([type=range]), textarea, select')) return;
    if (e.key === 'Escape') { if (this.pilot.mode !== 'opening') this.up(); return; }
    if (e.repeat || this.pilot.mode === 'opening' || (e.key === ' ' && e.target.closest?.('button'))) return;
    const k = e.key.toLowerCase(), digit = /^(Digit|Numpad)([123])$/.exec(e.code), id = (this.pilot.mode === 'tour' && TOUR_KEYS[k]) || KEYS[digit ? digit[2] : k]; if (!id || (this.modal && id !== this.open)) return;
    e.preventDefault(); this.touched = performance.now(); this.rest(false);
    if (id === 'pause') this.tour.pause(); else if (id === 'faster' || id === 'slower') this.tour.faster(id === 'faster' ? 1 : -1); else document.getElementById(id).click();
  }
  // Escape takes back the last thing: panel, tooltip, 3D plan view, tour.
  up() { const tip = !this.tip.hidden; this.hideTip(); if (this.open) this.panel(null); else if (tip) return; else if (this.pilot.mode === 'plan') this.pilot.setPlanView(false); else if (this.pilot.mode === 'tour') this.pilot.leaveTour(); }

  mode(m) {
    this.el.dataset.mode = m; const set = (id, on) => this.controls.querySelector('#' + id).setAttribute('aria-pressed', on);
    set('view3d', m === 'plan'); set('tour', m === 'tour'); this.skip.hidden = m !== 'opening'; this.controls.inert = this.corner.inert = m === 'opening'; this.tour.el.hidden = m !== 'tour';
    if (m === 'plan') { this.panel(null); this.name('3D plan view'); this.help.stay(coarse.matches ? 'Drag to turn, pinch to zoom,\ntap a room to go there.' : 'Drag to turn, scroll to zoom,\nclick a room to go there.'); }   // two short lines stay clear of the building
    else if (m !== 'opening') { this.name(this.chosen?.name || this.pilot.room?.name || ''); this.help.stay(null); }
    if ((!this.was || this.was === 'opening') && m === 'walk') this.help.first();   // also where the opening is left out
    // Whoever walks out of the tour finds a way back, until the tour has reached its end.
    const t = this.pilot.tour; if (this.was === 'tour') this.left = t.frame > 1 && t.frame < t.frames - 1; this.back.hidden = !(this.left && m === 'walk');
    this.was = m; this.touched = performance.now();
  }
  touring() {
    const { pilot } = this, t = pilot.tour; this.panel(null);
    if (pilot.mode === 'tour') pilot.leaveTour(); else if (this.left && t.frame < t.frames - 1) pilot.returnToTour(); else pilot.playTour({ direction: 1, from: 1 });
  }
  times() { for (const [id] of TIMES) this.controls.querySelector('#' + id).setAttribute('aria-pressed', this.office.time === id); }
  sounding() { const on = this.sound.toggle(), b = this.controls.querySelector('#sound'); b.setAttribute('aria-pressed', on); b.dataset.tip = on ? 'Sound is on' : 'Sound is off'; redraw(b, on ? 'sound' : 'mute'); }
  screen() { if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen({ navigationUI: 'hide' }).catch(() => {}); }

  // On a phone a panel is a sheet over the whole screen and the picture waits; elsewhere it lies beside the picture and one can go on walking.
  panel(name) {
    if (this.open === name) return; const { pilot } = this, parts = { plan: this.plan, help: this.help }, old = this.open && parts[this.open].el;
    // The focus goes back to the button it came from with Tab. A panel opened by mouse, finger or its key leaves none behind, so that Space and the walking keys stay free.
    if (old) { const inside = old.contains(document.activeElement); old.close(); if (!name && inside) { document.activeElement.blur(); this.from?.focus(); } }
    this.modal = !!name && small.matches; pilot.enabled = !this.modal; this.open = name; this.el.classList.toggle('panel', !!name); this.el.dataset.open = name || '';
    if (name) { const d = parts[name].el, now = document.activeElement; if (!old) this.from = now.matches('button:focus-visible') ? now : null; if (this.modal) d.showModal(); else { d.show(); if (!this.from) document.activeElement.blur(); } if (name === 'plan') this.plan.shown(); }
    for (const id of ['plan', 'help']) this.controls.querySelector('#' + id).setAttribute('aria-expanded', name === id);
  }

  // Covers the picture in its own average colour: softer than black, and no flash at night.
  veil(on, ms) { this.covered = on; const v = this.veilEl.style; if (on) v.backgroundColor = `rgb(${this.ink.mean.join()})`; v.transitionDuration = (calm.matches ? Math.min(ms, 120) : ms) + 'ms'; v.opacity = on ? 1 : 0; if (!on) this.ink.fresh(); }
  // A little longer than the fade itself: the browser starts it one or two pictures late, and the change must not be seen.
  async jump(change) {
    this.wish = change; if (this.jumping) return; this.jumping = true; const out = calm.matches ? 90 : 250;
    this.veil(true, out); await wait(out + 50); while (this.wish) { const f = this.wish; this.wish = null; f(); await twoFrames(); }
    this.veil(false, 450); this.jumping = false;
  }
  /** To a room or an open area. Some areas are seen from the passage beside them: their name stays until the visitor walks on. */
  go(id) { const { pilot, plan } = this; return this.jump(() => { pilot.goTo(id); const { name } = plan.places.find(p => p.ids.includes(id)), { x, z } = pilot.pose; this.chosen = { name, x, z }; clearTimeout(this.later); this.name(name); plan.mark(); }); }

  async name(text) {
    if (text === this.text) return; this.text = text; clearTimeout(this.saying); this.saying = setTimeout(() => { this.say.textContent = text; }, 700);
    this.room.classList.add('off'); await wait(calm.matches ? 0 : 220); if (this.text !== text) return; this.room.textContent = text;
    await Promise.race([this.ink.fresh(3, ['lower']), wait(300)]); if (this.text !== text) return; this.room.offsetWidth; this.room.classList.remove('off');   // it comes up in the ink that suits its own ground; the timer helps where nothing is drawn
  }

  showTip(b, ms) {
    clearTimeout(this.tipLater); clearTimeout(this.tipEnd); this.tipFor = b; if (!b.dataset.tip || !b.isConnected) return;
    this.tip.replaceChildren(b.dataset.tip, ...(b.dataset.key && !ms ? [h('kbd', {}, b.dataset.key)] : [])); this.tip.hidden = false;
    const r = b.getBoundingClientRect(), w = this.tip.offsetWidth, below = r.top < 60; this.tip.style.transform = `translate(${Math.round(clamp(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8))}px,${Math.round(below ? r.bottom + 6 : r.top - this.tip.offsetHeight - 6)}px)`;
    if (ms) this.tipEnd = setTimeout(() => this.hideTip(), ms);
  }
  hideTip() { clearTimeout(this.tipLater); clearTimeout(this.tipEnd); this.tip.hidden = true; this.tipFor = null; }

  rest(on) { if (on !== this.resting) { this.resting = this.ink.resting = on; if (!on) this.ink.fresh(1); this.el.classList.toggle('rest', on); this.canvas.style.cursor = on && !coarse.matches ? 'none' : ''; } }
  // After every picture, in the same task.
  frame(now, dt) {
    const { pilot } = this, p = pilot.pose, o = this.last || p, moving = Math.hypot(p.x - o.x, p.z - o.z) + Math.abs(p.yaw - o.yaw) * .4 > .2 * dt; this.last = { x: p.x, z: p.z, yaw: p.yaw };
    if (this.chosen && (pilot.mode !== 'walk' || Math.hypot(p.x - this.chosen.x, p.z - this.chosen.z) > 1)) { this.chosen = null; if (pilot.mode !== 'plan') this.name(pilot.room.name); this.plan.mark(); }
    if (moving) { this.still = now; this.going ||= now; } else if (now - this.still > 700) this.going = 0;
    const { y } = this.camera.position, climb = Math.abs(y - (this.height ?? y)), above = pilot.mode === 'opening' || pilot.mode === 'plan' || y > this.office.plan.eye + .01; this.height = y; this.ink.over(!above ? null : climb > .1 * dt ? 'flight' : 'still');
    // The controls rest while somebody walks, while the tour plays, and on the way up to the 3D plan view and down again.
    const quiet = now - this.touched, walk = pilot.mode === 'walk' && this.going && now - this.going > 900 && quiet > 1600, tour = pilot.mode === 'tour' && pilot.tour.playing && quiet > 3200, flight = above && pilot.mode !== 'opening' && !this.overlay.on && quiet > 600;
    this.rest(!!(walk || tour || flight) && !this.open && !this.el.querySelector(':focus-visible'));
    this.overlay.frame(dt); if (this.open === 'plan') this.plan.frame(); if (pilot.mode === 'tour') this.tour.frame(); this.ink.look(now, now - this.still > 300); this.sound.frame(dt);
  }
}
