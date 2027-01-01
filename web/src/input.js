// Hands on the picture: keys, mouse, fingers. It knows nothing about the office, it only reports what was meant:
//   look(dx, dy, touch)              dragged by so many px
//   click(x, y)                      px on the canvas
//   wheel(dy, x, y)                  px, below 0 = away from the hand
//   pinch(k, x, y, dx, dy)           two fingers k times as far apart as before, their middle moved by dx, dy (only in the plan view)
//   pan(dx, dy, x, y)                right button (only in the plan view)
//   stick({ active, x, y, dx, dy })  left thumb, see `stick` in web/ENGINE.md
//   key(code)                        first press of a key, true = used
// To ask at any time: move { ahead, right } −1…1, turn (1 left, −1 right), fast.

const STICK = 48, DEAD = .14;                                 // the thumb's way in px (the interface draws it this large), and its dead middle
const START = { look: 3, stick: 7, pan: 0 }, CLICK = 7, HOLD = 700;      // px until a drag begins; more than CLICK px, or a finger longer than HOLD ms, is no click
const AXES = { KeyW: ['ahead', 1], ArrowUp: ['ahead', 1], KeyS: ['ahead', -1], ArrowDown: ['ahead', -1], KeyD: ['right', 1], KeyA: ['right', -1], ArrowLeft: ['turn', 1], ArrowRight: ['turn', -1], ShiftLeft: ['fast', 1], ShiftRight: ['fast', 1] };
const KEYS = new Set([...Object.keys(AXES), 'KeyQ', 'KeyR', 'Space', 'Enter', 'NumpadEnter', 'Escape']);
const TYPING = 'input:not([type=range], [type=checkbox], [type=radio], [type=button]), textarea, select, [contenteditable]:not([contenteditable=false]), dialog, [role=dialog], [role=alertdialog], [role=menu], [role=listbox]';
const SLIDING = 'input[type=range], input[type=radio], [role=slider], [role=radiogroup], [role=tablist]';      // these need the arrows themselves
const MODAL = CSS.supports('selector(dialog:modal)') ? 'dialog:modal' : 'dialog[open][aria-modal=true]';
const STILL = { ahead: 0, right: 0 }, clamp = (v, a, b) => v < a ? a : v > b ? b : v;

export class Input {
  #held = new Set(); #down = new Map(); #stick = null; #enabled = true; #plan = false; #on; #canvas;

