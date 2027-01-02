// Is anything left out that should be in the picture?   node web/tests/missing.test.mjs [OUT.json] [--n=200] [--shots=FOLDER] [--url=]
// The viewer draws only what can be seen from a place (engine/visibility.js). Here every picture is drawn twice, once like that and once with everything on. A piece that is missing would pop up
// while one walks. Places: the whole tour, and the same places looking to the right, to the left and back. PASS: no picture with more than 40 pixels that differ.
// The images in glass are off: with everything on they no longer fit into the limits of the drawing and other ones would be chosen.
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs'; import { chromium } from 'playwright-core';
const o = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => { const [k, ...v] = a.slice(2).split('='); return [k, v.join('=') || '1']; })), out = process.argv.slice(2).find(a => !a.startsWith('--'));
const root = new URL('../../', import.meta.url).pathname, poses = JSON.parse(readFileSync(root + 'build/tour_camera.json', 'utf8')).poses, n = +(o.n || 200);
const browser = await chromium.launch({ headless: false, args: ['--hide-scrollbars', '--disable-infobars'] }), page = await browser.newPage({ viewport: { width: 1280, height: 720 } });
await page.goto((o.url || 'http://localhost:8090/') + '?opening=off&quality=desktop'); await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 90000 });
await page.evaluate(() => {
  const f = app.office; app.pilot.update = () => {}; app.ui.frame = () => {}; f.pace = null; f.fixed = true; f.Q.steady = false; f.Q.panes = 0; f.fovAcross(84); const draw = f.render.bind(f), any = f.vis.any; f.render = () => {};
  const grab = () => { const g = f.renderer.getContext(), W = g.drawingBufferWidth, H = g.drawingBufferHeight, b = new Uint8Array(W * H * 4); g.readPixels(0, 0, W, H, g.RGBA, g.UNSIGNED_BYTE, b); return [b, W, H]; };
  window.both = (p, turn, keep) => {
    const c = f.camera; c.position.set(p[0], 1.6, -p[1]); c.rotation.set(p[3], p[2] + turn - Math.PI / 2, 0); f.setVisitor(c.position.x, c.position.z); f.cut = true; f.still.key = ''; draw(1 / 60); const [a, W, H] = grab();
    f.vis.any = () => true; f.still.key = ''; f.cut = true; draw(1 / 60); const [b] = grab(); f.vis.any = any; let m = 0, x0 = 1e9, y0 = 1e9, x1 = 0, y1 = 0;
    for (let i = 0; i < W * H; i++) if (Math.abs(a[i * 4] - b[i * 4]) + Math.abs(a[i * 4 + 1] - b[i * 4 + 1]) + Math.abs(a[i * 4 + 2] - b[i * 4 + 2]) > 30) { m++; const x = i % W, y = H - 1 - (i / W | 0); x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); } if (keep) { const c = new OffscreenCanvas(W, H * 2), q = c.getContext('2d'), I = (d, y) => { const i = new ImageData(W, H); for (let r = 0; r < H; r++) i.data.set(d.subarray((H - 1 - r) * W * 4, (H - r) * W * 4), r * W * 4); for (let k = 3; k < i.data.length; k += 4) i.data[k] = 255; q.putImageData(i, 0, y); }; I(a, 0); I(b, H); return c.convertToBlob({ type: 'image/jpeg', quality: .9 }).then(async k => { const u = new Uint8Array(await k.arrayBuffer()); let s = ''; for (const v of u) s += String.fromCharCode(v); return btoa(s); }); }
    return m ? [m, x0, y0, x1, y1] : [0];
  };
});
if (o.shots) mkdirSync(o.shots, { recursive: true }); const bad = []; let seen = 0;
for (let i = 0; i < n; i++) for (const [k, turn] of [0, -Math.PI / 2, Math.PI / 2, Math.PI].entries()) {
  const frame = Math.floor((i + .5) * poses.length / n), r = await page.evaluate(([p, t]) => both(p, t), [poses[frame], turn]); seen++; if (r[0] > 40) bad.push({ frame, turn: k, pixels: r[0], box: r.slice(1) });
}
bad.sort((a, b) => b.pixels - a.pixels); if (out) writeFileSync(out, JSON.stringify(bad)); console.log(`${seen} pictures, ${bad.length} with something missing`); for (const b of bad.slice(0, 14)) console.log(JSON.stringify(b));
if (o.shots) for (const b of bad.slice(0, +(o.keep || 6))) writeFileSync(`${o.shots}/${b.frame}_${b.turn}.jpg`, Buffer.from(await page.evaluate(([p, t]) => both(p, t, true), [poses[b.frame], [0, -Math.PI / 2, Math.PI / 2, Math.PI][b.turn]]), 'base64'));   // above: as drawn, below: with everything on
console.log(bad.length ? 'FAIL' : 'PASS'); await browser.close();
