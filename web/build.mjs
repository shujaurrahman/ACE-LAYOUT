// Bundles the viewer. node web/build.mjs [--serve] [--port=8090]   (from the project folder)
import { build, context } from 'esbuild';
import { watch, createReadStream, existsSync, mkdirSync, copyFileSync, cpSync, readdirSync, statSync, readFileSync, writeFileSync } from 'node:fs';
import { createServer } from 'node:http';
import { dirname, extname, join, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const here = dirname(fileURLToPath(import.meta.url)), dist = join(here, 'dist'), src = join(here, 'src');
const arg = (n, d) => (process.argv.find(a => a.startsWith(`--${n}=`)) || `=${d}`).split('=')[1];
mkdirSync(dist, { recursive: true });
const pages = () => { for (const f of readdirSync(src)) if (/\.(html|css|svg|webmanifest)$/.test(f)) copyFileSync(join(src, f), join(dist, f)); cpSync(join(src, 'fonts'), join(dist, 'fonts'), { recursive: true }); };
const options = {
  entryPoints: { app: join(src, 'main.js'), 'exr-worker': join(here, 'lab/lib/exr-worker.js') },
  bundle: true, format: 'esm', target: 'chrome120', outdir: dist, minify: !process.argv.includes('--serve'), sourcemap: process.argv.includes('--serve'),
  legalComments: 'eof', logLevel: 'info', nodePaths: [join(here, 'node_modules')],
  plugins: [{ name: 'pages', setup(b) { b.onEnd(r => { pages(); if (!r.errors.length) console.log('BUILD OK', new Date().toLocaleTimeString()); }); } }],
};
if (!process.argv.includes('--serve')) { await build(options); process.exit(0); }
const c = await context(options); await c.watch(); watch(src, (_, f) => /\.(html|css|svg)$/.test(f) && pages());      // esbuild itself only follows the scripts

// a small file server for development: dist first, then data
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.woff2': 'font/woff2' };
createServer((q, a) => {
  const path = normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '');
  const file = [join(dist, path), join(here, path)].find(f => f.startsWith(here) && existsSync(f) && statSync(f).isFile()) || (path.endsWith('/') ? join(dist, path, 'index.html') : '');
  if (!file || !existsSync(file)) { a.writeHead(404); return a.end('not found'); }
  a.writeHead(200, { 'content-type': TYPES[extname(file)] || 'application/octet-stream', 'content-length': statSync(file).size, 'cache-control': 'no-store' });
  createReadStream(file).pipe(a);
}).listen(+arg('port', 8090), '127.0.0.1', () => console.log(`http://localhost:${arg('port', 8090)}/`));
