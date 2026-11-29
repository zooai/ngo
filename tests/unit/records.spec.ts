import { existsSync, readdirSync, readFileSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';
import published from '../../src/config/published.json';
import { currentOf, SECTIONS } from '../../src/config/registry';

/**
 * What the site may say, held to the records it says it from.
 */

const files = (dir: string): string[] =>
  readdirSync(dir).flatMap((name) => {
    const path = join(dir, name);
    return statSync(path).isDirectory() ? files(path) : /\.(tsx?|json)$/.test(name) ? [path] : [];
  });

const SOURCE = files('src').filter((f) => !f.endsWith('published.json'));
const text = SOURCE.map((f) => [f, readFileSync(f, 'utf8')] as const);

/** A route a page file answers: src/pages/x/index.tsx is /x/. */
const routeExists = (href: string) => {
  const path = href.split(/[?#]/)[0].replace(/\/$/, '') || '/';
  if (path === '/') return true;
  return existsSync(`src/pages${path}/index.tsx`) || existsSync(`src/pages${path}.tsx`);
};

test('every paper the site names is a paper in zoo-apps/papers', () => {
  const named = new Set<string>();
  for (const [, body] of text) {
    for (const m of body.matchAll(/paper(?:Url)?\s*[:(]\s*['"]([a-z0-9-]+)['"]/g)) named.add(m[1]);
    for (const m of body.matchAll(/zoo-apps\/papers\/tree\/main\/([a-z0-9-]+)/g)) named.add(m[1]);
  }
  const missing = [...named].filter((id) => !published.papers.includes(id));
  expect(missing).toEqual([]);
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
    for (const m of body.matchAll(/href=\{?['"](\/[^'"#?]*)['"]/g)) {
      const href = m[1];
      if (/\.(pdf|png|jpg|svg|ico|xml|txt|webm|mp4)$/.test(href)) continue;
      if (!routeExists(href)) broken.push(`${file}: ${href}`);
    }
  }
  expect(broken).toEqual([]);
});

test('a page under a section marks that section as current', () => {
  expect(currentOf('/research/')?.label).toBe('Research');
  expect(currentOf('/about/')?.label).toBe('Foundation');
  expect(currentOf('/')).toBeUndefined();
});

/**
 * Things this charity must never say, however a sentence is worded. Each one
 * would misstate who owns what, or what a purchase is. The patterns are
 * deliberately broad: a false match costs a rewording, a missed one costs a
 * misled donor.
 */
const NEVER: [RegExp, string][] = [
  [/(own|owns|owned|subsidiar\w*|parent of)\b[^.]{0,40}Hanzo AI/i, 'Zoo does not own Hanzo AI Inc.'],
  [/(control|controls|manage|manages|steward|stewards)\b[^.]{0,40}(treasury|protocol)\b/i, 'Zoo does not control a network treasury or steward a protocol'],
  [/token[^.]{0,60}\b(tax[- ]exempt|tax[- ]deductible|donation)/i, 'a token is never tax-exempt or a donation'],
  [/(purchase|buy|buying)[^.]{0,40}token[^.]{0,40}(support|fund|donat)/i, 'buying a token is not supporting the charity'],
  [/guarantee[^.]{0,40}(holder|token|return)/i, 'nothing is guaranteed to token holders'],
  [/sponsor a (sensor|node)/i, 'nodes and sensors are not a donation channel'],
];

test('no page says what the foundation must never say', () => {
  const said: string[] = [];
  for (const [file, body] of text) {
    for (const [pattern, why] of NEVER) {
      const hit = body.match(pattern);
      // The separation statement names these things in order to deny them.
      if (hit && !file.endsWith('config/foundation.ts') && !file.endsWith('records.spec.ts')) said.push(`${file}: "${hit[0]}" — ${why}`);
    }
  }
  expect(said).toEqual([]);
});
