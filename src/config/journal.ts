/**
 * Zoo Labs Foundation Research Journal entries and canonical December 2026
 * 7-Generation (+ Zen 8) Zen lineage data.
 *
 * Every upstream backbone, release date, license, and historical experiment
 * is recorded transparently so independent researchers can audit provenance
 * across both the harmonized archival benchmark lineage and earlier
 * multi-family open-weight repositories on Hugging Face.
 */

export type JournalPost = {
  slug: string;
  author?: string;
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
  status: 'Archived baseline' | 'Active open weights' | 'Research horizon';
  license: string;
};

export type HistoricalExperiment = {
  family: string;
  examples: string;
  role: string;
};

export type UpstreamLicense = {
  scope: string;
  backbones: string;
  license: string;
  notes: string;
};

export const FEDERATION: JournalPost = {
  slug: 'federated-intelligence',
  author: 'Antje Worring',
  date: 'December 2026',
  eyebrow: 'Conservation · Federated learning',
  title: 'What can two field stations learn from each other?',
  subtitle: 'A camera trap can record an endangered animal and the trail that leads to it.',
  readingTime: '2 min read',
  summary: 'A proposal for sharing the benefit of a better wildlife classifier while keeping control of the photographs with the people who collected them.',
  tags: ['Field research', 'Federated learning', 'Privacy'],
};

export const REPLAY: JournalPost = {
  slug: 'rust-for-open-science',
  author: 'Antje Worring',
  date: 'December 2026',
  eyebrow: 'Open science · Reproducibility',
  title: 'The part of an AI experiment I want you to rerun',
  subtitle: 'Start with the answers we saved. Leave the model switched off.',
  readingTime: '2 min read',
  summary: 'What a second lab can check with a small Rust program, and why an independent run on different hardware answers a harder question.',
  tags: ['Open science', 'Rust', 'Evaluation'],
};

export const JOURNAL_POSTS: JournalPost[] = [
  FEDERATION,
  REPLAY,
  {
    slug: 'seven-generations-of-open-intelligence',
    date: 'December 2026',
    eyebrow: 'Launch thesis · Open DeAI & DeSci',
    title: 'Seven Generations of Open Intelligence: From Language to Memory and Continual Learning',
    subtitle:
      'Harmonizing the open-weight Zen model lineage (Zen 1 through Zen 7, and the Zen 8 research horizon) as reproducible public-good science.',
    readingTime: '9 min read',
    summary:
      'Zoo Labs Foundation’s December 2026 launch thesis documenting seven generations of open-weight Zen models co-created with Hanzo AI — archiving Zen 1–5 for longitudinal science, releasing Zen 6–7 active open weights, preparing Zen 8 for continual learning, and grounding every claim in 151 open papers, community-reviewed ZIPs, and 93 machine-checked Lean 4 formal proof modules.',
    tags: ['Zen Lineage', 'Open Weights', 'Reproducible Science', 'DeAI', 'Formal Verification'],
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
    license: 'Tongyi Qianwen License',
  },
  {
    generation: 'Zen 2',
    backbone: 'Qwen 2',
    released: 'Jun 2024',
    theme: 'Knowledge',
    focus: 'Multilingual intelligence, MoE & 128K context',
    releases: 'Zen 2.0',
    status: 'Archived baseline',
    license: 'Apache-2.0',
  },
  {
    generation: 'Zen 3',
    backbone: 'Qwen 2.5',
    released: 'Sep 2024',
    theme: 'Specialization',
    focus: 'Coding, mathematics & reasoning',
    releases: 'Zen 3.0, 3.1 Coder, 3.2 Math, 3.5 QwQ-32B',
    status: 'Archived baseline',
    license: 'Apache-2.0',
  },
  {
    generation: 'Zen 4',
    backbone: 'Qwen 3',
    released: 'Apr 2025',
    theme: 'Reasoning',
    focus: 'Hybrid thinking, reasoning & sparse MoE',
    releases: 'Zen 4.0, 4.1 2507, 4.2 Coder',
    status: 'Archived baseline',
    license: 'Apache-2.0',
  },
  {
    generation: 'Zen 5',
    backbone: 'Qwen 3-Next',
    released: 'Sep 2025',
    theme: 'Efficiency',
    focus: 'Hybrid attention, Gated DeltaNet & ultra-sparse MoE',
    releases: 'Zen 5.0, 5.1 Coder-Next',
    status: 'Archived baseline',
    license: 'Apache-2.0',
  },
  {
    generation: 'Zen 6',
    backbone: 'Qwen 3.5 → 3.6 → 3.8',
    released: 'Feb–Aug 2026',
    theme: 'Agency',
    focus: 'Native multimodality & autonomous agents',
    releases: 'Zen 6.0, 6.1, 6.2',
    status: 'Active open weights',
    license: 'Apache-2.0',
  },
  {
    generation: 'Zen 7',
    backbone: 'Qwen 3.8-Flash-Next → Qwen 4',
    released: 'Aug–Dec 2026',
    theme: 'Memory and neural editing',
    focus: 'Per-layer N-gram embeddings, efficient 35B-A3B MoE, native 1M context',
    releases: 'Zen 7.0 Preview, Zen 7.0',
    status: 'Active open weights',
    license: 'Apache-2.0',
  },
  {
    generation: 'Zen 8',
    backbone: 'Hanzo & Zoo Native',

    released: 'Research horizon',
    theme: 'Continual learning and recursive self-improvement',
    focus: 'First generation defined by our own learning architecture.',
    releases: 'Research horizon',
    status: 'Research horizon',
    license: 'Open research',
  },
];

export const UPSTREAM_LICENSES: UpstreamLicense[] = [
  {
    scope: 'Zen 1 (Archival baseline)',
    backbones: 'Qwen 1.5 (including MoE and CodeQwen 1.5)',
    license: 'Tongyi Qianwen License',
    notes: 'Preserved verbatim with original upstream attribution for historical reproducibility.',
  },
  {
    scope: 'Zen 2 through Zen 7',
    backbones: 'Qwen 2, Qwen 2.5, Qwen 3, Qwen 3-Next, Qwen 3.5, Qwen 3.6, Qwen 3.8, and Qwen 4',
    license: 'Apache License 2.0',
    notes: 'Permissive open-weight foundation allowing open inspection, fine-tuning, quantization, and independent replication.',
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
