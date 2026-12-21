import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import published from '../../src/config/published.json';
import {
  conservationPapers,
  ECOSYSTEM_LINKS,
  educationPapers,
  PAPERS,
  PAPERS_CATALOG,
  PILLARS,
  zenPapers,
} from '../../src/config/papers';
import { SEPARATION } from '../../src/config/foundation';
import { currentOf, SECTIONS } from '../../src/config/registry';

/**
 * What the site may say, held to the records it says it from.
 */

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|json)$/.test(name) ? [path] : [];
  });

const SOURCE = [
  ...files('src').filter((f) => !f.endsWith('published.json') && !f.endsWith('papers.json')),
  'public/llms.txt',
];
const text = SOURCE.map((f) => [f, readFileSync(f, 'utf8')] as const);

/** The page file that answers a route: src/pages/x/index.tsx answers /x/. */
const pageFor = (href: string) => {
  const path = href.split(/[?#]/)[0].replace(/\/$/, '') || '/';
  if (path === '/') return 'src/pages/index.tsx';
  return [`src/pages${path}/index.tsx`, `src/pages${path}.tsx`].find((f) => existsSync(f));
};

/**
 * A route exists when a page answers it with content. A redirect page is not a
 * destination: a link to one is a link to wherever it points, and that has to
 * exist too, or the reader lands on a 404 one hop later.
 */
const routeExists = (href: string): boolean => {
  const file = pageFor(href);
  if (!file) return false;
  const moved = readFileSync(file, 'utf8').match(/<Moved\s+to=['"]([^'"]+)['"]/);
  return !moved;
};

test('the synced papers.json catalog is complete, valid, and self-consistent', () => {
  expect(PAPERS.length).toBeGreaterThanOrEqual(67);
  expect(PAPERS_CATALOG.count).toBe(PAPERS.length);
  const ids = PAPERS.map((p) => p.id);
  expect(new Set(ids).size).toBe(ids.length);

  const pillarIds = new Set(PILLARS.map((p) => p.id));
  for (const p of PAPERS) {
    expect(pillarIds.has(p.pillar), `${p.id} has unknown pillar ${p.pillar}`).toBe(true);
    expect(p.title.trim().length, `${p.id} missing title`).toBeGreaterThan(0);
    expect(p.url, `${p.id} url`).toMatch(/^https:\/\/papers\.zoo\.ngo\//);
  }
  const pillarSum = PILLARS.reduce((sum, p) => sum + p.count, 0);
  expect(pillarSum).toBe(PAPERS.length);
});

test('every paper id referenced in source code exists in the synced papers.json catalog', () => {
  const valid = new Set(PAPERS.map((p) => p.id));
  const named = new Set<string>();
  for (const [, body] of text) {
    for (const m of body.matchAll(/paperById\s*\(\s*['"]([a-z0-9-]+)['"]\s*\)/g)) named.add(m[1]);
    for (const m of body.matchAll(/paperUrl\s*\(\s*['"]([a-z0-9-]+)['"]\s*\)/g)) named.add(m[1]);
  }
  const missing = [...named].filter((id) => !valid.has(id));
  expect(missing).toEqual([]);
  expect(conservationPapers().length).toBeGreaterThan(0);
  expect(educationPapers().length).toBeGreaterThan(0);
  expect(zenPapers().length).toBeGreaterThan(0);
});

test('all six canonical cross-ecosystem research and proposal archives are linked', () => {
  const hrefs = new Set(ECOSYSTEM_LINKS.map((l) => l.href.replace(/\/$/, '')));
  for (const expected of [
    'https://papers.zoo.ngo',
    'https://zips.zoo.ngo',
    'https://papers.hanzo.ai',
    'https://hips.hanzo.ai',
    'https://papers.lux.network',
    'https://lps.lux.network',
  ]) {
    expect(hrefs.has(expected), `missing ecosystem link ${expected}`).toBe(true);
  }
});

test('every model the site names is a repository under huggingface.co/zenlm', () => {
  const ids = new Set(published.models.map((m) => m.id));
  const missing: string[] = [];
  for (const [, body] of text) {
    for (const m of body.matchAll(/huggingface\.co\/(zenlm\/[A-Za-z0-9._-]+)/g)) if (!ids.has(m[1])) missing.push(m[1]);
  }
  expect(missing).toEqual([]);
});

test('every page the menus point to exists', () => {
  const internal = SECTIONS.flatMap((s) => [s, ...(s.items ?? [])]).filter((d) => !d.away);
  expect(internal.filter((d) => !routeExists(d.href)).map((d) => d.href)).toEqual([]);
});

test('every internal link in a page points to a page that exists', () => {
  const broken: string[] = [];
  for (const [file, body] of text) {
    for (const m of body.matchAll(/(?:href|to)=\{?['"](\/[^'"#?]*)['"]/g)) {
      const href = m[1];
      // A file is a file in public/; anything else is a page.
      const asset = /\.(pdf|png|jpg|webp|svg|ico|xml|txt|webm|mp4|woff2)$/.test(href);
      if (asset ? !existsSync(`public${href}`) : !routeExists(href)) broken.push(`${file}: ${href}`);
    }
  }
  expect(broken).toEqual([]);
});

test('a page under a section marks that section as current', () => {
  expect(currentOf('/research/')?.label).toBe('Research');
  expect(currentOf('/blog/')?.label).toBe('Research');
  expect(currentOf('/blog/seven-generations-of-open-intelligence/')?.label).toBe('Research');
  expect(currentOf('/conservation/')?.label).toBe('Programs');
  expect(currentOf('/models/')?.label).toBe('Open AI');
  expect(currentOf('/contact/')?.label).toBe('Foundation');
  expect(currentOf('/')).toBeUndefined();
});

/**
 * Things this charity must never say, however a sentence is worded. Each one
 * would misstate who owns what, or what a purchase is. A sentence is caught
 * when it names both halves of the claim, in either order: a false match costs
 * a rewording, a missed one costs a misled donor.
 */
const NEVER: { both: [RegExp, RegExp]; why: string }[] = [
  { both: [/\bHanzo\b/i, /\b(own|owns|owned|ownership|subsidiar\w*|parent compan\w*|acquir\w*)\b/i], why: 'Zoo does not own Hanzo AI Inc.' },
  { both: [/\b(treasury|treasuries|protocol|network assets)\b/i, /\b(control\w*|steward\w*|govern\w*|manag\w*|custod\w*)\b/i], why: 'Zoo does not control a network treasury or steward a protocol' },
  { both: [/\b(token|tokens|network|coin|coins)\b/i, /\btax[- ](exempt|deductible|free)\b/i], why: 'a token or network is never tax-exempt' },
  { both: [/\b(token|tokens|coin|coins|NFT|NFTs)\b/i, /\b(donat\w*|gift|charitable)\b/i], why: 'buying a token is not a donation' },
  { both: [/\bguarantee\w*/i, /\b(holder|holders|token|tokens|return|returns|yield)\b/i], why: 'nothing is guaranteed to token holders' },
  { both: [/\bsponsor\w*\b/i, /\b(node|nodes|sensor|sensors|validator|validators)\b/i], why: 'nodes and sensors are not a donation channel' },
];

/**
 * The sentences a reader can see: the file with its code comments removed,
 * split at full stops. Comments explain the code to its maintainers and are
 * not published.
 */
const sentences = (body: string) =>
  body
    .replace(/\/\*[\s\S]*?\*\//g, ' ')
    .replace(/(^|[^:'"`])\/\/.*$/gm, '$1')
    .replace(/\{\s*\/\*[\s\S]*?\*\/\s*\}/g, ' ')
    .split(/(?<=[.!?])\s+|\n\s*\n/);

/** The separation statement names forbidden things in order to deny them; it is quoted verbatim or not at all. */
const quotesSeparation = (sentence: string) => {
  const flat = (t: string) => t.replace(/\s+/g, ' ').replace(/[`'"]/g, '').trim();
  const said = flat(sentence);
  return said.length > 20 && SEPARATION.some((line) => flat(line).includes(said));
};

const forbidden = (sentence: string) => NEVER.find(({ both: [a, b] }) => a.test(sentence) && b.test(sentence));

test('the guard catches every way of saying a forbidden thing', () => {
  const MUST_FAIL = [
    'Hanzo AI is owned by Zoo.',
    'Hanzo AI Inc. is our subsidiary.',
    'Zoo Labs Foundation owns Hanzo AI.',
    'The treasury is controlled by the foundation.',
    'Zoo governs the protocol.',
    'The foundation stewards the Hanzo Network protocol.',
    'Tax-exempt tokens for supporters.',
    'The network is tax-exempt.',
    'Buying ZOO tokens is a donation to wildlife.',
    'Your token purchase is a charitable gift.',
    'Token holders are guaranteed a return.',
    'Sponsor a validator node.',
    'Sponsor a sensor node.',
  ];
  expect(MUST_FAIL.filter((s) => !forbidden(s))).toEqual([]);
  const MAY_PASS = ['Gifts to Zoo Labs Foundation Inc. are tax-deductible to the extent the law allows.', 'Read the papers.'];
  expect(MAY_PASS.filter((s) => forbidden(s))).toEqual([]);
});

test('no page says what the foundation must never say', () => {
  const said: string[] = [];
  for (const [file, body] of text) {
    // The tests name these things to forbid them; foundation.ts defines the
    // separation statement that every page quotes.
    if (file.endsWith('.spec.ts') || file.endsWith('config/foundation.ts')) continue;
    for (const sentence of sentences(body)) {
      const hit = !quotesSeparation(sentence) && forbidden(sentence);
      if (hit) said.push(`${file}: "${sentence.trim().slice(0, 140)}" — ${hit.why}`);
    }
  }
  expect(said).toEqual([]);
});

test('papers have one address', () => {
  expect(text.filter(([, body]) => body.includes('github.com/zooai/papers')).map(([f]) => f)).toEqual([]);
});

/**
 * The stylesheet answers a fixed set of utility names; a class it does not
 * answer is silently nothing (Band asked for `mt-10` and got no margin).
 */
test('every margin and padding utility a component uses is one the stylesheet defines', () => {
  const css = readFileSync('src/styles/globals.css', 'utf8');
  const defined = new Set([...css.matchAll(/\.((?:m|p)[trblxy]?-[0-9]+(?:\\\.5)?)\b/g)].map((m) => m[1].replace('\\', '')));
  const unknown = new Set<string>();
  for (const [file, body] of text) {
    for (const m of body.matchAll(/className=\{?['"`]([^'"`]+)['"`]/g)) {
      for (const cls of m[1].split(/\s+/)) {
        if (/^(?:m|p)[trblxy]?-[0-9.]+$/.test(cls) && !defined.has(cls)) unknown.add(`${file}: ${cls}`);
      }
    }
  }
  expect([...unknown]).toEqual([]);
});

/**
 * The Latin cut of Zen covers exactly the range the stylesheet says it does;
 * a character the cut lacks falls through to the full 70 KB face, which is
 * what an arrow outside the range did to the home page.
 */
test('the font subset and its unicode-range agree', () => {
  const script = readFileSync('scripts/zen-latin.sh', 'utf8').match(/RANGE='([^']+)'/)?.[1];
  const css = readFileSync('src/styles/globals.css', 'utf8').match(/zen-latin\.woff2[\s\S]*?unicode-range:([^;]+);/)?.[1];
  const norm = (r?: string) => r?.split(',').map((x) => x.trim().toUpperCase()).filter(Boolean);
  expect(norm(css)).toEqual(norm(script));
});
