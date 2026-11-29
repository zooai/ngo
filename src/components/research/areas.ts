/**
 * The research, by area: a selection of papers in zoo-apps/papers.
 *
 * Each title is the bold line of the paper's own \title, exactly as written
 * (the author and report-number line beneath it is not part of the name). Each sentence says what the paper is ABOUT, read from its
 * abstract; it does not repeat a result, and a result is never stated here as
 * a fact. A paper's id must be a directory in the corpus, which the unit test
 * checks, and the list is a selection, never a count.
 */

export type Paper = { paper: string; title: string; about: string };
export type Area = { id: string; title: string; intro: string; papers: Paper[] };

/**
 * Papers kept off this page although they are in the corpus: their abstracts
 * speak of tokens, NFTs, treasuries, airdrops, staking, mainnet deployments,
 * securities or markets, or claim funded projects or users. The unit test
 * holds them out, so a selection cannot drift back to them.
 */
export const EXCLUDED = [
  'zoo-tokenomics',
  'zoo-2025-securities-and-dao',
  'zoo-network-architecture',
  'zoo-mpc-custody',
  'zoo-dao-governance',
  'zoo-dao-research-governance',
  'zoo-desci-platform',
  'zoo-research-coordination',
  'zoo-data-commons',
  'zoo-fhe',
  'zoo-fhe-ai',
  'zoo-pq-crypto',
  'zoo-threshold-signatures',
  'zoo-zchain-zkp',
  'zoo-key-management',
  'zoo-ai-memory',
  'zoo-wildlife-tracking',
  'zoo-citizen-science',
  'zoo-carbon-credits',
  'zoo-educational-ai',
  'zoo-bitdelta-deltasoup',
  'zoo-user-owned-models',
  'zoo-ai-research-agenda',
  'zip-002-zen-reranker',
  'zip-0803-encrypted-sqlite-replication',
  'hllm-training-free-grpo',
  'zoo-gym-grpo-continuous',
  'zoo-gym-orchestrator',
  'experience-ledger-dso',
  'zoo-experience-ledger',
];

export const AREAS: Area[] = [
  {
    id: 'conservation',
    title: 'Conservation AI',
    intro: 'Papers proposing machine-learning methods for monitoring wildlife, habitat and land.',
    papers: [
      { paper: 'zoo-conservation-ai', title: 'Conservation AI: Deep Learning for Wildlife Population Monitoring and Habitat Assessment', about: 'A pipeline that identifies species in camera-trap images and estimates populations and habitat quality.' },
      { paper: 'zoo-species-classification', title: 'Few-Shot Visual Recognition for Biodiversity Monitoring', about: 'Recognising species from a handful of labelled images, using the structure of the taxonomy.' },
      { paper: 'zoo-habitat-modeling', title: 'Neural Habitat Modeling: Predicting Species Distribution Under Climate Change', about: 'A graph neural network for habitat suitability, landscape connectivity and migration corridors under climate scenarios.' },
      { paper: 'zoo-satellite-ecology', title: 'Satellite-Based Ecological Monitoring: Deep Learning for Land Use Change Detection', about: 'Detecting deforestation and habitat fragmentation from time series of satellite imagery.' },
      { paper: 'zoo-mobile-inference', title: 'Mobile Inference for Field Conservation: On-Device Species Recognition', about: 'Compressing species-recognition models to run offline on phones and field sensors.' },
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
