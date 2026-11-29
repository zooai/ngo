// Lighthouse (mobile preset) against a few pages; fails the build on a slow LCP or a shifting layout.
//   node scripts/lighthouse.mjs --base http://127.0.0.1:4173 [/ /research/ ...]
// Default pages: / /research/ /models/ /donate/. Chrome is Playwright's chromium.
// Each page is run 3 times (--runs N) and judged on the median. Budgets: LCP <= 2500 ms, CLS <= 0.05. JSON reports go to lighthouse/ (gitignored).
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
const given = argv.filter((a) => a.startsWith('/'));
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

/** The middle run; with an even count, the mean of the two middle runs. */
const median = (xs) => {
  const s = [...xs].sort((x, y) => x - y);
  const m = Math.floor(s.length / 2);
  return s.length % 2 ? s[m] : (s[m - 1] + s[m]) / 2;
};
const RUNS = argv.includes('--runs') ? Number(argv[argv.indexOf('--runs') + 1]) : 3;
if (!Number.isInteger(RUNS) || RUNS < 1) {
  console.error('--runs takes a positive whole number');
  process.exit(2);
}

for (const path of pages) {
  const url = base + path;
  const runs = [];
  for (let i = 0; i < RUNS; i++) {
    const run = await lighthouse(url, { port: PORT, output: 'json', logLevel: 'error', onlyCategories: ['performance'] });
    const lhr = run?.lhr;
    if (!lhr || lhr.runtimeError) {
      console.error(`${url}: ${lhr?.runtimeError?.message ?? 'no result'}`);
      break;
    }
    runs.push(lhr);
  }
  if (runs.length < RUNS) { failed = true; continue; }

  // Judge the median run by LCP; its report is the one kept and its LCP element the one named.
  const byLcp = [...runs].sort((x, y) => x.audits['largest-contentful-paint'].numericValue - y.audits['largest-contentful-paint'].numericValue);
  const mid = byLcp[Math.floor(runs.length / 2)];
  writeFileSync(join('lighthouse', `${path.replace(/\W+/g, '_').replace(/^_|_$/g, '') || 'home'}.json`), JSON.stringify(mid, null, 2));

  const lcp = median(runs.map((r) => r.audits['largest-contentful-paint'].numericValue));
  const cls = median(runs.map((r) => r.audits['cumulative-layout-shift'].numericValue));
  // Lighthouse 13 reports the LCP element inside the lcp-breakdown insight (older
  // versions had a largest-contentful-paint-element audit); read either.
  const insight = mid.audits['lcp-breakdown-insight']?.details?.items ?? [];
  const node = insight.find((i) => i.type === 'node') ?? mid.audits['largest-contentful-paint-element']?.details?.items?.[0]?.items?.[0]?.node;
  const parts = insight.find((i) => i.type === 'table')?.items?.map((p) => `${p.label} ${Math.round(p.duration)} ms`).join(', ');
  const element = node ? `${node.selector} ${node.snippet ?? ''}` : '(none reported)';
  const ok = lcp <= LCP_MAX_MS && cls <= CLS_MAX;
  if (!ok) failed = true;
  rows.push({
    page: path,
    performance: median(runs.map((r) => Math.round((r.categories.performance.score ?? 0) * 100))),
    'LCP ms (median)': Math.round(lcp),
    'LCP runs': runs.map((r) => Math.round(r.audits['largest-contentful-paint'].numericValue)).join('/'),
    'CLS (median)': Number(cls.toFixed(3)),
    result: ok ? 'pass' : `FAIL (budget LCP <= ${LCP_MAX_MS}, CLS <= ${CLS_MAX})`,
  });
  console.log(`${path} LCP element: ${element}${parts ? `\n  ${parts}` : ''}`);
}

stop();
console.table(rows);
process.exit(failed ? 1 : 0);
