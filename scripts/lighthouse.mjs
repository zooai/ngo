// Lighthouse (mobile preset) against a few pages; fails the build on a slow LCP or a shifting layout.
//   node scripts/lighthouse.mjs --base http://127.0.0.1:4173 [/ /research/ ...]
// Default pages: / /research/ /models/ /donate/. Chrome is Playwright's chromium.
// Budgets: LCP <= 2500 ms, CLS <= 0.05. JSON reports go to lighthouse/ (gitignored).
import { spawn } from 'node:child_process';
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { chromium } from '@playwright/test';
import lighthouse from 'lighthouse';

const LCP_MAX_MS = 2500;
const CLS_MAX = 0.05;
const PORT = 9222 + Math.floor(Math.random() * 500);

const argv = process.argv.slice(2);
const baseAt = argv.indexOf('--base');
const base = (baseAt >= 0 ? argv[baseAt + 1] : process.env.SITE_URL ?? 'http://127.0.0.1:4173').replace(/\/$/, '');
const given = argv.filter((a, i) => a.startsWith('/') && i !== baseAt + 1);
const pages = given.length ? given : ['/', '/research/', '/models/', '/donate/'];

const chrome = spawn(
  chromium.executablePath(),
  [
    '--headless=new',
    '--no-sandbox',
    '--disable-gpu',
    '--disable-dev-shm-usage',
    `--remote-debugging-port=${PORT}`,
    `--user-data-dir=${mkdtempSync(join(tmpdir(), 'lh-'))}`,
    'about:blank',
  ],
  { stdio: 'ignore' },
);
const stop = () => chrome.kill('SIGKILL');
process.on('exit', stop);

// Wait for the DevTools endpoint.
for (let i = 0; ; i++) {
  try {
    if ((await fetch(`http://127.0.0.1:${PORT}/json/version`)).ok) break;
  } catch {}
  if (i > 100) { console.error('chrome did not start'); process.exit(1); }
  await new Promise((r) => setTimeout(r, 100));
}

mkdirSync('lighthouse', { recursive: true });
const rows = [];
let failed = false;

for (const path of pages) {
  const url = base + path;
  const run = await lighthouse(url, { port: PORT, output: 'json', logLevel: 'error', onlyCategories: ['performance'] });
  const lhr = run?.lhr;
  if (!lhr || lhr.runtimeError) {
    console.error(`${url}: ${lhr?.runtimeError?.message ?? 'no result'}`);
    failed = true;
    continue;
  }
  writeFileSync(join('lighthouse', `${path.replace(/\W+/g, '_').replace(/^_|_$/g, '') || 'home'}.json`), JSON.stringify(lhr, null, 2));
  const lcp = lhr.audits['largest-contentful-paint'].numericValue;
  const cls = lhr.audits['cumulative-layout-shift'].numericValue;
  const ok = lcp <= LCP_MAX_MS && cls <= CLS_MAX;
  if (!ok) failed = true;
  rows.push({
    page: path,
    performance: Math.round((lhr.categories.performance.score ?? 0) * 100),
    'LCP ms': Math.round(lcp),
    CLS: Number(cls.toFixed(3)),
    result: ok ? 'pass' : `FAIL (budget LCP <= ${LCP_MAX_MS}, CLS <= ${CLS_MAX})`,
  });
}

stop();
console.table(rows);
process.exit(failed ? 1 : 0);
