// Records a film picture by picture from the finished walkthrough in the installed Chrome. No live screen recording: no picture is lost.
// node web/film/record.mjs tour|highlight OUT.mp4 [--tall] [--size=1920x1080] [--samples=4] [--crf=17] [--only=PICTURES] [--url=http://localhost:8090/]
// node web/film/record.mjs highlight OUTDIR --peek[=2,5] [--at=.5] [--tall]      one JPEG of every shot, for a look beforehand
import { chromium } from 'playwright';
import { spawn } from 'node:child_process';
import { createServer } from 'node:http';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), [which, out] = process.argv.slice(2).filter(a => !a.startsWith('--')), opt = Object.fromEntries(process.argv.slice(2).filter(a => a.startsWith('--')).map(a => { const [k, ...v] = a.slice(2).split('='); return [k, v.length ? v.join('=') : true]; }));
if (!which || !out) { console.error('record.mjs tour|highlight OUT'); process.exit(2); }
const films = JSON.parse(readFileSync(join(here, 'shots.json'), 'utf8')), tall = !!opt.tall, [W, H] = (opt.size || (tall ? '1080x1920' : '1920x1080')).split('x').map(Number), parts = films[which];
const browser = await chromium.launch({ channel: 'chromium', headless: true, args: ['--force-color-profile=srgb'] }); let code = 0, ff, sink;
try {
  const page = await browser.newPage({ viewport: { width: W, height: H }, deviceScaleFactor: 1 }), faults = [];
  page.on('pageerror', e => faults.push(e.message)); page.on('console', m => m.type() === 'error' && faults.push(m.text()));
  await page.goto((opt.url || 'http://localhost:8090/') + '?quality=film&opening=off', { waitUntil: 'commit' }); await page.waitForFunction(() => window.app?.office?.ready, null, { timeout: 120000, polling: 200 });
  await page.addScriptTag({ path: join(here, 'page.js') }); console.log('page', JSON.stringify(await page.evaluate(o => film.setup(o), { w: W, h: H, samples: +(opt.samples || 4) })));
  if (opt.peek) {
    mkdirSync(out, { recursive: true }); const list = opt.peek === true ? null : opt.peek.split(',').map(Number);
    for (const [i, p] of parts.entries()) { if (list && !list.includes(i) || p.kind === 'tour') continue; const b = await page.evaluate(([p, t]) => film.peek(p, t), [p, +(opt.at || .5)]); writeFileSync(join(out, `${String(i).padStart(2, '0')}_${(p.name || p.kind).replace(/\W+/g, '_')}${tall ? '_tall' : ''}.jpg`), Buffer.from(b, 'base64')); }
  } else {
    mkdirSync(dirname(out), { recursive: true });
    ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'rawvideo', '-pix_fmt', 'rgba', '-s', `${W}x${H}`, '-r', '30', '-i', '-', '-vf', 'scale=in_range=full:out_range=tv:out_color_matrix=bt709:flags=accurate_rnd+full_chroma_int,format=yuv420p', '-c:v', 'libx264', '-profile:v', 'high', '-crf', opt.crf || '17', '-preset', 'medium',
      '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'iec61966-2-1', '-color_range', 'tv', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    const done = new Promise((ok, no) => ff.on('close', c => c ? no(new Error('ffmpeg ' + c)) : ok()));
    sink = createServer((q, a) => { const list = []; q.on('data', c => list.push(c)); q.on('end', () => { const end = () => { a.writeHead(204, { 'Access-Control-Allow-Origin': '*', 'Access-Control-Allow-Private-Network': 'true' }); a.end(); }; if (q.method !== 'POST') return end(); ff.stdin.write(Buffer.concat(list)) ? end() : ff.stdin.once('drain', end); }); });
    await new Promise(ok => sink.listen(0, '127.0.0.1', ok)); const t0 = performance.now(), r = await page.evaluate(([p, u, n]) => film.run(p, u, n), [parts, `http://127.0.0.1:${sink.address().port}/`, opt.only ? +opt.only : 1e9]);
    ff.stdin.end(); await done; const s = (performance.now() - t0) / 1000; for (const l of r.log) console.log(`  ${l.kind} ${l.name}: ${l.pictures} pictures, ${l.seconds} s`); console.log(`FILM OK ${out}: ${r.sent} pictures = ${(r.sent / 30).toFixed(1)} s film, ${W} x ${H}, made in ${s.toFixed(0)} s`);
  }
  if (faults.length) { console.log('page faults:', faults.slice(0, 5)); code = 1; }
} catch (e) { console.error('FAIL', e.message.split('\n').slice(0, 3).join(' | ')); code = 1; ff?.kill(); }
finally { await browser.close(); sink?.close(); sink?.closeAllConnections?.(); }
process.exit(code);
