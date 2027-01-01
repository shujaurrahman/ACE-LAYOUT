// Test 5: the browser view from above, laid over the drawing, matches it.
//   node web/tests/above.test.mjs [OUTDIR] [--url=http://localhost:8090/] [--mm=10]
// The viewer shows its own 3D plan view (floor cut at 2690 mm) to a camera 5 km above the middle, so that there is practically no perspective.
// tools/above.py then measures in this picture where the edges of every drawn item really lie, and where the lines of the PDF lie best.
import { chromium } from 'playwright';
import { mkdirSync, writeFileSync } from 'node:fs';
import { spawnSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
const args = process.argv.slice(2), o = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split(/=(.*)/s))), out = args.find(a => !a.startsWith('--')) || 'build/tests/above', mm = +(o.mm || 10), root = fileURLToPath(new URL('../../', import.meta.url));
mkdirSync(out, { recursive: true });
const browser = await chromium.launch({ channel: 'chrome', headless: false, args: ['--hide-scrollbars', '--disable-infobars'] }), page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 1 }), said = [];
page.on('console', m => { if (m.type() === 'error') said.push(m.text().slice(0, 600)); }); page.on('pageerror', e => said.push('page error: ' + e.message.slice(0, 600)));
await page.goto(`${o.url || 'http://localhost:8090/'}?opening=off&quality=desktop`); await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 90000 });
const b = await page.evaluate(() => app.office.plan.bounds), W = Math.round((b[2] - b[0] + .6) * 1000 / mm / 2) * 2, H = Math.round((b[3] - b[1] + .6) * 1000 / mm / 2) * 2;
await page.setViewportSize({ width: W, height: H }); await page.addStyleTag({ content: 'body *:not(#view) { visibility: hidden !important }' });
const view = await page.evaluate(async ({ b, W, mm }) => {
  const f = app.office, c = f.camera, up = 5000; app.pilot.update = () => {}; app.ui.frame = () => {}; f.setPlanView(true); f.cut = true;
  c.position.set((b[0] + b[2]) / 2, up, (b[1] + b[3]) / 2); c.rotation.set(-Math.PI / 2, 0, 0); c.near = up - 8; c.far = up + 2; f.fovAcross(2 * Math.atan(W * mm / 2000 / up) * 180 / Math.PI); c.updateMatrixWorld(true);
  const m = c.projectionMatrix.clone().multiply(c.matrixWorldInverse); return { matrix: m.elements, seats: f.model.seats.map(s => ({ id: s.id, at: s.at, turn: s.turn })) };
}, { b, W, mm });
await page.waitForTimeout(300); const still = await page.waitForFunction(() => app.office.settled, null, { timeout: 60000 }).then(() => true, () => false);
await page.screenshot({ path: `${out}/above.png` }); await browser.close();
writeFileSync(`${out}/above.json`, JSON.stringify({ width: W, height: H, mm, ...view }));
console.log(`picture ${W} x ${H}, ${mm} mm per pixel, ${still ? 'finished' : 'NOT AT REST'}, console errors ${said.length}`); for (const s of said) console.log('  ' + s);
const r = spawnSync(`${root}.venv/bin/python`, ['-W', 'ignore', `${root}tools/above.py`, out], { stdio: 'inherit', cwd: root });
const ok = r.status === 0 && still && !said.length; console.log(ok ? 'TEST 5 PASS' : 'TEST 5 FAIL'); process.exit(ok ? 0 : 1);
