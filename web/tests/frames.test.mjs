// Test 6: while the tour plays on this Mac, 95 % of the frames take 20 ms or less.
//   node web/tests/frames.test.mjs [OUT.json] [--from=0 --seconds=300] [--time=day] [--url=] [--speed=1]
// The real page in a real, visible window of the installed Chrome, screen pixels and pixel ratio as the owner gets them. Nothing is held back or hidden.
// Times come from requestAnimationFrame, the clock of the pictures that reach the screen. Run it without any Blender job beside it and with the charger plugged in: the script says so when one of the two is missing.
// On battery at 20 % or less Chrome's own energy saver draws every page, even an empty one, with 30 pictures a second (measured 2 January 2027: 33.3 ms, without it 16.7 ms). It is off in the
// profile of this test, which is made new each time; the browser of the visitor keeps it.
import { chromium } from 'playwright';
import { mkdirSync, mkdtempSync, readdirSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join } from 'node:path';
import { execSync } from 'node:child_process';
const args = process.argv.slice(2), o = Object.fromEntries(args.filter(a => a.startsWith('--')).map(a => a.slice(2).split(/=(.*)/s))), out = args.find(a => !a.startsWith('--')) || 'build/tests/frames.json', sh = c => { try { return execSync(c, { encoding: 'utf8' }); } catch { return ''; } };
mkdirSync(dirname(out), { recursive: true });
const busy = () => { try { return readdirSync('build/queue').some(f => f.endsWith('.busy')); } catch { return false; } }, power = /AC Power/.test(sh('pmset -g batt'));
const own = mkdtempSync(join(tmpdir(), 'frames-')); writeFileSync(join(own, 'Local State'), JSON.stringify({ performance_tuning: { battery_saver_mode: { state: 0 } } }));
const browser = await chromium.launchPersistentContext(own, { headless: false, viewport: null, args: ['--start-maximized', '--disable-infobars'] }), page = browser.pages()[0] || await browser.newPage(), said = [];
page.on('console', m => { if (m.type() === 'error') said.push(m.text().slice(0, 400)); }); page.on('pageerror', e => said.push('page error: ' + e.message.slice(0, 400)));
await page.goto(`${o.url || 'http://localhost:8090/'}?opening=off`); await page.waitForFunction(() => window.app?.office?.ready && app.pilot.tour.ready !== false, null, { timeout: 90000 }); await page.waitForTimeout(3000);
if (o.time) { await page.evaluate(t => app.office.setTime(t, 0), o.time); await page.waitForTimeout(1500); }
const noise = [busy()], r = await page.evaluate(async ({ from, seconds, speed }) => {
  const { office, pilot } = app, row = [], end = performance.now() + seconds * 1000; await pilot.playTour({ from, speed, direction: 1 }); await new Promise(r => setTimeout(r, 1500));
  await new Promise(done => { let last = 0; const step = now => { if (last) row.push([+(now - last).toFixed(2), Math.round(pilot.tour.frame), office.stats.calls, office.stats.triangles, +office.stats.ratio.toFixed(2), +office.stats.ms.toFixed(1), pilot.room?.id ?? pilot.room ?? '']); last = now; (pilot.mode === 'tour' && pilot.tour.playing && now < end) ? requestAnimationFrame(step) : done(); }; requestAnimationFrame(step); });
  const c = office.renderer.domElement; return { row, canvas: [c.width, c.height], css: [c.clientWidth, c.clientHeight], dpr: devicePixelRatio, frames: pilot.tour.frames ?? pilot.tour.length ?? null, last: pilot.tour.frame, hidden: document.hidden };
}, { from: +(o.from || 0), seconds: +(o.seconds || 300), speed: +(o.speed || 1) });
noise.push(busy()); await browser.close(); rmSync(own, { recursive: true, force: true });
const t = r.row.map(q => q[0]), s = [...t].sort((a, b) => a - b), at = p => s[Math.min(s.length - 1, Math.floor(p * s.length))], share = t.filter(x => x <= 20).length / t.length * 100, mean = t.reduce((a, b) => a + b, 0) / t.length;
console.log(`window ${r.css.join(' x ')}, drawn ${r.canvas.join(' x ')}, screen ratio ${r.dpr}, tour frames ${r.row[0][1]} to ${Math.round(r.last)}, ${t.length} pictures in ${(t.reduce((a, b) => a + b, 0) / 1000).toFixed(0)} s`);
console.log(`frame time: mean ${mean.toFixed(1)}, median ${at(.5)}, 95 % ${at(.95)}, 99 % ${at(.99)}, longest ${s.at(-1)} ms; ${share.toFixed(1)} % take 20 ms or less`);
console.log(`own work on the processor: median ${[...r.row.map(q => q[5])].sort((a, b) => a - b)[t.length >> 1]} ms; draw calls up to ${Math.max(...r.row.map(q => q[2]))}, triangles up to ${Math.max(...r.row.map(q => q[3]))}, pixel ratio ${Math.min(...r.row.map(q => q[4]))} to ${Math.max(...r.row.map(q => q[4]))}`);
const rooms = new Map(); for (const q of r.row) { const e = rooms.get(q[6]) ?? { n: 0, slow: 0, calls: 0, tri: 0, lo: 9 }; e.n++; e.slow += q[0] > 20; e.calls = Math.max(e.calls, q[2]); e.tri = Math.max(e.tri, q[3]); e.lo = Math.min(e.lo, q[4]); rooms.set(q[6], e); }
for (const [k, e] of [...rooms].sort((a, b) => b[1].slow - a[1].slow).slice(0, 8)) console.log(`   ${String(k).padEnd(16)} ${(e.slow / e.n * 100).toFixed(1).padStart(5)} % slow of ${e.n}, calls ${e.calls}, triangles ${e.tri}, lowest ratio ${e.lo}`);
const over = r.row.filter(q => q[2] > 250 || q[3] > 1.2e6).length; console.log(`pictures over the limits of 250 calls or 1.2 million triangles: ${over}`);
if (noise.some(Boolean)) console.log('NOTE: a Blender job was running beside it, the numbers are worse than they are'); if (!power) console.log('NOTE: on battery, macOS may slow the chip down; the energy saver of Chrome was off'); if (r.hidden) console.log('NOTE: the window was hidden'); for (const e of said) console.log('console error: ' + e);
writeFileSync(out, JSON.stringify(r)); const ok = share >= 95 && !said.length; console.log(ok ? 'TEST 6 PASS' : 'TEST 6 FAIL'); process.exit(ok ? 0 : 1);
