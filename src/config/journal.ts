/** The archival comparison pairs questions with contemporary Qwen research.
 * Dates describe the reference models. Individual Zen model cards record their actual origins. */
export type JournalPost = {
  slug: string;
  href: string;
  date: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  readingTime: string;
  summary: string;
  tags: string[];
};

export type ZenGeneration = {
  generation: string;
  backbone: string;
  released: string;
  theme: string;
  focus: string;
  releases: string;
  status: 'Archived baseline' | 'Reference family' | 'Research horizon';
};

export type HistoricalExperiment = {
  family: string;
  examples: string;
  role: string;
};

export const JOURNAL_POSTS: JournalPost[] = [
  {
    slug: 'seven-generations-of-open-intelligence',
    href: '/blog/seven-generations-of-open-intelligence',
    date: 'December 2026',
    eyebrow: 'Zen field guide',
    title: 'Are the whales coming back?',
    subtitle: 'Seven generations of Zen and the question we’re asking with Zen 8.',
    readingTime: '10 min read',
    summary:
      'A school wants to know why a recorder heard twice as many whale calls. Try eight experiments with the field team, from changing the denominator to testing whether a model can improve how it learns.',
    tags: ['Zen', 'Conservation', 'Open research', 'Learning curves'],
  },
];

export const ZEN_GENERATIONS: ZenGeneration[] = [
  {
    generation: 'Zen 1',
    backbone: 'Qwen 1.5',
    released: 'Feb 2024',
    theme: 'Language',
    focus: 'Foundation models & conversational intelligence',
    releases: 'Zen 1.0, 1.1 MoE, 1.2 CodeQwen 1.5',
    status: 'Archived baseline',
  },
  {
    generation: 'Zen 2',
    backbone: 'Qwen 2',
    released: 'Jun 2024',
    theme: 'Knowledge',
    focus: 'Multilingual intelligence, MoE & 128K context',
    releases: 'Zen 2.0',
    status: 'Archived baseline',
  },
  {
    generation: 'Zen 3',
    backbone: 'Qwen 2.5',
    released: 'Sep 2024',
    theme: 'Specialization',
    focus: 'Coding, mathematics & reasoning',
    releases: 'Zen 3.0, 3.1 Coder, 3.2 Math, 3.5 QwQ-32B',
    status: 'Archived baseline',
  },
  {
    generation: 'Zen 4',
    backbone: 'Qwen 3',
    released: 'Apr 2025',
    theme: 'Reasoning',
    focus: 'Hybrid thinking, reasoning & sparse MoE',
    releases: 'Zen 4.0, 4.1 2507, 4.2 Coder',
    status: 'Archived baseline',
  },
  {
    generation: 'Zen 5',
    backbone: 'Qwen 3-Next',
    released: 'Sep 2025',
    theme: 'Efficiency',
    focus: 'Hybrid attention, Gated DeltaNet & ultra-sparse MoE',
    releases: 'Zen 5.0, 5.1 Coder-Next',
    status: 'Archived baseline',
  },
  {
    generation: 'Zen 6',
    backbone: 'Qwen 3.5 → 3.6 → 3.8',
    released: 'Feb–Aug 2026',
    theme: 'Agency',
    focus: 'Native multimodality & autonomous agents',
    releases: 'Zen 6.0, 6.1, 6.2',
    status: 'Reference family',
  },
  {
    generation: 'Zen 7',
    backbone: 'Qwen 3.8-Flash-Next → Qwen 4',
    released: 'Aug–Dec 2026',
    theme: 'Memory and neural editing',
    focus: 'Per-layer N-gram embeddings, efficient 35B-A3B MoE, native 1M context',
    releases: 'Zen 7.0 Preview, Zen 7.0',
    status: 'Reference family',
  },
  {
    generation: 'Zen 8',
    backbone: 'Neural Mixture of Experts',
    released: 'Research horizon',
    theme: 'Continual learning and recursive self-improvement',
    focus: 'A proposed test of how quickly a model learns to learn.',
    releases: 'Research preview',
    status: 'Research horizon',
  },
];

export const HISTORICAL_EXPERIMENTS: HistoricalExperiment[] = [
  {
    family: 'IBM Granite',
    examples: 'granite-guardian-3.2-5b (early safety guard experiments)',
    role: 'Evaluated for generative and streaming safety classification alongside Zen Guard.',
  },
  {
    family: 'FLUX & SSD-1B',
    examples: 'FLUX.1-schnell, Segmind SSD-1B',
    role: 'Explored fast open-weight image synthesis in early multimodal Zen 3 image repositories.',
  },
  {
    family: 'GLM-4.7-Flash',
    examples: 'Early flash-tier language experiments',
    role: 'Benchmarked for low-latency edge and reasoning comparisons prior to the harmonized Qwen-backbone timeline.',
  },
  {
    family: 'DeepSeek-V4 & MiniMax-M2.5',
    examples: 'DeepSeek-V4-Pro, DeepSeek-V4-Flash, MiniMax-M2.5',
    role: 'Studied in earlier Zen 5 GGUF experiments (with MIT and respective upstream licenses preserved on each Hugging Face model card).',
  },
];
