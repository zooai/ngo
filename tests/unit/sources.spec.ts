import { readFileSync } from 'node:fs';
import { expect, test } from '@playwright/test';
import { complete, gather, MODEL_PAGE, modelsIn, papersIn, proofsIn, proposalsIn } from '../../src/config/sources';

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

test('a paper is <dir>/<dir>.tex and nothing deeper or beside it', () => {
  const entries = [
    { path: 'zoo-dao/zoo-dao.tex', type: 'blob' },
    { path: 'zoo-dao/sections/zoo-dao.tex', type: 'blob' },
    { path: 'figures/figures.png', type: 'blob' },
    { path: 'shared/zoocover.sty', type: 'blob' },
    { path: 'zoo-fhe', type: 'tree' },
    { path: 'zoo-fhe/zoo-fhe.tex', type: 'blob' },
  ];
  expect(papersIn(entries)).toEqual(['zoo-dao', 'zoo-fhe']);
});

test('a proposal is zip-<number>-<slug>.md', () => {
  const entries = ['zip-0-process.md', 'zip-12-x.md', 'zip-draft.md', 'README.md', 'zip-3.md'].map((path) => ({ path, type: 'blob' }));
  expect(proposalsIn(entries)).toEqual(['zip-0-process.md', 'zip-12-x.md']);
});

test('a model keeps its own parent, not how a quantisation was derived', () => {
  const [m] = modelsIn([
    {
      id: 'zenlm/x',
      pipeline_tag: 'text-generation',
      createdAt: '2025-01-01T00:00:00.000Z',
      tags: ['license:apache-2.0', 'base_model:quantized:Qwen/Qwen3-4B', 'base_model:Qwen/Qwen3-4B'],
    },
  ]);
  expect(m).toEqual({ id: 'zenlm/x', task: 'text-generation', license: 'apache-2.0', base: 'Qwen/Qwen3-4B', created: '2025-01-01T00:00:00.000Z' });
  expect(modelsIn([{ id: 'zenlm/y', createdAt: 'c', tags: ['base_model:gpt2'] }])[0].base).toBe('gpt2');
});

test('a source that fails, or answers with nothing, keeps the list it had', async () => {
  const had = { papers: ['a'], proposals: ['zip-1-a.md'], models: [], proofs: [{ name: 'P.lean', href: 'h' }] };
  const real = globalThis.fetch;
  globalThis.fetch = (async () => {
    throw new Error('offline');
  }) as typeof fetch;
  try {
    expect(await gather(had as never)).toEqual(had);
  } finally {
    globalThis.fetch = real;
  }
});

test('a page of models as long as the page limit is not the whole list', () => {
  const page = Array.from({ length: MODEL_PAGE }, (_, i) => ({ id: `zenlm/m${i}`, createdAt: 'c' }));
  expect(() => complete(page)).toThrow();
  expect(complete(page.slice(1))).toHaveLength(MODEL_PAGE - 1);
});
