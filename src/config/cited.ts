/**
 * The papers this site may cite, and nothing else.
 *
 * The papers repository is the foundation's research archive, and it holds
 * more than research: whitepapers for tokens, a DAO treasury, NFT markets,
 * securities positioning, and abstracts that report field deployments, users
 * and partners nobody has evidenced. A charity's site citing one of those
 * adopts it. So a paper is cited only when its abstract is research and only
 * research — a method, a model, an analysis — with no token, NFT, treasury,
 * chain, market, deployment, user or partner claim in it.
 *
 * It is also the one place a cited paper is described: `title` is the bold line
 * of the paper's own \title, exactly; `about` says what the paper is ABOUT,
 * from its abstract, never one of its results. Every page reads both from here,
 * and `tests/unit/records.spec.ts` fails on any paper a page names that is not
 * on it. To add one, read its abstract against the rule above.
 */
export const CITED = {
  'zoo-conservation-ai': {
    title: 'Conservation AI: Deep Learning for Wildlife Population Monitoring and Habitat Assessment',
    about: 'A pipeline that identifies species in camera-trap images and estimates populations and habitat quality.',
  },
  'zoo-species-classification': {
    title: 'Few-Shot Visual Recognition for Biodiversity Monitoring',
    about: 'Recognising species from a handful of labelled images, using the structure of the taxonomy.',
  },
  'zoo-habitat-modeling': {
    title: 'Neural Habitat Modeling: Predicting Species Distribution Under Climate Change',
    about: 'A graph neural network for habitat suitability, landscape connectivity and migration corridors under climate scenarios.',
  },
  'zoo-federated-wildlife': {
    title: 'Federated Learning for Wildlife Monitoring: Privacy-Preserving Multi-Site Analysis',
    about: 'Training one model across wildlife-monitoring sites with differential privacy, without centralising raw data.',
  },
  'zoo-hamiltonian-llm': {
    title: 'Hamiltonian Large Language Models: Energy-Based Inference for Zoo AI',
    about: 'Reformulating autoregressive language modelling with a conserved energy function that governs inference.',
  },
  'embedding-7680': {
    title: 'High-Dimensional Embedding Spaces for Semantic Search: The Case for 7680 Dimensions',
    about: 'An analysis of embedding dimensionality for semantic search, and the reranker built around one choice of it.',
  },
  'zoo-avatar-tutors': {
    title: 'Specialized Avatar Tutors: Personalized Learning with Prerequisite Scaffolding',
    about: 'Subject tutors that model what a learner already knows and sequence material by prerequisite.',
  },
} as const satisfies Record<string, { title: string; about: string }>;

export type Cited = keyof typeof CITED;

export type Paper = { paper: Cited; title: string; about: string };

/** One cited paper, ready to list. */
export const paper = (id: Cited): Paper => ({ paper: id, ...CITED[id] });
