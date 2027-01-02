// Is it seen when the drawing gets coarser or finer while walking (engine/pace.js)?   node web/tests/pace.test.mjs [OUT.json] [--n=8] [--rate=.005] [--low=.7] [--size=1280x720] [--time=] [--quality=] [--shots=FOLDER] [--url=] [--eval=]
// At n places along the tour the camera "walks" in steps of 0.02 mm (walking for the engine, standing for the eye: here every change would show) while the drawing size glides from full down to --low and back.
// Every picture is compared with the one before, as the screen shows it (two screen pixels per point). Share of the points that change by more than 4 of 255, strong: by more than 12.
// --live=SECONDS [--from=0..1] plays the real tour instead, with the real control, in a visible window: late pictures and every change of the scale.
import { chromium } from 'playwright-core';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const o = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => a.slice(2).split(/=(.*)/s))), out = process.argv.slice(2).find(a => !a.startsWith('--')), [w, h] = (o.size || '1280x720').split('x').map(Number);
const browser = await chromium.launch({ headless: false, args: ['--hide-scrollbars', '--disable-infobars'] }), page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 2 });
page.on('pageerror', e => console.log('page error: ' + e.message.slice(0, 300))); page.on('console', m => { if (m.type() === 'error') console.log(m.text().slice(0, 300)); });
await page.goto(`${o.url || 'http://localhost:8090/'}?opening=off&quality=${o.quality || 'desktop'}`); await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 90000 }); if (o.time) await page.evaluate(t => app.office.setTime(t, 0), o.time); if (o.eval) await page.evaluate(o.eval);
const tour = JSON.parse(readFileSync('build/tour_camera.json', 'utf8'));
if (o.live) {
  const r = await page.evaluate(async ([sec, from]) => {
    const f = app.office, L = app.pilot, d = [], log = []; await L.playTour({ from, speed: 1, direction: 1 }); const t0 = performance.now(); let last = 0, was = f.pace.scale;
    await new Promise(done => { const step = now => { if (last) d.push(now - last); last = now; if (Math.abs(f.pace.scale - was) > .02) { was = f.pace.scale; log.push([+((now - t0) / 1000).toFixed(1), +was.toFixed(2)]); } if (now - t0 > sec * 1000) done(); else requestAnimationFrame(step); }; requestAnimationFrame(step); });
    return { n: d.length, late: d.filter(v => v > 20).length, longest: Math.max(...d), scale: f.pace.scale, log, canvas: [f.canvas.width, f.canvas.height] }; }, [+o.live, Math.floor((+o.from || 0) * tour.poses.length)]);
  console.log(`${r.n} pictures of ${r.canvas.join(' x ')}, late (over 20 ms) ${r.late} = ${(r.late / r.n * 100).toFixed(2)} %, longest ${r.longest.toFixed(0)} ms, scale at the end ${r.scale.toFixed(2)}, changes [s, scale] ${JSON.stringify(r.log.slice(0, 30))}`); if (out) writeFileSync(out, JSON.stringify(r)); await browser.close(); process.exit(0);
}
const n = +(o.n || 8), step = tour.poses.length / n, rate = +(o.rate || .005), low = +(o.low || .7);
await page.addStyleTag({ content: 'body *:not(#view) { visibility: hidden !important }' });
await page.evaluate(([W, H]) => {
  const f = app.office; app.pilot.update = () => {}; app.ui.frame = () => {}; f.pace = null; f.fovAcross(84); window.loop = f.render.bind(f); f.render = () => {};
  const e = document.createElement('canvas'); e.width = W; e.height = H; const g = e.getContext('2d', { willReadFrequently: true }); g.imageSmoothingQuality = 'low';
  const grab = () => { g.drawImage(f.canvas, 0, 0, W, H); return g.getImageData(0, 0, W, H).data; }, gap = (a, b) => { let n = 0, m = 0, s = 0; for (let i = 0; i < a.length; i += 4) { const d = Math.max(Math.abs(a[i] - b[i]), Math.abs(a[i + 1] - b[i + 1]), Math.abs(a[i + 2] - b[i + 2])); if (d > 4) n++; if (d > 12) m++; s += d; } return [n / a.length * 400, m / a.length * 400, s / a.length * 4]; };
  window.run = (p, rate, low, keep) => {
    const c = f.camera; let k = 0; const go = s => { f.scale = s; c.position.set(p[0] + (k++ % 2) * 2e-5, 1.6, -p[1]); c.rotation.set(p[3], p[2] - Math.PI / 2, 0); loop(1 / 60); }, shot = () => keep && e.toDataURL('image/jpeg', .92); f.cut = true; f.scale = 1; for (let i = 0; i < 70; i++) go(1);
    const first = grab(), shots = [shot()]; let prev = first, s = 1; const part = (to, by, hold) => { let most = [0, 0], sum = 0, m = 0; const all = Math.ceil(Math.abs(to - s) / by) + hold; for (let i = 0; i < all; i++) { s += Math.max(-by, Math.min(by, to - s)); go(s); const q = grab(), d = gap(prev, q); if (d[0] > most[0]) most = [d[0], d[1]]; sum += d[0]; m++; prev = q; } return [...most, sum / m]; };
    const down = part(low, rate, 16), apart = gap(first, prev); shots.push(shot()); const up = part(1, rate / 3, 16); return { down, up, apart, shots: keep ? shots : null };
  };
}, [w * 2, h * 2]);
const rows = []; if (o.shots) mkdirSync(o.shots, { recursive: true });
for (let i = 0; i < n; i++) { const p = tour.poses[Math.floor((i + .5) * step)], r = await page.evaluate(([p, a, b, k]) => run(p, a, b, k), [p, rate, low, !!o.shots && i < 4]); if (r.shots) r.shots.forEach((s, j) => writeFileSync(`${o.shots}/${i}_${j}.jpg`, Buffer.from(s.split(',')[1], 'base64'))); delete r.shots; rows.push(r); }
const mean = (k, j) => (rows.reduce((s, r) => s + r[k][j], 0) / rows.length).toFixed(3), most = (k, j) => Math.max(...rows.map(r => r[k][j])).toFixed(3);
console.log(`1 -> ${low} by ${rate} a picture, back by ${(rate / 3).toFixed(4)}; share of the picture that changes from one picture to the next, in %`);
for (const k of ['down', 'up']) console.log(`  ${k.padEnd(5)} largest ${mean(k, 0)} (worst place ${most(k, 0)}), strong ${mean(k, 1)} (${most(k, 1)}), all pictures ${mean(k, 2)}`); console.log(`  full and coarser picture beside each other: ${mean('apart', 0)} % differ (worst ${most('apart', 0)}), strong ${mean('apart', 1)}, mean difference ${mean('apart', 2)} of 255`);
if (out) writeFileSync(out, JSON.stringify(rows)); await browser.close();
