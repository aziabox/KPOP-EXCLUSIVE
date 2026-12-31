// Aperçu local de dist/ avec les mêmes règles d'adresses que .htaccess : npm run preview
import http from 'node:http'; import fs from 'node:fs'; import path from 'node:path'; import zlib from 'node:zlib';
const root = path.resolve('dist'), port = +(process.env.PORT || 4321);
const T = { html: 'text/html; charset=utf-8', css: 'text/css', js: 'text/javascript', json: 'application/json', xml: 'application/xml', svg: 'image/svg+xml', avif: 'image/avif', webp: 'image/webp', jpg: 'image/jpeg', png: 'image/png', ico: 'image/x-icon', woff2: 'font/woff2', txt: 'text/plain; charset=utf-8', webmanifest: 'application/manifest+json' };
http.createServer((q, r) => {
  const u = decodeURIComponent(new URL(q.url, 'http://x').pathname);
  const go = (to) => { r.writeHead(301, { Location: to }); r.end(); };
  if (u !== '/' && u.endsWith('/')) return go(u.replace(/\/+$/, ''));
  if (u.endsWith('.html') && u !== '/404.html') return go(u === '/index.html' ? '/' : u.slice(0, -5));
  let f = u === '/' ? '/index.html' : fs.existsSync(path.join(root, u + '.html')) ? u + '.html' : u, code = 200, full = path.join(root, f);
  if (!full.startsWith(root) || !fs.existsSync(full) || fs.statSync(full).isDirectory()) { full = path.join(root, '404.html'); code = 404; }
  const ext = path.extname(full).slice(1), text = /html|css|js|json|xml|svg|txt/.test(ext), gz = text && /gzip/.test(q.headers['accept-encoding'] || '');
  r.writeHead(code, { 'Content-Type': T[ext] || 'application/octet-stream', 'Cache-Control': ext === 'html' ? 'no-cache' : 'max-age=31536000', ...(gz ? { 'Content-Encoding': 'gzip' } : {}) });
  const b = fs.readFileSync(full); r.end(gz ? zlib.gzipSync(b) : b);
}).listen(port, () => console.log(`http://localhost:${port}`));
