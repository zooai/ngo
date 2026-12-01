// Crawl the site and report every link that does not resolve.
//   node scripts/links.mjs                      crawl out/ (internal files + external HEAD checks)
//   node scripts/links.mjs --internal-only      skip the external checks (no network needed)
//   node scripts/links.mjs --base https://zoo.ngo   crawl a live site over HTTP instead of out/
//   node scripts/links.mjs --dir path           crawl another export directory
// Internal href/src/srcset/meta-refresh targets, and every /_next asset a page
// or script names, must resolve. External hrefs are checked once each, with
// HEAD, falling back to GET, with a timeout and retries. Exit 1 on any broken link.
import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { extname, join, normalize, relative } from 'node:path';
import { REDIRECTS, ROUTES } from '../tests/e2e/routes.ts';

const args = process.argv.slice(2);
const flag = (name) => args.includes(name);
const option = (name) => (args.includes(name) ? args[args.indexOf(name) + 1] : undefined);

const internalOnly = flag('--internal-only');
const base = option('--base')?.replace(/\/$/, '');
const dir = option('--dir') ?? 'out';
const TIMEOUT_MS = 15000;
const RETRIES = 2;
const CONCURRENCY = 8;

const origin = base ? new URL(base).origin : 'https://zoo.ngo';

// ---------------------------------------------------------------- the two sources of pages

const disk = {
  async read(path) {
    const file = locate(path);
    if (!file) return undefined;
    return { type: extname(file), body: extname(file) === '.html' || extname(file) === '.js' || extname(file) === '.css' ? readFileSync(file, 'utf8') : '' };
  },
  async exists(path) {
    return Boolean(locate(path));
  },
  seeds() {
    const out = [];
    const walk = (d) => {
      for (const name of readdirSync(d)) {
        const p = join(d, name);
        if (statSync(p).isDirectory()) walk(p);
        else if (name.endsWith('.html') && !p.endsWith('404.html')) out.push(`/${relative(dir, p)}`.replace(/index\.html$/, ''));
      }
    };
    walk(dir);
    return out;
  },
};

