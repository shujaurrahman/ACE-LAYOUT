// Put into the viewer's page by record.mjs, never part of the product. The page's own loop stops; from here on only
// film.run moves anything, so every picture depends on its number and never on the clock.
// A film is a list of parts: { kind: 'card' | 'opening' | 'tour' | 'shot', seconds, fade (soft cut into the next part), … }, see shots.json.
(() => {
  const { office, pilot } = window.app, FPS = 30, dt = 1 / FPS, INK = '#17130F', LIGHT = '#FBF9F4', PAPER = '#F5F2EB', DARK = '#1F1B18';
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x)), ease = t => t * t * t * (t * (6 * t - 15) + 10), mix = (a, b, t) => a + (b - a) * t;
  const canvas = office.renderer.domElement, film = { FPS, log: [] }; let W, H, K, page, ctx, tall, unit;
  window.requestAnimationFrame = () => 0;

  film.setup = async ({ w, h, samples = 4 }) => {
    W = w; H = h; K = samples; tall = h > w; unit = Math.min(w, h) / 1080; office.pace = null; office.renderer.setPixelRatio(1);
    for (const e of document.body.children) if (e !== canvas && !e.contains(canvas)) e.style.display = 'none';
    canvas.style.cssText = `position:fixed;left:0;top:0;width:${w}px;height:${h}px`; office.resize();
    page = new OffscreenCanvas(w, h); ctx = page.getContext('2d', { alpha: false, willReadFrequently: true }); await document.fonts.load('500 40px Jost'); await document.fonts.ready;
    return { canvas: [canvas.width, canvas.height], font: document.fonts.check('500 40px Jost'), rooms: office.plan.rooms.length };
  };

  // ---------- lettering
  const words = (text, x, y, size, { align = 'left', colour = LIGHT, alpha = 1, space = 0, weight = 500, face = 'Jost' } = {}) => {
    ctx.save(); ctx.globalAlpha = alpha; ctx.font = `${weight} ${size * unit}px ${face}`; ctx.letterSpacing = `${space * size * unit}px`; ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = colour; ctx.fillText(text, x, y); ctx.restore();
  };
  const caption = (text, alpha) => { // room name at the lower edge, on a soft shade so that it can be read on white walls
    if (!text || alpha <= 0) return; const y = H - (tall ? 190 : 64) * unit, x = tall ? W / 2 : 72 * unit, g = ctx.createLinearGradient(0, H - 300 * unit, 0, H);
    g.addColorStop(0, 'rgba(23,19,15,0)'); g.addColorStop(1, `rgba(23,19,15,${.5 * alpha})`); ctx.fillStyle = g; ctx.fillRect(0, H - 300 * unit, W, 300 * unit); words(text, x, y, tall ? 46 : 38, { align: tall ? 'center' : 'left', alpha });
  };
  const wrap = (text, size, wide) => { ctx.font = `500 ${size * unit}px Jost`; const lines = ['']; for (const w of text.split(' ')) { const t = (lines.at(-1) + ' ' + w).trim(); if (ctx.measureText(t).width > wide && lines.at(-1)) lines.push(w); else lines[lines.length - 1] = t; } return lines; };
  const card = (p, i, n) => { // p.lines: { text, size, space }; the sheet stands still, the words come and go softly
    const t = i / FPS, T = n / FPS, paper = p.paper, a = ease(clamp((t - .35) / .9)) * (p.stay ? 1 : ease(clamp((T - .2 - t) / .7))); ctx.fillStyle = paper ? PAPER : INK; ctx.fillRect(0, 0, W, H);
    const rows = p.lines.flatMap(l => wrap(l.text, l.size, W * (tall ? .84 : .78)).map((text, k) => ({ ...l, text, gap: k ? l.size * 1.34 : l.gap ?? l.size * 1.9 }))), high = rows.reduce((s, r, k) => s + (k ? r.gap : 0), 0) * unit; let y = H / 2 - high / 2 + rows[0].size * unit * .35;
    rows.forEach((r, k) => { if (k) y += r.gap * unit; words(r.text, W / 2 + (r.space || 0) * r.size * unit / 2, y, r.size, { align: 'center', colour: paper ? DARK : LIGHT, alpha: a * (r.alpha ?? 1), space: r.space || 0 }); });
  };

  // ---------- camera of a shot: plan millimetres, x east, y south, z up. Level look keeps every vertical straight.
  // A path of two points is a line, of more points a smooth curve through all of them (Catmull-Rom; set them at even distances).
  const on = (path, t) => {
    if (!Array.isArray(path[0])) return path; const n = path.length - 1, f = t * n, i = Math.min(Math.floor(f), n - 1), k = f - i, at = j => j < 0 ? path[0].map((v, a) => 2 * v - path[1][a]) : j > n ? path[n].map((v, a) => 2 * v - path[n - 1][a]) : path[j], [p, q, r, s] = [at(i - 1), at(i), at(i + 1), at(i + 2)];
    return q.map((v, a) => v + .5 * k * (r[a] - p[a] + k * (2 * p[a] - 5 * v + 4 * r[a] - s[a] + k * (3 * (v - r[a]) + s[a] - p[a]))));
  };
  const num = (v, t) => Array.isArray(v) ? mix(v[0], v[1], t) : v;
  let across = 0;
  const aim = (s, t) => {
    const c = office.camera, e = on(s.eye, t), l = on(s.look, t), f = num(s.hfov ?? 68, t); let shift = num(s.shift ?? 0, t); const fall = (e[2] - l[2]) / Math.max(1, Math.hypot(e[0] - l[0], e[1] - l[1])); if (Math.abs(fall) < .4) { shift += fall / (2 * Math.tan(f * Math.PI / 360)); l[2] = e[2]; }   // level camera, shifted lens: walls stay upright
    if (f !== across) { across = f; office.fovAcross(f); } else c.updateProjectionMatrix();
    c.up.set(0, 1, 0); if (Math.hypot(e[0] - l[0], e[1] - l[1]) < 1) c.up.set(0, 0, -1); c.position.set(e[0] / 1000, e[2] / 1000, e[1] / 1000); c.lookAt(l[0] / 1000, l[2] / 1000, l[1] / 1000); c.updateMatrixWorld();
    if (shift) { c.projectionMatrix.elements[9] -= 2 * shift * c.aspect; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); }
  };
  const view = s => tall && s.tall ? { ...s, ...s.tall } : s;

  // ---------- parts
  const begin = async p => {
    const s = p.now = view(p); p.n = Math.round((s.seconds ?? 5) * FPS);
    if (p.kind === 'card') return;
    office.planView = !!s.plan; const time = [].concat(s.time ?? 'day'); office.setTime(time[0], .001); office.render(.01);
    if (p.kind === 'opening') { pilot.startOpening(); return; }
    if (pilot.mode === 'opening') { pilot.skipOpening?.(); for (let i = 0; i < 90 && pilot.mode === 'opening'; i++) pilot.update(.04); for (let i = 0; i < 30; i++) pilot.update(.04); }          // a part is looked at on its own: the rooms stand already
    if (p.kind === 'tour') { across = 0; pilot.playTour({ direction: 1, speed: 1, from: s.from ?? 1 }); pilot.update(dt); office.cut = true; for (let i = 0; i < 30; i++) office.render(.02); return; }
    const all = { ...Object.fromEntries(office.movers.filter(m => m.kind !== 'lift' && m.rest === 1).map(m => [m.id, 1])) }; for (const m of office.movers) office.move(m.id, all[m.id] ?? 0);   // doors as they stand at rest …
    for (const id of s.open ?? []) office.move(id, 1); aim(s, 0); office.setVisitor?.(office.camera.position.x, office.camera.position.z); for (let i = 0; i < 90; i++) office.render(.04); office.cut = true; for (let i = 0; i < 30; i++) office.render(.02);      // … mirrors and reflections ready
  };
  const step = (p, i) => { // false = the part is over
    const s = p.now, t = i / Math.max(1, p.n - 1);
    if (p.kind === 'card') { card(p, i, p.n); return i < p.n - 1; }
    if (p.kind === 'shot') {
      for (const a of s.act ?? []) if (i === Math.round(a.at * FPS)) { if (a.time) office.setTime(a.time, a.seconds ?? 2); if (a.move) for (const id of [].concat(a.move)) office.move(id, a.to ?? 1); }
      aim(s, s.steady ? t : ease(t) * .35 + t * .65);
    } else pilot.update(dt);
    office.render(dt); office.exact(K); if (canvas.getContext('webgl2').isContextLost()) throw new Error('the graphics card dropped the page; close other 3D work and record again'); ctx.drawImage(canvas, 0, 0, W, H);
    const sec = i / FPS, len = p.n / FPS; if (p.kind === 'shot') caption(s.name, ease(clamp((sec - .5) / .6)) * ease(clamp((len - .6 - sec) / .6)));
    if (p.kind === 'tour') { const T = pilot.tour, name = T.stops[T.stop].name; if (p.was !== name) { p.was = name; p.since = i; } const a = (i - p.since) / FPS; caption(name.replace(/ again$/, ''), ease(clamp((a - .3) / .6)) * ease(clamp((3.6 - a) / .7))); if (!T.playing) return false; return i < 20000; }
    if (p.kind === 'opening') return pilot.mode === 'opening' && i < 900;
    return i < p.n - 1;
  };

  const post = (url, body) => fetch(url, { method: 'POST', body }).then(a => { if (!a.ok) throw new Error('server ' + a.status); });
  /** Plays the parts one after the other and sends every picture (RGBA, top row first) to url. */
  film.run = async (parts, url, only = Infinity) => {
    const wait = []; let sent = 0, tail = []; const send = async c => { const d = c.getImageData(0, 0, W, H).data; while (wait.length > 1) await wait.shift(); wait.push(post(url, new Blob([d]))); sent++; };
    for (const p of parts) {
      await begin(p); const fade = Math.round((p.fade ?? 0) * FPS), ring = [], over = tail, m = over.length; tail = []; const first = sent, t0 = performance.now();
      for (let i = 0, more = true; more && sent < only; i++) {
        more = step(p, i); if (i < m) { ctx.globalAlpha = 1 - ease((i + 1) / (m + 1)); ctx.drawImage(over[i].canvas, 0, 0); ctx.globalAlpha = 1; }
        if (!fade) await send(ctx); else { const c = ring.length > fade ? ring.shift() : new OffscreenCanvas(W, H).getContext('2d', { alpha: false, willReadFrequently: true }); c.drawImage(page, 0, 0); ring.push(c); if (ring.length > fade) await send(ring[0]); }
      }
      tail = fade ? ring.slice(-fade) : []; film.log.push({ kind: p.kind, name: p.now.name ?? '', pictures: sent - first, seconds: +((performance.now() - t0) / 1000).toFixed(1) }); if (sent >= only) break;
    }
    for (const c of tail) if (sent < only) await send(c); await Promise.all(wait); return { sent, log: film.log };
  };
  /** One picture of a part, for a look beforehand: t from 0 to 1. */
  film.peek = async (p, t = .5) => { await begin(p); const n = Math.round(t * (p.n - 1)); for (let i = Math.max(0, n - (p.now.act ? n : 20)); i <= n; i++) step(p, i); return (await page.convertToBlob({ type: 'image/jpeg', quality: .92 })).arrayBuffer().then(b => { let s = ''; const u = new Uint8Array(b); for (let i = 0; i < u.length; i += 32768) s += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(s); }); };
  window.film = film;
})();
