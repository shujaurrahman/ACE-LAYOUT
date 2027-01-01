// Photographs the fixed views of model/views.json in the real viewer, in the installed Chrome.
//   node web/tests/shoot.mjs OUTDIR [--views=01,02] [--time=day] [--size=1600x900] [--quality=desktop] [--ratio=1] [--type=jpg|png] [--eye=x,y,z --look=x,y,z --hfov=84 --plan=1] [--list=FILE.json] [--eval=JS] [--after=JS, when the picture is at rest] [--walk=1, as it looks while walking] [--exposures=FILE.json, notes the exposure of every view for the Cycles stills] [--url=http://localhost:8090/]
// eye and look in millimetres of the plan (x east, y south, z up), as in views.json.
import { chromium } from 'playwright';
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
const args = process.argv.slice(2), out = args.find(a => !a.startsWith('--')) || 'build/shots', o = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => { const i = a.indexOf('='); return i < 0 ? [a.slice(2), true] : [a.slice(2, i), a.slice(i + 1)]; }));
const [w, h] = (o.size || '1600x900').split('x').map(Number), num = s => s.split(',').map(Number), all = JSON.parse(readFileSync(new URL('../../model/views.json', import.meta.url))).views;
const views = o.eye ? [{ id: o.name || 'free', eye: num(o.eye), look: num(o.look), hfov: +(o.hfov || 84), shift: +(o.shift || 0), plan: !!o.plan }] : o.list ? JSON.parse(readFileSync(o.list, 'utf8')) : all.filter(v => !o.views || o.views.split(',').some(k => v.id.startsWith(k)));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: false, args: ['--hide-scrollbars', '--disable-infobars'] }), page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: +(o.ratio || 1) }), said = new Map();
const note = s => said.set(s, (said.get(s) || 0) + 1); page.on('console', m => { if (m.type() !== 'log' && m.type() !== 'info') note(`${m.type()}: ${m.text().slice(0, 1500)}`); }); page.on('pageerror', e => note('page error: ' + (e.stack || e.message).slice(0, 700)));
const t0 = Date.now(); await page.goto(`${o.url || 'http://localhost:8090/'}?opening=off&quality=${o.quality || 'desktop'}`);
let ok = true; await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 90000 }).catch(() => { ok = false; });
if (ok) {
  console.log(`ready after ${((Date.now() - t0) / 1000).toFixed(1)} s`); await page.addStyleTag({ content: 'body *:not(#view) { visibility: hidden !important }' });
  await page.evaluate(() => { app.pilot.update = () => {}; app.ui.frame = () => {}; }); if (o.time) await page.evaluate(t => app.office.setTime(t, 0), o.time);
  for (const v of views) {
    if (o.walk) await page.evaluate(() => { app.office.fixed = true; });
    await page.evaluate(v => {
      const f = app.office, c = f.camera, p = v.eye, q = v.look, d = [q[0] - p[0], q[2] - p[2], q[1] - p[1]]; f.setPlanView(!!v.plan); f.cut = true; c.position.set(p[0] / 1000, p[2] / 1000, p[1] / 1000); c.rotation.set(Math.atan2(d[1], Math.hypot(d[0], d[2])), Math.atan2(-d[0], -d[2]), 0);
      f.fovAcross(v.hfov); c.projectionMatrix.elements[9] -= 2 * (v.shift || 0) * c.aspect; c.projectionMatrixInverse.copy(c.projectionMatrix).invert(); f.setVisitor(c.position.x, c.position.z);
    }, v);
    if (o.eval) console.log(JSON.stringify(await page.evaluate(o.eval)));
    await page.waitForTimeout(150); if (o.walk) await page.waitForTimeout(700); else await page.waitForFunction(() => app.office.settled, null, { timeout: 30000 }).catch(() => console.log('not at rest'));
    if (o.after) console.log(JSON.stringify(await page.evaluate(o.after)));
    const s = await page.evaluate(() => ({ ...app.office.stats, ev: app.office.ev })); await page.screenshot({ path: `${out}/${v.id}.${o.type || 'jpg'}`, ...((o.type || 'jpg') === 'jpg' ? { type: 'jpeg', quality: 93 } : {}) });
    console.log(v.id, `calls ${s.calls}, triangles ${s.triangles}, cpu ${s.ms.toFixed(1)} ms, ratio ${s.ratio}, ev ${s.ev.toFixed(2)}`);
    if (o.exposures) { const f = o.exposures, d = existsSync(f) ? JSON.parse(readFileSync(f, 'utf8')) : {}; (d[o.time || 'day'] ??= {})[v.id] = +s.ev.toFixed(3); writeFileSync(f, JSON.stringify(d, null, 1) + '\n'); }
  }
}
for (const [s, n] of said) console.log(`${n} x ${s}`); if (!ok) console.log('NOT READY'); await browser.close(); process.exit(ok ? 0 : 1);
