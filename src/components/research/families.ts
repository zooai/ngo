/**
 * Which family a published model belongs to, read from its repository name.
 *
 * Pure and small on purpose: the models page groups by this and the unit test
 * holds it to the whole of `published.json`, so a repository that fits no rule
 * lands in the last family instead of vanishing.
 */

export type Family = { key: string; label: string };

/** In display order. The rules below name these keys. */
export const FAMILIES: Family[] = [
  { key: 'guard', label: 'Guard' },
  { key: 'retrieval', label: 'Embedding and reranking' },
  { key: 'vl', label: 'Vision-language' },
  { key: 'omni', label: 'Omni' },
  { key: 'zen1', label: 'Zen 1' },
  { key: 'zen2', label: 'Zen 2' },
  { key: 'zen3', label: 'Zen 3' },
  { key: 'zen4', label: 'Zen 4' },
  { key: 'zen5', label: 'Zen 5' },
  { key: 'zen6', label: 'Zen 6' },
  { key: 'zen7', label: 'Zen 7' },
  { key: 'zen8', label: 'Zen 8' },
  { key: 'other', label: 'Other Zen models' },
];

/** First match wins. Tested against the name after `zenlm/`, lower-cased. */
const RULES: [RegExp, string][] = [
  [/^zen-guard/, 'guard'],
  [/^zen-(embedding|reranker)/, 'retrieval'],
  [/^zen-vl/, 'vl'],
  [/^zen-omni/, 'omni'],
  [/^zen1(-|$)/, 'zen1'],
  [/^zen2(-|$)/, 'zen2'],
  [/^zen3-/, 'zen3'],
  [/^zen4(-|$)/, 'zen4'],
  [/^zen5-/, 'zen5'],
  [/^zen6(-|$)/, 'zen6'],
  [/^zen7(-|$)/, 'zen7'],
  [/^zen8(-|$)/, 'zen8'],
];

/** The key of the family a repository id (`zenlm/zen-guard-gen`) belongs to. */
export const familyOf = (id: string): string => {
  const name = id.split('/').pop()!.toLowerCase();
  return RULES.find(([rule]) => rule.test(name))?.[1] ?? 'other';
};
