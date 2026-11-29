import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import published from '../../src/config/published.json';

/** The programme pages name only papers that exist, and never imply field work. */
const PAGES = ['conservation', 'education', 'impact'].map((p) => readFileSync(`src/pages/${p}/index.tsx`, 'utf8'));

test('every paper id on the programme pages is a published paper', () => {
  const ids = PAGES.flatMap((b) => [...b.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]));
  expect(ids.length).toBeGreaterThan(0);
  expect(ids.filter((id) => !published.papers.includes(id))).toEqual([]);
});

test('conservation page uses no photograph of people handling animals', () => {
  expect(PAGES.join('\n')).not.toMatch(/involved\d/);
});