  constructor(canvas, on) {
    this.#canvas = canvas; this.#on = on; Object.assign(canvas.style, { touchAction: 'none', userSelect: 'none', webkitUserSelect: 'none', webkitTouchCallout: 'none' });
    addEventListener('keydown', e => this.#press(e));
    addEventListener('keyup', e => { this.#held.delete(e.code); if (e.key === 'Meta') this.release(); });
    addEventListener('blur', () => this.release()); document.addEventListener('visibilitychange', () => { if (document.hidden) this.release(); });
    addEventListener('focusin', e => { if (e.target.closest?.(TYPING)) this.#held.clear(); });

    canvas.addEventListener('pointerdown', e => this.#start(e)); canvas.addEventListener('pointermove', e => this.#drag(e)); canvas.addEventListener('pointerup', e => this.#end(e, true));
    for (const n of ['pointercancel', 'lostpointercapture']) canvas.addEventListener(n, e => this.#end(e, false));
    canvas.addEventListener('contextmenu', e => e.preventDefault());
    canvas.addEventListener('wheel', e => {
      e.preventDefault(); if (!this.#enabled) return;
      const [x, y] = this.#at(e), d = (e.deltaY || (e.shiftKey ? e.deltaX : 0)) * (e.deltaMode === 1 ? 33 : e.deltaMode === 2 ? 600 : 1);      // macOS turns the wheel sideways while Shift is held
      if (!e.ctrlKey) on.wheel(d, x, y); else if (this.#plan) on.pinch(Math.exp(-clamp(d, -25, 25) * .01), x, y, 0, 0);                       // ctrl + wheel is how a pinch on a trackpad arrives
    }, { passive: false });
    let was = 1;                                               // Safari reports it as a gesture instead
    for (const n of ['gesturestart', 'gesturechange', 'gestureend']) canvas.addEventListener(n, e => { e.preventDefault(); if (n === 'gesturechange' && this.#enabled && this.#plan && !this.#down.size) on.pinch(e.scale / was, ...this.#at(e), 0, 0); was = e.scale; }, { passive: false });
  }

  get move() { const a = this.#sum('ahead'), r = this.#sum('right'), n = Math.hypot(a, r); return n ? { ahead: a / n, right: r / n } : this.#stick || STILL; }
  get turn() { return this.#sum('turn'); }
  get fast() { return this.#sum('fast') > 0; }
  #sum(axis) { let n = 0; for (const c of this.#held) if (AXES[c][0] === axis) n += AXES[c][1]; return clamp(n, -1, 1); }

  set enabled(on) { this.#enabled = on; if (!on) this.release(); }
  /** In the plan view two fingers zoom and move, there is no stick. A drag does not go on from one view into the other. */
  set plan(on) { if (on !== this.#plan) { this.#plan = on; this.release(); } }
  /** Lets go of everything. */
  release() { this.#held.clear(); this.#down.clear(); this.#rest(); }
  #rest() { if (this.#stick) { this.#stick = null; this.#on.stick({ active: false, x: 0, y: 0, dx: 0, dy: 0 }); } }

  #press(e) {
    if (e.key === 'Meta') return this.release();               // macOS never reports the end of a key that is let go while Cmd is down
    const { code } = e, arrow = code.startsWith('Arrow'), at = e.target.closest ? e.target : document.body;
    if (!this.#enabled || !KEYS.has(code) || e.ctrlKey || e.metaKey || e.altKey || e.defaultPrevented || at.closest(TYPING) || arrow && at.closest(SLIDING) || document.querySelector(MODAL)) return;
    const used = !e.repeat && this.#on.key(code); if (AXES[code]) this.#held.add(code);
    if (used || AXES[code]?.[0] !== 'fast' && (AXES[code] || /^Key/.test(code))) e.preventDefault();
  }

  #at(e) { const r = this.#canvas.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; }
  #start(e) {
    if (!this.#enabled) return; const touch = e.pointerType === 'touch', [x, y] = this.#at(e), others = [...this.#down.values()], looking = others.filter(d => d.kind === 'look').length; let kind = 'look';
    if (touch) { if (this.#plan) kind = looking < 2 ? 'look' : 'idle'; else if (x < this.#canvas.clientWidth / 2 && !others.some(d => d.kind === 'stick')) kind = 'stick'; else if (looking) kind = 'idle'; }
    else if (e.button === 2 || e.button === 0 && e.ctrlKey) { if (!this.#plan) return; kind = 'pan'; } else if (e.button) return;
    for (const d of others) d.far = Infinity;                  // a second finger: none of them is a click any more
    this.#down.set(e.pointerId, { kind, touch, x, y, x0: x, y0: y, far: others.length ? Infinity : 0, t: e.timeStamp });
    document.activeElement?.blur();                            // whoever takes hold of the picture has left the button or slider
    try { this.#canvas.setPointerCapture(e.pointerId); } catch { /* a pointer made by a test */ }
  }
  #drag(e) {
    const d = this.#down.get(e.pointerId); if (!d) return; if (!d.touch && !e.buttons) return this.#end(e, false);      // the button was let go where nobody saw it
    const [x, y] = this.#at(e), dx = x - d.x, dy = y - d.y; d.far = Math.max(d.far, Math.hypot(x - d.x0, y - d.y0));
    if (d.kind !== 'idle' && d.far <= (d.touch ? CLICK - 1 : START[d.kind])) return;                                    // nothing is lost, the first px come with the next event
    d.x = x; d.y = y;
    if (d.kind === 'stick') {
      let u = (x - d.x0) / STICK, v = (y - d.y0) / STICK; const n = Math.hypot(u, v), m = Math.min(n, 1), k = Math.max(0, m - DEAD) / (1 - DEAD) / (m || 1); if (n > 1) { u /= n; v /= n; }
      this.#stick = { ahead: -v * k, right: u * k }; this.#on.stick({ active: true, x: d.x0, y: d.y0, dx: u, dy: v });
    } else if (d.kind === 'pan') this.#on.pan(dx, dy, x, y);
    else if (d.kind === 'look') {
      const o = this.#plan && d.touch && [...this.#down.values()].find(f => f !== d && f.kind === 'look');
      if (o) this.#on.pinch(Math.hypot(x - o.x, y - o.y) / Math.max(1, Math.hypot(x - dx - o.x, y - dy - o.y)), (x + o.x) / 2, (y + o.y) / 2, dx / 2, dy / 2); else this.#on.look(dx, dy, d.touch);
    }
  }
  #end(e, click) {
    const d = this.#down.get(e.pointerId); if (!d) return; this.#down.delete(e.pointerId); if (d.kind === 'stick') this.#rest();
    if (click && d.far <= CLICK && d.kind !== 'pan' && !(d.touch && e.timeStamp - d.t > HOLD)) this.#on.click(...this.#at(e));
  }
}
