// Flashes and jumps while the camera moves by itself: opening, view from above and back, jump to a room, turning round, tour, next stop, back to the start.   node web/tests/moves.test.mjs [OUT.json] [--only=opening,above,back,room,turn,tour,stop,home] [--time=day] [--shots=FOLDER] [--every=30 | --range=380-392] [--eval=JS] [--url=]
// Runs the real pilot with an even clock of 60 pictures a second and looks at every picture in fields of 8 x 8 pixels:
//   flash = share of the fields that differ by more than 10 of 255 from both the picture before and the one after it, in the same direction (light that comes and goes at once)
//   jump  = change of the whole picture against the change in the pictures around it (1 = even movement)
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
const o = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => a.slice(2).split(/=(.*)/s))), out = process.argv.slice(2).find(a => !a.startsWith('--'));
const browser = await chromium.launch({ headless: false, args: ['--hide-scrollbars', '--disable-infobars'] }), page = await browser.newPage({ viewport: { width: 1280, height: 720 }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.log('page error: ' + e.message.slice(0, 300))); page.on('console', m => { if (m.type() === 'error') console.log(m.text().slice(0, 300)); });
await page.goto(`${o.url || 'http://localhost:8090/'}?opening=off&quality=${o.quality || 'desktop'}`); await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 90000 });
await page.addStyleTag({ content: 'body *:not(#view) { visibility: hidden !important }' });
await page.evaluate(([time, code]) => {
  const f = app.office, p = app.pilot, go = p.update.bind(p), draw = f.render.bind(f); app.ui.frame = () => {}; p.update = () => {}; f.render = () => {}; f.pace = null; f.setTime(time, 0); if (code) eval(code);
  const g = f.renderer.getContext(), W = g.drawingBufferWidth, H = g.drawingBufferHeight, b = new Uint8Array(W * H * 4), w = W >> 3, h = H >> 3, c = document.createElement('canvas'); c.width = 480; c.height = 270;
  const take = () => { g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, b); const a = new Float32Array(w * h); for (let y = 0; y < h * 8; y++) for (let x = 0; x < w * 8; x++) { const i = (y * W + x) * 4; a[(y >> 3) * w + (x >> 3)] += (b[i] * .3 + b[i + 1] * .6 + b[i + 2] * .1) / 64; } return a; };
  window.run = (n, every) => { const list = [], shots = []; let a = null, m = null;
    for (let k = 0; k < n; k++) { go(1 / 60); draw(1 / 60); const z = take(); if (Array.isArray(every) ? k >= every[0] && k <= every[1] : every && k % every === 0) { c.getContext('2d').drawImage(f.canvas, 0, 0, 480, 270); shots.push(c.toDataURL('image/jpeg', .85).split(',')[1]); }
      let d = 0, s = 0, e = 0, at = 0, big = 0; if (m) for (let i = 0; i < z.length; i++) d += Math.abs(z[i] - m[i]); if (a) for (let i = 0; i < z.length; i++) { const p = m[i] - a[i], q = m[i] - z[i]; if (p * q > 0) { const t = Math.min(Math.abs(p), Math.abs(q)); if (t > 10) e++; if (t > big) { big = t; at = i; } } } for (const v of z) s += v;
      const E = f.camera.matrixWorld.elements; list.push({ at: [E[12], E[13], E[14], -E[8], -E[9], -E[10]].map(v => +v.toFixed(5)), light: s / z.length, change: d / z.length, mode: p.mode, ev: f.ev, still: f.still.n, calls: f.stats.calls }); if (k) Object.assign(list[k - 1], { flash: e / z.length * 100, big, x: at % w * 8 + 4, y: H - 4 - (at / w | 0) * 8 }); a = m; m = z; } return { list, shots }; };
}, [o.time || 'day', o.eval]);
const SCENES = {
  opening: ['app.pilot.startOpening()', 660], above: ['app.pilot.setPlanView(true)', 200], back: ['app.pilot.setPlanView(false)', 200], room: ['app.pilot.goTo(app.office.plan.rooms.find(r => /CONF/.test(r.id)).id)', 200],
  turn: ['app.pilot.turnRound()', 120], tour: ['app.pilot.playTour()', 240], stop: ['app.pilot.nextStop()', 240], home: ['app.pilot.home()', 200],
};
const all = {}; if (o.shots) mkdirSync(o.shots, { recursive: true });
for (const name of o.only?.split(',') || Object.keys(SCENES)) { const [code, n] = SCENES[name]; await page.evaluate(code); const { list, shots } = await page.evaluate(([n, e]) => run(n, e), [n, !o.shots ? 0 : o.range ? o.range.split('-').map(Number) : +(o.every || 30)]); all[name] = list; shots.forEach((s, i) => writeFileSync(`${o.shots}/${name}_${String(o.range ? i + parseInt(o.range) : i * (o.every || 30)).padStart(3, '0')}.jpg`, Buffer.from(s, 'base64')));
  const even = k => { const t = []; for (let i = Math.max(1, k - 4); i <= Math.min(n - 1, k + 4); i++) if (Math.abs(i - k) > 1) t.push(list[i].change); return t.sort((a, b) => a - b)[t.length >> 1]; };
  list.forEach((v, k) => { v.jump = k ? v.change / Math.max(even(k), .15) : 0; }); const flash = list.map((v, k) => ({ k, ...v })).filter(v => v.flash > .3).sort((a, b) => b.flash - a.flash), jump = list.map((v, k) => ({ k, ...v })).filter(v => v.jump > 2.2).sort((a, b) => b.jump - a.jump);
  console.log(`${name.padEnd(8)} ${n} pictures, mode ${list[0].mode} -> ${list.at(-1).mode}; flash mean ${(list.reduce((s, v) => s + (v.flash || 0), 0) / n).toFixed(3)} %, over .3 %: ${flash.length}  ${flash.slice(0, 5).map(v => `${v.k}: ${v.flash.toFixed(2)} (${v.big.toFixed(0)} at ${v.x},${v.y})`).join('  ')}`); console.log(`${''.padEnd(8)} jumps over 2.2: ${jump.length}  ${jump.slice(0, 7).map(v => `${v.k}: x${v.jump.toFixed(1)} (${v.change.toFixed(2)})`).join('  ')}`); }
if (out) writeFileSync(out, JSON.stringify(all)); await browser.close();
