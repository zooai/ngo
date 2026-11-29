import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import published from '../../src/config/published.json';

const PAGES = ['conservation', 'education', 'impact'].map((p) => readFileSync(`src/pages/${p}/index.tsx`, 'utf8'));
const ALL = PAGES.join('\n');

/**
 * Papers whose abstracts involve tokens, NFTs, treasuries, protocol governance,
 * markets, or claims of deployments, partners or users. They stay off the
 * programme pages.
 */
const EXCLUDED = [
  'zoo-conservation-mission',
  'zoo-citizen-science',
  'zoo-carbon-credits',
  'zoo-data-commons',
  'zoo-wildlife-tracking',
  'zoo-satellite-ecology',
  'zoo-educational-ai',
  'gym-training-platform',
];

test('every paper id on the programme pages is a published paper', () => {
  const ids = PAGES.flatMap((b) => [...b.matchAll(/id:\s*'([a-z0-9-]+)'/g)].map((m) => m[1]));
  expect(ids.length).toBeGreaterThan(0);
  expect(ids.filter((id) => !published.papers.includes(id))).toEqual([]);
});

test('excluded papers never come back onto the programme pages', () => {
  expect(EXCLUDED.filter((id) => ALL.includes(id))).toEqual([]);
});

test('the programme pages never call the species pictures photographs', () => {
  expect(ALL).not.toMatch(/photograph/i);
});
