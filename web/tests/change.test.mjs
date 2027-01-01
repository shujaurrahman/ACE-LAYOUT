// Does the picture stay calm while the time of day changes?   node web/tests/change.test.mjs [--n=6] [--only=643,7079] [--line] [--size=1280x720] [--quality=desktop] [--eval=JS] [--url=]
// Standing at n places along the tour, day -> sunset -> night -> day, 90 pictures each. Fields of 8 x 8 pixels: a soft change runs evenly, a flicker is a step against its neighbours:
//   jolt = difference of a field from the mean of the picture before and the picture after it, of 255;  share = fields with more than 2 of 255, % of all fields and pictures
import { chromium } from 'playwright-core';
import { readFileSync } from 'node:fs';
const o = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => a.slice(2).split(/=(.*)/s))), [w, h] = (o.size || '1280x720').split('x').map(Number);
const tour = JSON.parse(readFileSync('build/tour_camera.json', 'utf8')), n = +(o.n || 6), browser = await chromium.launch({ headless: false, args: ['--hide-scrollbars', '--disable-infobars'] }), page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 });
page.on('pageerror', e => console.log('page error: ' + e.message.slice(0, 300)));
await page.goto(`${o.url || 'http://localhost:8090/'}?opening=off&quality=${o.quality || 'desktop'}`); await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 90000 });
await page.evaluate(() => {
  const f = app.office; app.pilot.update = () => {}; app.ui.frame = () => {}; f.pace = null; f.fovAcross(84); window.loop = f.render.bind(f); f.render = () => {};
  const g = f.renderer.getContext(), N = 8, grab = () => { const W = g.drawingBufferWidth, H = g.drawingBufferHeight, b = new Uint8Array(W * H * 4), X = W / N | 0, Y = H / N | 0, r = new Float32Array(X * Y); g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, b);
    for (let y = 0; y < Y * N; y++) for (let x = 0; x < X * N; x++) { const q = (y * W + x) * 4; r[(y / N | 0) * X + (x / N | 0)] += (b[q] * .21 + b[q + 1] * .72 + b[q + 2] * .07) / (N * N); } return Object.assign(r, { X }); };
  window.change = p => { const c = f.camera; f.cut = true; f.setTime('day', 0); c.position.set(p[0], 1.6, -p[1]); c.rotation.set(p[3], p[2] - Math.PI / 2, 0); for (let i = 0; i < 90; i++) loop(1 / 60); const all = [];
    for (const t of ['sunset', 'night', 'day']) { f.setTime(t); const s = [grab()]; for (let i = 0; i < 90; i++) { loop(1 / 60); s.push(grab()); } let big = 0, where = null, at = 0, many = 0; const per = [];
      for (let i = 1; i < 90; i++) { let m = 0; for (let k = 0; k < s[0].length; k++) { const d = Math.abs(s[i][k] - (s[i - 1][k] + s[i + 1][k]) / 2); if (d > 2) { many++; m++; } if (d > big) { big = d; where = [i, k % s[0].X * 8, k / s[0].X * 8 | 0]; at = k; } } if (m) per.push(`${i}:${m}`); }
      all.push({ t, big: +big.toFixed(2), where, share: +(many / s[0].length / 89 * 100).toFixed(4), per: per.slice(0, 8).join(' '), line: where ? s.slice(Math.max(0, where[0] - 5), where[0] + 6).map(v => v[at].toFixed(1)).join(' ') : '' }); } return all; };
});
if (o.eval) await page.evaluate(o.eval);
for (const frame of o.only?.split(',').map(Number) || Array.from({ length: n }, (_, i) => Math.floor((i + .5) * tour.poses.length / n))) { for (const r of await page.evaluate(p => window.change(p), tour.poses[frame])) console.log(frame, r.t, 'jolt', r.big, 'at', r.where?.join(','), 'share', r.share, r.per, 'line' in o ? '| ' + r.line : ''); }
await browser.close();
