import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import published from '../../src/config/published.json';
import { AREAS, EXCLUDED } from '../../src/components/research/areas';
import { FAMILIES, familyOf } from '../../src/components/research/families';

test('familyOf groups a repository by its name', () => {
  expect(familyOf('zenlm/zen-guard-gen-8b')).toBe('guard');
  expect(familyOf('zenlm/zen-guard')).toBe('guard');
  expect(familyOf('zenlm/zen-embedding-0.6B-GGUF')).toBe('retrieval');
  expect(familyOf('zenlm/zen-reranker-8B')).toBe('retrieval');
  expect(familyOf('zenlm/zen-vl-8b-agent')).toBe('vl');
  expect(familyOf('zenlm/zen-omni-30b-thinking')).toBe('omni');
  expect(familyOf('zenlm/zen3-tts-0.6B')).toBe('zen3');
  expect(familyOf('zenlm/zen5-gguf')).toBe('zen5');
  expect(familyOf('zenlm/zen6')).toBe('zen6');
  expect(familyOf('zenlm/zen6-nano-4b-mlx')).toBe('zen6');
  expect(familyOf('zenlm/zen-eco-4b-instruct')).toBe('other');
});

test('a name is read case-insensitively and a bare name works without an organisation', () => {
  expect(familyOf('ZenLM/Zen-Guard-Stream')).toBe('guard');
  expect(familyOf('zen6-flash')).toBe('zen6');
});

test('every published model lands in a family the page shows', () => {
  const keys = new Set(FAMILIES.map((f) => f.key));
  const stray = published.models.filter((m) => !keys.has(familyOf(m.id))).map((m) => m.id);
  expect(stray).toEqual([]);
});

test('zen6 does not swallow a name that merely begins with those letters', () => {
  expect(familyOf('zenlm/zen60')).toBe('other');
});

test('every paper in a research area exists in the corpus, once', () => {
  const ids = AREAS.flatMap((a) => a.papers.map((p) => p.paper));
  expect(ids.filter((id) => !published.papers.includes(id))).toEqual([]);
  expect(new Set(ids).size).toBe(ids.length);
});

test('no page text carries a performance figure typed by hand', () => {
  const body = [
    readFileSync('src/pages/research/index.tsx', 'utf8'),
    readFileSync('src/components/research/areas.ts', 'utf8'),
    readFileSync('src/pages/infrastructure/index.tsx', 'utf8'),
    readFileSync('src/pages/models/index.tsx', 'utf8'),
  ].join('\n');
  for (const claim of [/99\.8/, /\$18\b/, /82\.7/, /87K/, /31\.87/, /94\.7/, /AIME/, /\d+x\b/i, /×/, /Hanzo/i, /LLaMA Factory/i, /million users/i]) {
    expect(body, String(claim)).not.toMatch(claim);
  }
});

test('the models page states no size, context length or benchmark', () => {
  const body = readFileSync('src/pages/models/index.tsx', 'utf8');
  expect(body).not.toMatch(/context (length|window)|parameters|benchmark score/i);
});

test('papers whose abstracts speak of tokens, NFTs, treasuries, securities or funded projects stay off the selection', () => {
  const shown = new Set([...AREAS.flatMap((a) => a.papers.map((p) => p.paper)), 'gym-training-platform']);
  expect(EXCLUDED.filter((id) => shown.has(id))).toEqual([]);
  for (const id of ['zoo-mpc-custody', 'zoo-dao-governance', 'zoo-dao-research-governance', 'zoo-tokenomics', 'zoo-2025-securities-and-dao']) {
    expect(EXCLUDED).toContain(id);
  }
  expect(readFileSync('src/pages/research/index.tsx', 'utf8')).not.toMatch(/SEPARATION|Network, token/);
});
