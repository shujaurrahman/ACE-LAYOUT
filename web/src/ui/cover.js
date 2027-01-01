// First picture: the name, and the plan of the office drawing itself from the lift lobby outwards while the files arrive.
// When all is there, the lines swing into the camera's view and settle exactly on the drawing that lies in the 3D scene.
import { s, h, clamp, calm, wait } from './dom.js';

const FAIL = {
  webgl: ['This browser cannot show the office', '3D graphics are switched off in this browser. Quit it completely (on a Mac with ⌘Q), open it again and reload this page. If that does not help, switch on graphics acceleration in its settings under System, or use another current browser.'],
  load: ['The office could not be loaded', 'Some files did not arrive. Please check the connection and try again.'],
  lost: ['The picture was lost', 'The graphics card stopped, often because the computer slept or ran out of memory.'],
};
const soft = t => t * t * (3 - 2 * t);

export class Cover {
  constructor() {
    const get = id => document.getElementById(id); Object.assign(this, { el: get('cover'), sheet: get('sheet'), bar: get('progress'), step: get('step'), goal: 0, shown: 0, lines: [] });
    const tick = () => { this.shown += (this.goal - this.shown) * .14; this.show(); this.raf = requestAnimationFrame(tick); }; tick();
  }
  progress({ loaded, total, step }, plan) {
    if (plan && !this.lines.length) this.draw(plan);
    this.goal = clamp(total ? loaded / total : 0, 0, 1);
    if (step) this.step.textContent = step[0].toUpperCase() + step.slice(1);
  }
  // Every wall, glass line and piece of furniture is one line; the nearest to the lift lobby come first.
  draw(plan) {
    const [x0, z0, x1, z1] = this.rect = plan.map.rect, [sx, sz] = plan.start; this.sheet.setAttribute('viewBox', `${x0} ${z0} ${x1 - x0} ${z1 - z0}`);
    const far = r => Math.hypot(r.reduce((a, p) => a + p[0], 0) / r.length - sx, r.reduce((a, p) => a + p[1], 0) / r.length - sz);
    const items = plan.solids.map(o => ({ d: far(o.ring), e: s('path', { d: `M${o.ring.map(p => p.join()).join('L')}Z`, class: o.kind, pathLength: 1 }) })).sort((a, b) => a.d - b.d);
    this.sheet.replaceChildren(...items.map(i => i.e)); this.lines = items.map(i => i.e);
  }
  show() {
    this.bar.value = this.shown; const n = this.lines.length, at = this.shown * (n + 24);
    for (let i = this.done || 0; i < n; i++) { const t = clamp((at - i) / 24, 0, 1); if (!t) break; this.lines[i].style.strokeDashoffset = 1 - t; if (t === 1 && i === (this.done || 0)) { this.lines[i].classList.add('done'); this.done = i + 1; } }
  }
  // `project(x, y, z)` gives the place of a point of the office on the screen.
  async leave(project) {
    this.goal = 1; const t0 = performance.now(); while (this.shown < .985 && performance.now() - t0 < 900) await wait(30);
    cancelAnimationFrame(this.raf); this.shown = 1; this.show(); this.el.classList.add('leaving');
    if (calm.matches || !this.rect) { this.el.style.opacity = 0; await wait(150); return this.el.remove(); }
    const r = this.sheet.getBoundingClientRect(), [x0, z0, x1, z1] = this.rect, flat = [[r.left, r.top], [r.right, r.top], [r.left, r.bottom], [r.right, r.bottom]], start = performance.now();
    Object.assign(this.sheet.style, { position: 'fixed', inset: '0 auto auto 0', margin: 0, width: r.width + 'px', height: r.height + 'px', maxWidth: 'none', maxHeight: 'none', transformOrigin: '0 0' });
    await new Promise(end => {
      const step = () => {
        const t = clamp((performance.now() - start) / 1500, 0, 1), k = soft(clamp(t / .6, 0, 1)), at = [[x0, z0], [x1, z0], [x0, z1], [x1, z1]].map(p => project(p[0], 0, p[1]));
        if (at.every(Boolean)) this.sheet.style.transform = place(r.width, r.height, flat.map((p, i) => [p[0] + (at[i][0] - p[0]) * k, p[1] + (at[i][1] - p[1]) * k]));
        this.el.style.setProperty('--paper-left', 1 - soft(clamp((t - .52) / .33, 0, 1))); this.sheet.style.opacity = 1 - soft(clamp((t - .72) / .28, 0, 1));   // first the lines arrive, then the drawing appears beneath them
        t < 1 ? requestAnimationFrame(step) : end();
      }; step();
    });
    this.el.remove();
  }
  fail(why) {
    cancelAnimationFrame(this.raf); const [title, text] = FAIL[why]; document.getElementById('ui')?.remove(); if (!this.el.isConnected) document.body.append(this.el);
    this.el.removeAttribute('style'); this.el.className = 'failed'; this.sheet.removeAttribute('style');
    this.el.querySelector('.title').replaceChildren(h('h1', {}, 'ACE INSURANCE'), h('h2', { role: 'alert' }, title), h('p', {}, text), why === 'webgl' ? '' : h('button', { id: 'retry', type: 'button', class: 'word', 'aria-label': 'Try again', onclick: () => location.reload() }, 'Try again'));
  }
}

// CSS matrix that maps a w x h rectangle onto four points (top left, top right, bottom left, bottom right), in perspective.
function place(w, hgt, [a, b, c, d]) {
  const x1 = b[0] - d[0], x2 = c[0] - d[0], x3 = a[0] - b[0] + d[0] - c[0], y1 = b[1] - d[1], y2 = c[1] - d[1], y3 = a[1] - b[1] + d[1] - c[1], det = x1 * y2 - x2 * y1;
  const g = (x3 * y2 - x2 * y3) / det, k = (x1 * y3 - x3 * y1) / det;
  return `matrix3d(${[(b[0] - a[0] + g * b[0]) / w, (b[1] - a[1] + g * b[1]) / w, 0, g / w, (c[0] - a[0] + k * c[0]) / hgt, (c[1] - a[1] + k * c[1]) / hgt, 0, k / hgt, 0, 0, 1, 0, a[0], a[1], 0, 1].join()})`;
}
