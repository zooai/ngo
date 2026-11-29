/**
 * The research, by area: a selection of papers in zoo-apps/papers.
 *
 * Each title is the bold line of the paper's own \title, exactly as written
 * (the author and report-number line beneath it is not part of the name). Each sentence says what the paper is ABOUT, read from its
 * abstract; it does not repeat a result, and a result is never stated here as
 * a fact. A paper's id must be a directory in the corpus, which the unit test
 * checks, and the list is a selection, never a count.
 */
import type { Cited } from '@/config/cited';

export type Paper = { paper: Cited; title: string; about: string };
export type Area = { id: string; title: string; intro: string; papers: Paper[] };

export const AREAS: Area[] = [
  {
    id: 'conservation',
    title: 'Conservation AI',
    intro: 'Papers proposing machine-learning methods for monitoring wildlife, habitat and land.',
    papers: [
      { paper: 'zoo-conservation-ai', title: 'Conservation AI: Deep Learning for Wildlife Population Monitoring and Habitat Assessment', about: 'A pipeline that identifies species in camera-trap images and estimates populations and habitat quality.' },
      { paper: 'zoo-species-classification', title: 'Few-Shot Visual Recognition for Biodiversity Monitoring', about: 'Recognising species from a handful of labelled images, using the structure of the taxonomy.' },
      { paper: 'zoo-habitat-modeling', title: 'Neural Habitat Modeling: Predicting Species Distribution Under Climate Change', about: 'A graph neural network for habitat suitability, landscape connectivity and migration corridors under climate scenarios.' },
      { paper: 'zoo-federated-wildlife', title: 'Federated Learning for Wildlife Monitoring: Privacy-Preserving Multi-Site Analysis', about: 'Training one model across wildlife-monitoring sites with differential privacy, without centralising raw data.' },
    ],
  },
  {
    id: 'learning',
    title: 'Learning, models and education',
    intro: 'Papers proposing ways to build language models and to teach with them.',
    papers: [
      { paper: 'zoo-hamiltonian-llm', title: 'Hamiltonian Large Language Models: Energy-Based Inference for Zoo AI', about: 'Reformulating autoregressive language modelling with a conserved energy function that governs inference.' },
      { paper: 'embedding-7680', title: 'High-Dimensional Embedding Spaces for Semantic Search: The Case for 7680 Dimensions', about: 'An analysis of embedding dimensionality for semantic search, and the reranker built around one choice of it.' },
      { paper: 'zoo-avatar-tutors', title: 'Specialized Avatar Tutors: Personalized Learning with Prerequisite Scaffolding', about: 'Subject tutors that model what a learner already knows and sequence material by prerequisite.' },
    ],
  },
];

/** One paper by id, from the areas above: the one place a paper's title and description are written. */
export function paper(id: Cited): Paper {
  const found = AREAS.flatMap((a) => a.papers).find((p) => p.paper === id);
  if (!found) throw new Error(`${id} is citable but not described in AREAS`);
  return found;
}
