// Picture of the built modules, without Blender. Quick light, not the final look: use it to check shape, size, joints and proportions.
//   export PATH=/opt/homebrew/bin:$PATH
//   node tools/preview.mjs OUT.png --eye=9300,15200,1600 --look=11700,13500,1300 [--fov=65] [--mods=shell,floors,reception] [--size=1400x800] [--cut=2500] [--ortho=6000]
// eye and look in plan mm. --cut hides everything above that height. --ortho=width looks at the scene without perspective (eye far above: a plan).
// --only=TEXT shows only parts whose name contains TEXT. --open=0..1 position of doors (default: as at rest).
import { serve } from '../web/lab/serve.mjs';
import { createRequire } from 'node:module';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { readdirSync, mkdirSync, rmSync, readFileSync, writeFileSync } from 'node:fs';
const root = join(dirname(fileURLToPath(import.meta.url)), '..'); const require = createRequire(join(root, 'web', 'x.js')); const { chromium } = require('playwright');
const o = Object.fromEntries(process.argv.slice(3).map(a => { const [k, v] = a.replace(/^--/, '').split(/=(.*)/s); return [k, v ?? '1']; }));
const mods = o.mods || readdirSync(join(root, 'build/model')).filter(f => f.endsWith('.bin') && !f.startsWith('_')).map(f => f.slice(0, -4)).join(',');
const matfiles = readdirSync(join(root, 'model')).filter(f => /^materials_.*\.json$/.test(f)).map(f => f.slice(0, -5)).join(',');
// at most two previews at the same time on this Mac: slots are folders with the process id inside, slots of dead processes are taken over
let slot = null; while (!slot) { for (const n of [0, 1]) { const d = join(root, 'build', `.preview_slot_${n}`); try { mkdirSync(d); writeFileSync(join(d, 'pid'), String(process.pid)); slot = d; break; } catch { let pid = 0; try { pid = +readFileSync(join(d, 'pid'), 'utf8'); process.kill(pid, 0); } catch (e) { if (pid && e.code === 'ESRCH') rmSync(d, { recursive: true, force: true }); } } } if (!slot) await new Promise(f => setTimeout(f, 700)); }
process.on('exit', () => rmSync(slot, { recursive: true, force: true })); for (const s of ['SIGINT', 'SIGTERM']) process.on(s, () => process.exit(1));
const [w, h] = (o.size || '1400x800').split('x').map(Number); const { server, port } = await serve({ three: join(root, 'web/node_modules/three'), assets: root });
const browser = await chromium.launch({ channel: 'chromium', headless: true }); let code = 0;
try {
  const page = await browser.newPage({ viewport: { width: w, height: h }, deviceScaleFactor: 1 }); page.on('pageerror', e => { console.error('[pageerror]', e.message); code = 1; });
  page.on('console', m => { if (m.type() === 'error') console.error(m.text().slice(0, 400)); });
  await page.goto(`http://127.0.0.1:${port}/preview.html?` + new URLSearchParams({ ...o, mods, matfiles })); await page.waitForFunction(() => window.__ready, null, { timeout: 90000 }); console.log(await page.evaluate(() => window.__ready)); await page.screenshot({ path: process.argv[2] }); console.log('saved', process.argv[2]);
} catch (e) { console.error('FAIL', e.message.split('\n')[0]); code = 1; } finally { await browser.close(); server.close(); server.closeAllConnections?.(); }
process.exit(code);
