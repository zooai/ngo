import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { GIVING, SEPARATION } from '../../src/config/foundation';

const read = (f: string) => readFileSync(f, 'utf8');

test('transparency never claims a first annual return has not come due', () => {
  // The ruling is June 2025 with a December year-end, so a return was due in
  // 2026. The page may report what the public record holds, never why.
  expect(read('src/pages/transparency/index.tsx')).not.toMatch(/no annual return has come due/i);
});

test('transparency draws its records from foundation.ts', () => {
  const page = read('src/pages/transparency/index.tsx');
  expect(page).toContain('RECORDS');
});

const DONATE = ['src/pages/donate/index.tsx', 'src/components/governance/GiveChannels.tsx'].map(read).join('\n');

test('donate page never links the coin or a token or sale URL', () => {
  expect(DONATE).not.toMatch(/\/coin|token-?sale|presale|uniswap|sponsor a node/i);
  const hrefs = [...DONATE.matchAll(/href=\{?['"`]([^'"`]+)['"`]/g)].map((m) => m[1]);
  expect(hrefs.filter((h) => /coin|token|sale|swap|dex/i.test(h))).toEqual([]);
});

test('donate page carries SEPARATION by import and the giving channels', () => {
  expect(DONATE).toMatch(/import \{[^}]*\bSEPARATION\b[^}]*\} from '@\/config\/foundation'/);
  expect(DONATE).toContain('GIVING');
  expect(SEPARATION.length).toBeGreaterThan(0);
  expect(GIVING.paypal).toMatch(/^https:\/\//);
});

test('donate page makes no claims about field work', () => {
  expect(DONATE).not.toMatch(/sanctuar|rescue|poach|sensor/i);
});

test('governance page names no Hanzo and renders SEPARATION', () => {
  const page = read('src/pages/governance/index.tsx');
  expect(page).not.toMatch(/hanzo/i);
  expect(page).toContain('SEPARATION');
});
