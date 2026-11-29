import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';

const PAGES = ['conservation', 'education', 'impact'].map((p) => readFileSync(`src/pages/${p}/index.tsx`, 'utf8'));
const ALL = PAGES.join('\n');

test('the programme pages never call the species pictures photographs', () => {
  expect(ALL).not.toMatch(/photograph/i);
});
