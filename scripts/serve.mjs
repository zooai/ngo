// Serve the static export the way the Sites plane does: a directory answers
// with its index.html, a missing path answers 404 with out/404.html, and text
// is sent compressed (the edge serves brotli), so a Lighthouse run here weighs
// the bytes a reader actually downloads. Quality 5, not the default 11: the
// edge serves files compressed ahead of time, and compressing at 11 on every
// request here cost the stylesheet ~400 ms that no reader pays.
// Used by the e2e tests and by anyone who wants to look at a build.
//   node scripts/serve.mjs [dir=out] [port=4173]
import { createServer } from 'node:http';
import { createReadStream, existsSync, statSync } from 'node:fs';
import { extname, join, normalize } from 'node:path';
import { constants, createBrotliCompress } from 'node:zlib';

const [dir = 'out', port = '4173'] = process.argv.slice(2);
const TYPES = {
  '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.css': 'text/css',
  '.json': 'application/json', '.svg': 'image/svg+xml', '.png': 'image/png', '.jpg': 'image/jpeg',
  '.webp': 'image/webp', '.ico': 'image/x-icon', '.webm': 'video/webm', '.mp4': 'video/mp4',
  '.woff2': 'font/woff2', '.txt': 'text/plain; charset=utf-8', '.xml': 'application/xml',
  '.pdf': 'application/pdf', '.webmanifest': 'application/manifest+json',
};

function resolve(url) {
  const path = normalize(decodeURIComponent(url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  const file = join(dir, path);
  if (existsSync(file) && statSync(file).isFile()) return file;
  const index = join(file, 'index.html');
  if (existsSync(index)) return index;
  if (existsSync(`${file}.html`)) return `${file}.html`;
}

createServer((req, res) => {
  const file = resolve(req.url ?? '/');
  const found = Boolean(file);
  const send = file ?? join(dir, '404.html');
  const type = TYPES[extname(send)] ?? 'application/octet-stream';
  const squeeze = /^(text|application\/(json|xml|manifest)|image\/svg)/.test(type) && /\bbr\b/.test(req.headers['accept-encoding'] ?? '');
  res.writeHead(found ? 200 : 404, { 'content-type': type, ...(squeeze ? { 'content-encoding': 'br', vary: 'accept-encoding' } : {}) });
  const body = createReadStream(send);
  (squeeze ? body.pipe(createBrotliCompress({ params: { [constants.BROTLI_PARAM_QUALITY]: 5 } })) : body).pipe(res);
}).listen(Number(port), '127.0.0.1', () => console.log(`serving ${dir} on http://127.0.0.1:${port}`));
