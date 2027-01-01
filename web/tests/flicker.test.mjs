// How much does the picture flicker while one walks?   node web/tests/flicker.test.mjs [OUT.json] [--n=90] [--ratio=1] [--size=1280x720] [--time=day] [--only=12,40] [--shots=FOLDER] [--move=1] [--eval=JS] [--url=]
// At n places along the tour the camera makes six tiny steps (a fraction of a pixel each), and every step is drawn twice: as the visitor sees it while walking, and as a fine
// reference (16 pictures, each shifted by a part of a pixel). What the walking picture does on top of the reference from step to step is flicker:
//   flicker  = standard deviation of (walking - reference) over the steps, in steps of 255          -> surfaces that fight, lines that crawl
//   jump     = mean of (walking - reference)                                                         -> what changes when one stops walking
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const o = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => a.slice(2).split(/=(.*)/s))), out = process.argv.slice(2).find(a => !a.startsWith('--')), [w, h] = (o.size || '1280x720').split('x').map(Number);
const tour = JSON.parse(readFileSync('build/tour_camera.json', 'utf8')), n = +(o.n || 90), step = tour.poses.length / n, only = o.only?.split(',').map(Number);
const browser = await chromium.launch({ headless: false, args: ['--hide-scrollbars', '--disable-infobars'] }), page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: +(o.ratio || 1) });
page.on('pageerror', e => console.log('page error: ' + e.message.slice(0, 300))); page.on('console', m => { if (m.type() === 'error') console.log(m.text().slice(0, 300)); });
await page.goto(`${o.url || 'http://localhost:8090/'}?opening=off&quality=desktop`); await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 90000 });
await page.addStyleTag({ content: 'body *:not(#view) { visibility: hidden !important }' }); if (o.time) await page.evaluate(t => app.office.setTime(t, 0), o.time);
await page.evaluate(() => {
  const f = app.office; app.pilot.update = () => {}; app.ui.frame = () => {}; f.pace = null; f.fovAcross(84); window.loop = f.render.bind(f); f.render = () => {};      // from here on a picture is drawn only when asked for
  window.grab = () => { const g = f.renderer.getContext(), W = g.drawingBufferWidth, H = g.drawingBufferHeight, b = new Uint8Array(W * H * 4); g.bindFramebuffer(g.FRAMEBUFFER, null); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, b); const y = new Float32Array(W * H); for (let i = 0; i < y.length; i++) y[i] = .3 * b[i * 4] + .59 * b[i * 4 + 1] + .11 * b[i * 4 + 2]; return { W, H, y }; };
  window.pose = (p, k) => { const c = f.camera; c.position.set(p[0], 1.6, -p[1]); c.rotation.set(p[3] + k * .00021, p[2] - Math.PI / 2 + k * .00037, 0); c.position.x += k * .0011; c.position.z += k * .0007; f.setVisitor(c.position.x, c.position.z); };
  window.look = (p, shots, move) => {
    const S = 6, E = []; f.cut = true; f.fixed = true; pose(p, 0); for (let i = 0; i < 12; i++) { if (move) pose(move[i], 0); loop(1 / 60); } let W, H, walk, fine;
    for (let k = 0; k < S; k++) { if (move) { const q = move[12 + k]; pose(q, 0); loop(1 / 60); } else { pose(p, k); for (let i = 0; i < 2; i++) loop(1 / 60); } const a = grab(); f.exact(16); const b = grab(); W = a.W; H = a.H; const e = new Float32Array(W * H); for (let i = 0; i < e.length; i++) e[i] = a.y[i] - b.y[i]; E.push(e); walk = a; fine = b; }
    const sd = new Float32Array(W * H), me = new Float32Array(W * H); let sum = 0, off = 0, bad = 0, jump = 0; for (let i = 0; i < sd.length; i++) { let m = 0, q = 0; for (const e of E) { m += e[i]; q += e[i] * e[i]; } m /= S; me[i] = Math.abs(m); sd[i] = Math.sqrt(Math.max(q / S - m * m, 0)); sum += sd[i]; off += me[i]; if (sd[i] > 12) bad++; if (me[i] > 12) jump++; }
    const T = 40, tiles = a => { const t = []; for (let y = 0; y + T <= H; y += T) for (let x = 0; x + T <= W; x += T) { let s = 0; for (let j = 0; j < T; j++) for (let i = 0; i < T; i++) s += a[(y + j) * W + x + i]; t.push([x + T / 2, H - y - T / 2, +(s / T / T).toFixed(1)]); } return t.sort((a, b) => b[2] - a[2]).slice(0, 8); };
    const r = { mean: +(sum / sd.length).toFixed(3), bad: +(bad / sd.length * 100).toFixed(3), off: +(off / sd.length).toFixed(3), jump: +(jump / sd.length * 100).toFixed(3), tiles: tiles(sd), jumps: tiles(me) };
    if (shots) { const c = document.createElement('canvas'); c.width = W * 2; c.height = H * 2; const g = c.getContext('2d'), put = (a, x, y, k) => { const d = g.createImageData(W, H); for (let j = 0; j < H; j++) for (let i = 0; i < W; i++) { const v = a[(H - 1 - j) * W + i] * k, q = (j * W + i) * 4; d.data[q] = d.data[q + 1] = d.data[q + 2] = v; d.data[q + 3] = 255; } g.putImageData(d, x, y); }; put(walk.y, 0, 0, 1); put(fine.y, W, 0, 1); put(sd, 0, H, 5); put(me, W, H, 5); r.shot = c.toDataURL('image/jpeg', .9); }
    return r;
  };
});
if (o.eval) await page.evaluate(o.eval); if (o.shots) mkdirSync(o.shots, { recursive: true });
// --move: eighteen pictures 1/60 s apart, as on the tour. Then "jump" is the mean distance from the fine picture, and "flicker" how it changes.
const path = f => Array.from({ length: 18 }, (_, k) => { const t = Math.min(f + k / 2, tour.poses.length - 2), i = Math.floor(t), a = tour.poses[i], b = tour.poses[i + 1]; return a.map((v, j) => { let d = b[j] - v; if (j === 2) d = Math.atan2(Math.sin(d), Math.cos(d)); return v + d * (t - i); }); });
const all = []; for (let i = 0; i < n; i++) {
  if (only && !only.includes(i)) continue; const frame = Math.floor((i + .5) * step), p = tour.poses[frame], r = await page.evaluate(([p, s, m]) => look(p, s, m), [p, !!o.shots, o.move ? path(frame) : null]);
  if (r.shot) { writeFileSync(`${o.shots}/${i}.jpg`, Buffer.from(r.shot.split(',')[1], 'base64')); delete r.shot; } all.push({ i, frame, pose: p.map(v => +v.toFixed(3)), ...r });
}
await browser.close(); const mean = k => all.reduce((s, r) => s + r[k], 0) / all.length, worst = (k, t) => [...all].sort((a, b) => b[k] - a[k]).slice(0, 8).map(r => `${r.i}: ${r[k]} ${r[t].slice(0, 2).map(q => `(${q})`).join(' ')}`).join('\n   ');
if (out) writeFileSync(out, JSON.stringify({ size: [w, h], ratio: +(o.ratio || 1), all }));
console.log(`${all.length} places. Flicker: mean ${mean('mean').toFixed(3)} of 255, pixels over 12: ${mean('bad').toFixed(3)} %. Jump on stopping: mean ${mean('off').toFixed(3)}, pixels over 12: ${mean('jump').toFixed(3)} %`);
console.log('most flicker, % of the pixels, worst tiles (x, y, mean)\n   ' + worst('bad', 'tiles')); console.log('largest jumps, % of the pixels\n   ' + worst('jump', 'jumps'));
