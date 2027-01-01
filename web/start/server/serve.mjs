// small file server for this Mac only: node serve.mjs FOLDER PORT
import { createReadStream, existsSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join, normalize, resolve } from 'node:path';
const root = resolve(process.argv[2]), port = +process.argv[3];
const T = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css', '.json': 'application/json', '.webp': 'image/webp', '.avif': 'image/avif', '.jpg': 'image/jpeg', '.png': 'image/png', '.svg': 'image/svg+xml', '.wasm': 'application/wasm', '.woff2': 'font/woff2' };
createServer((q, a) => {
  let f = join(root, normalize(decodeURIComponent(new URL(q.url, 'http://x').pathname)).replace(/^(\.\.[/\\])+/, '')); if (f.endsWith('/')) f += 'index.html';
  if (!f.startsWith(root) || !existsSync(f) || !statSync(f).isFile()) { a.writeHead(404); return a.end('not found'); }
  a.writeHead(200, { 'content-type': T[extname(f)] || 'application/octet-stream', 'content-length': statSync(f).size, 'cache-control': 'no-cache' }); createReadStream(f).pipe(a);
}).listen(port, '127.0.0.1', () => console.log(`http://localhost:${port}/`));
