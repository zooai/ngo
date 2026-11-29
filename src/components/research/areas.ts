/**
 * The research, by area: a selection of papers in zoo-apps/papers.
 *
 * Titles and descriptions are written once, in src/config/cited.ts; this file
 * only groups them. The list is a selection, never a count.
 */
import { paper, type Paper } from '@/config/cited';

export type { Paper };
export type Area = { id: string; title: string; intro: string; papers: Paper[] };

export const AREAS: Area[] = [
  {
    id: 'conservation',
    title: 'Conservation AI',
    intro: 'Papers proposing machine-learning methods for monitoring wildlife and habitat.',
    papers: [
      paper('zoo-conservation-ai'),
      paper('zoo-species-classification'),
      paper('zoo-habitat-modeling'),
      paper('zoo-federated-wildlife'),
    ],
  },
  {
    id: 'learning',
    title: 'Learning, models and education',
    intro: 'Papers proposing ways to build language models and to teach with them.',
    papers: [
      paper('zoo-hamiltonian-llm'),
      paper('embedding-7680'),
      paper('zoo-avatar-tutors'),
    ],
  },
];

/** One paper by id, from the areas above: the one place a paper's title and description are written. */
export function paper(id: Cited): Paper {
  const found = AREAS.flatMap((a) => a.papers).find((p) => p.paper === id);
  if (!found) throw new Error(`${id} is citable but not described in AREAS`);
  return found;
}