function locate(path) {
  const clean = normalize(decodeURIComponent(path.split(/[?#]/)[0])).replace(/^(\.\.[/\\])+/, '');
  const file = join(dir, clean);
  if (existsSync(file) && statSync(file).isFile()) return file;
  const index = join(file, 'index.html');
  if (existsSync(index)) return index;
  if (existsSync(`${file}.html`)) return `${file}.html`;
}

const live = {
  async read(path) {
    const res = await tryFetch(base + path, 'GET');
    if (!res || res.status !== 200) return undefined;
    const type = res.headers.get('content-type') ?? '';
    const text = /html|javascript|css/.test(type);
    return { type: type.includes('html') ? '.html' : '', body: text ? await res.text() : (await res.arrayBuffer(), '') };
  },
  async exists(path) {
    const res = (await tryFetch(base + path, 'HEAD')) ?? (await tryFetch(base + path, 'GET'));
    return Boolean(res && res.status === 200);
  },
  // Every route in tests/e2e/routes.ts and the redirect pages, plus whatever the
  // sitemap lists, so a page nothing links to is still checked.
  async seeds() {
    const paths = new Set(['/', ...ROUTES, ...Object.keys(REDIRECTS)]);
    for (const name of ['sitemap.xml', 'sitemap-0.xml']) {
      const res = await tryFetch(`${base}/${name}`, 'GET');
      if (res?.status !== 200) continue;
      for (const m of (await res.text()).matchAll(/<loc>([^<]+)<\/loc>/g)) paths.add(new URL(m[1]).pathname);
    }
    return [...paths];
  },
};

const source = base ? live : disk;

// ---------------------------------------------------------------- fetching

async function tryFetch(url, method) {
  for (let attempt = 0; attempt <= RETRIES; attempt++) {
    try {
      const res = await fetch(url, {
        method,
        redirect: 'follow',
        signal: AbortSignal.timeout(TIMEOUT_MS),
        headers: { 'user-agent': 'zoo-ngo-link-check/1.0', accept: '*/*' },
      });
      if (res.status >= 500 || res.status === 429) {
        if (attempt < RETRIES) {
          const retryAfter = Number(res.headers.get('retry-after'));
          const delay = Number.isFinite(retryAfter) && retryAfter > 0
            ? Math.min(retryAfter * 1000, 3000)
            : 600 * (attempt + 1);
          await sleep(delay);
          continue;
        }
      }
      return res;
    } catch {
      if (attempt < RETRIES) await sleep(500 * (attempt + 1));
    }
  }
  return undefined;
}
const sleep = (ms) => new Promise((r) => setTimeout(r, ms));

// Serialize requests per external host with a brief pause so 38 links to one
// origin (e.g. huggingface.co/zenlm/*) do not burst-trip its per-IP 429 wall.
const hostLocks = new Map();
async function withHostPace(url, fn) {
  let host = '';
  try { host = new URL(url).host; } catch {}
  const prev = hostLocks.get(host) ?? Promise.resolve();
  let release;
  const gate = new Promise((r) => { release = r; });
  hostLocks.set(host, prev.then(() => gate));
  await prev;
  try {
    return await fn();
  } finally {
    await sleep(120);
    release();
  }
}

async function checkExternal(url) {
  return withHostPace(url, async () => {
    let res = await tryFetch(url, 'HEAD');
    // Do not follow a 429 HEAD with 3 more GETs against an already rate-limiting host.
    if (!res || (res.status >= 400 && res.status !== 429)) {
      const get = await tryFetch(url, 'GET');
      if (get) res = get;
    }
    if (!res) return { broken: 'no response (timeout or network error)' };
    if (res.status === 429) return { rateLimited: true };
    return res.status < 400 ? {} : { broken: `HTTP ${res.status}` };
  });
}

async function pool(items, worker) {
  const queue = [...items];
  await Promise.all(Array.from({ length: CONCURRENCY }, async () => { while (queue.length) await worker(queue.shift()); }));
}

// ---------------------------------------------------------------- extraction

function extract(body) {
  const found = [];
  for (const m of body.matchAll(/<(a|link|script|img|source|video|audio|iframe|use)\b[^>]*>/gi)) {
    const tag = m[0];
    const rel = /\brel=["']([^"']*)["']/i.exec(tag)?.[1] ?? '';
    // preconnect and dns-prefetch name an origin, not a document.
    if (/preconnect|dns-prefetch/.test(rel)) continue;
    for (const a of tag.matchAll(/\b(?:href|src|poster|data-src)=["']([^"']*)["']/gi)) found.push(a[1]);
    for (const a of tag.matchAll(/\bsrcset=["']([^"']*)["']/gi))
      for (const part of a[1].split(',')) found.push(part.trim().split(/\s+/)[0]);
  }
  for (const m of body.matchAll(/<meta\b[^>]*http-equiv=["']refresh["'][^>]*content=["'][^"']*url=([^"']+)["']/gi)) found.push(m[1]);
  // Assets that scripts and the page's data name without a tag.
  for (const m of body.matchAll(/\/_next\/static\/[A-Za-z0-9_\-./%[\]]+\.(?:js|css|woff2?|png|jpg|svg|webp)/g)) found.push(m[0]);
  return found.filter(Boolean);
}

// ---------------------------------------------------------------- crawl

const broken = [];
const externals = new Map(); // url -> pages naming it
const checked = new Set();
const seen = new Set();
const pending = [...(await source.seeds())];

function classify(raw, from) {
  const ref = raw.replace(/&amp;/g, '&').trim();
  if (/^(mailto:|tel:|data:|javascript:|blob:|#)/i.test(ref)) return;
  let url;
  try { url = new URL(ref, `${origin}${from}`); } catch { broken.push({ from, ref, why: 'not a URL' }); return; }
  if (!/^https?:$/.test(url.protocol)) return;
  if (url.origin === origin || (base && url.origin === new URL(base).origin)) return { internal: url.pathname + url.search };
  return { external: url.href.split('#')[0] };
}

while (pending.length) {
  const page = pending.shift();
  if (seen.has(page)) continue;
  seen.add(page);
  const doc = await source.read(page);
  if (!doc) { broken.push({ from: '(crawl)', ref: page, why: 'page did not load' }); continue; }
  for (const raw of extract(doc.body)) {
    const c = classify(raw, page);
    if (!c) continue;
    if (c.external) {
      if (!externals.has(c.external)) externals.set(c.external, new Set());
      externals.get(c.external).add(page);
      continue;
    }
    const target = c.internal;
    const key = target.split('?')[0];
    if (checked.has(key)) continue;
    checked.add(key);
    if (!(await source.exists(key))) { broken.push({ from: page, ref: key, why: 'does not resolve' }); continue; }
    // Follow pages; scan scripts and styles for the assets they name.
    const ext = extname(key);
    if (ext === '' || ext === '.html') pending.push(key);
    else if (!base && (ext === '.js' || ext === '.css')) pending.push(key);
  }
}

console.log(`internal: ${seen.size} documents crawled, ${checked.size} distinct internal targets checked`);

if (!internalOnly) {
  const urls = [...externals.keys()];
  const rateLimited = [];
  console.log(`external: checking ${urls.length} distinct URLs`);
  await pool(urls, async (url) => {
    const res = await checkExternal(url);
    if (res.rateLimited) rateLimited.push({ from: [...externals.get(url)].join(', '), ref: url });
    else if (res.broken) broken.push({ from: [...externals.get(url)].join(', '), ref: url, why: res.broken });
  });
  if (rateLimited.length) {
    console.warn(`external: ${rateLimited.length} URL(s) answered HTTP 429 (rate-limited by upstream host; skipped)`);
  }
}

if (broken.length) {
  console.error(`\n${broken.length} broken link(s):`);
  for (const b of broken) console.error(`  ${b.ref}  [${b.why}]  on ${b.from}`);
  process.exit(1);
}
console.log('no broken links');
