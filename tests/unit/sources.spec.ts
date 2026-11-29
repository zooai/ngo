import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { proofsIn } from '../../src/config/sources';

/**
 * The site said "15 formal proofs" — a number typed by hand that was meant to
 * agree with proofs.zoo.ngo, which lists 10. A typed count drifts; this pins
 * the count to the page it has to agree with.
 */
test('a proof is one source file that proofs.zoo.ngo links', () => {
  const page = readFileSync('tests/fixtures/proofs.zoo.ngo.html', 'utf8');
  const proofs = proofsIn(page);
  expect(proofs).toHaveLength(10);
  expect(proofs.every((p) => p.href.startsWith('https://github.com/zooai/proofs/blob/main/'))).toBe(true);
  expect(new Set(proofs.map((p) => p.href)).size).toBe(proofs.length);
});
