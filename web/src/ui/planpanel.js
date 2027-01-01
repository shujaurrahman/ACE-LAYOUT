// The plan (M): the real drawing with the visitor's place and view on it, and the list of rooms beside it.
import { h, s, button, small } from './dom.js';

const path = ring => `M${ring.map(p => p.join()).join('L')}Z`, box = ([a, b, c, d]) => path([[a, b], [c, b], [c, d], [a, d]]);
const inside = (r, x, z) => { let c = false; for (let i = 0, j = r.length - 1; i < r.length; j = i++) if (r[i][1] > z !== r[j][1] > z && x < (r[j][0] - r[i][0]) * (z - r[i][1]) / (r[j][1] - r[i][1]) + r[i][0]) c = !c; return c; };

export class PlanPanel {
  constructor(ui) {
    const P = ui.office.plan, [x0, z0, x1, z1] = this.rect = P.map.rect; this.ui = ui; this.P = P;
    // Places with the same name are one entry: the collab rug and the floor around it.
    this.places = [...P.rooms.map(r => ({ id: r.id, name: r.name, kind: r.unnamed ? 'ours' : 'room', shape: path(r.ring), label: r.label })), ...P.areas.map(a => ({ id: a.id, name: a.name, kind: 'open', shape: box(a.rect), label: a.label }))]
      .reduce((all, p) => { const same = all.find(q => q.name === p.name); if (same) { same.ids.push(p.id); same.shape += p.shape; } else all.push({ ...p, ids: [p.id] }); return all; }, []);
    const file = `url("${ui.office.data ?? 'data/'}${devicePixelRatio > 1.2 || small.matches ? P.map.file : P.map.small}")`;
    this.map = h('div', { id: 'map', role: 'img', 'aria-label': 'Drawing of the floor. The list beside it holds the same rooms as buttons.', style: `aspect-ratio:${x1 - x0}/${z1 - z0}` },
      h('div', { class: 'drawing', style: `background-image:${file},${file},${file}` }),
      s('svg', { viewBox: `${x0} ${z0} ${x1 - x0} ${z1 - z0}`, 'aria-hidden': 'true' },
        this.here = s('path', { class: 'here' }), this.over = s('path', { class: 'over' }),
        s('path', { class: 'walls', d: P.solids.filter(o => /^(wall|column)$/.test(o.kind)).map(o => path(o.ring)).join('') }),
        this.you = s('g', { class: 'you' }, this.cone = s('path', { class: 'cone' }), s('circle', { r: .34 }))),
      this.tag = h('span', { class: 'tag', hidden: true }));
    const list = (title, kind, cls = '') => { const items = this.places.filter(p => p.kind === kind); if (kind === 'open') items.sort((a, b) => a.name.localeCompare(b.name)); return h('section', { class: cls }, h('h3', {}, title), h('ul', {}, items.map(p => h('li', {}, p.button = h('button', { id: `go-${p.id}`, type: 'button', 'aria-label': `Go to ${p.name}`, onclick: () => this.go(p.id), onpointerenter: e => e.pointerType === 'mouse' && this.point(p), onpointerleave: () => this.point(null), onfocus: e => e.target.matches(':focus-visible') && this.point(p), onblur: () => this.point(null) }, p.name))))); };
    this.el = h('dialog', { id: 'plan-panel', class: 'sheet plan', 'aria-labelledby': 'plan-title' },
      h('header', {}, h('h2', { id: 'plan-title' }, 'Plan'), button('plan-close', 'Close the plan', 'Esc', 'close', () => ui.panel(null))),
      h('div', { class: 'body' }, this.map, h('div', { class: 'rooms' }, h('div', {}, list('Rooms', 'room'), list('Not named on the drawing', 'ours', 'quiet')), h('div', {}, list('Open office', 'open')))));
    this.map.addEventListener('pointermove', e => this.point(this.at(e), true)); this.map.addEventListener('pointerdown', e => this.point(this.at(e), true));
    this.map.addEventListener('pointerleave', () => this.point(null)); this.map.addEventListener('click', e => { const p = this.at(e); if (p) this.go(p.hit); });
    ui.pilot.on('room', () => this.mark()); this.mark();
  }
  // The rule of the contract: the room whose ring holds the point, else the first area, smallest first.
  at(e) {
    const r = this.map.getBoundingClientRect(), [x0, z0, x1, z1] = this.rect, x = x0 + (e.clientX - r.left) / r.width * (x1 - x0), z = z0 + (e.clientY - r.top) / r.height * (z1 - z0);
    const hit = this.P.rooms.find(o => inside(o.ring, x, z))?.id ?? this.P.areas.find(a => x >= a.rect[0] && x <= a.rect[2] && z >= a.rect[1] && z <= a.rect[3])?.id, p = this.places.find(q => q.ids.includes(hit));
    return p && Object.assign(p, { hit });
  }
  point(p, onMap) {
    if (p !== this.pointed) { this.pointed?.button.classList.remove('over'); p?.button.classList.toggle('over', !!onMap); this.over.setAttribute('d', p?.shape || ''); this.map.classList.toggle('hit', !!p); }
    this.pointed = p; this.tag.hidden = !p; if (!p) return;
    const [x0, z0, x1, z1] = this.rect; this.tag.textContent = p.name; const half = this.tag.offsetWidth / 2, w = this.map.clientWidth;
    this.tag.style.left = Math.min(w - half, Math.max(half, (p.label[0] - x0) / (x1 - x0) * w)) + 'px'; this.tag.style.top = (p.label[1] - z0) / (z1 - z0) * 100 + '%';
  }
  mark() {
    const { pilot, chosen } = this.ui, p = this.places.find(q => chosen ? q.name === chosen.name : q.ids.includes(pilot.room?.id)); if (p === this.now) return;
    this.now?.button.removeAttribute('aria-current'); p?.button.setAttribute('aria-current', 'location'); this.here.setAttribute('d', p?.shape || ''); this.now = p;
  }
  go(id) { this.ui.panel(null); this.ui.go(id); }
  shown() { this.point(null); this.frame(); this.now?.button.scrollIntoView({ block: 'nearest' }); }
  frame() {
    const { x, z, yaw } = this.ui.pilot.pose, cam = this.ui.office.camera, half = Math.atan(Math.tan(cam.fov * Math.PI / 360) * cam.aspect);
    if (Math.abs(half - (this.half || 0)) > .01) { this.half = half; const a = 3.4 * Math.cos(half), b = 3.4 * Math.sin(half); this.cone.setAttribute('d', `M0 0L${a} ${-b}A3.4 3.4 0 0 1 ${a} ${b}Z`); }
    this.you.setAttribute('transform', `translate(${x.toFixed(3)} ${z.toFixed(3)}) rotate(${(-yaw * 180 / Math.PI).toFixed(1)})`);
  }
}
