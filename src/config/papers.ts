import rawCatalog from './papers.json';

/**
 * Dynamic research paper catalog synchronized from the canonical Zoo papers
 * index (`scripts/sync-papers.mjs` -> `src/config/papers.json`).
 *
 * Primary source:  https://papers.zoo.ngo/papers.json
 * Fallback source: https://zoo-apps-papers.hanzo.app/papers.json
 *
 * Zero hardcoded paper arrays exist in this repository: every research pillar,
 * paper card, count, and cross-ecosystem link is derived from this catalog.
 */

export type RelatedLink = {
  label: string;
  url: string;
};

export type Paper = {
  id: string;
  title: string;
  subtitle?: string;
  abstract: string;
  pillar: string;
  zips?: string[];
  series?: string;
  pages?: number;
  pdfUrl?: string;
  latexUrl?: string;
  githubUrl?: string;
  date?: string;
  authors?: string[];
  tags?: string[];
  relatedLinks?: RelatedLink[];
  url: string;
};

export type Pillar = {
  id: string;
  label: string;
  count: number;
};

export type PaperCatalog = {
  schemaVersion: string;
  generatedAt: string;
  site: {
    name: string;
    url: string;
    repository: string;
    organization: string;
    website: string;
  };
  ecosystem: {
    zips: string;
    proofs: string;
    hanzoPapers: string;
    hanzoHips: string;
    luxPapers: string;
    luxLps: string;
  };
  pillars: Pillar[];
  count: number;
  papers: Paper[];
};

export type EcosystemLink = {
  id: string;
  label: string;
  host: string;
  detail: string;
  href: string;
};

export const PAPERS_CATALOG = rawCatalog as PaperCatalog;

/** All papers from the canonical papers.json index. */
export const PAPERS: Paper[] = PAPERS_CATALOG.papers;

/** All research pillars in canonical display order. */
export const PILLARS: Pillar[] = PAPERS_CATALOG.pillars;

/** Canonical cross-ecosystem research and standards endpoints. */
export const ECOSYSTEM = {
  papers: PAPERS_CATALOG.site.url,
  zips: PAPERS_CATALOG.ecosystem.zips,
  proofs: PAPERS_CATALOG.ecosystem.proofs,
  hanzoPapers: PAPERS_CATALOG.ecosystem.hanzoPapers,
  hanzoHips: PAPERS_CATALOG.ecosystem.hanzoHips,
  luxPapers: PAPERS_CATALOG.ecosystem.luxPapers,
  luxLps: PAPERS_CATALOG.ecosystem.luxLps,
} as const;

export const ECOSYSTEM_LINKS: EcosystemLink[] = [
  {
    id: 'zoo-papers',
    label: 'papers.zoo.ngo',
    host: 'papers.zoo.ngo',
    detail: `Zoo Research Papers (${PAPERS.length})`,
    href: ECOSYSTEM.papers,
  },
  {
    id: 'zoo-zips',
    label: 'zips.zoo.ngo',
    host: 'zips.zoo.ngo',
    detail: 'Zoo Improvement Proposals (ZIPs)',
    href: ECOSYSTEM.zips,
  },
  {
    id: 'hanzo-papers',
    label: 'papers.hanzo.ai',
    host: 'papers.hanzo.ai',
    detail: 'Hanzo Research Papers',
    href: ECOSYSTEM.hanzoPapers,
  },
  {
    id: 'hanzo-hips',
    label: 'hips.hanzo.ai',
    host: 'hips.hanzo.ai',
    detail: 'Hanzo Improvement Proposals (HIPs)',
    href: ECOSYSTEM.hanzoHips,
  },
  {
    id: 'lux-papers',
    label: 'papers.lux.network',
    host: 'papers.lux.network',
    detail: 'Lux Research Papers',
    href: ECOSYSTEM.luxPapers,
  },
  {
    id: 'lux-lps',
    label: 'lps.lux.network',
    host: 'lps.lux.network',
    detail: 'Lux Proposals (LPs)',
    href: ECOSYSTEM.luxLps,
  },
];

/** Canonical web page URL for a paper on papers.zoo.ngo. */
export const paperHref = (paper: Paper): string =>
  paper.url || `${ECOSYSTEM.papers.replace(/\/$/, '')}/${paper.id}/`;

/** Absolute PDF URL resolved against papers.zoo.ngo when relative. */
export const paperPdfHref = (paper: Paper): string | undefined => {
  if (!paper.pdfUrl) return undefined;
  if (/^https?:\/\//.test(paper.pdfUrl)) return paper.pdfUrl;
  return `${ECOSYSTEM.papers.replace(/\/$/, '')}${paper.pdfUrl.startsWith('/') ? '' : '/'}${paper.pdfUrl}`;
};

/** Concise display summary derived from a paper's subtitle or abstract. */
export const paperSummary = (paper: Paper, maxChars = 220): string => {
  const raw = (paper.subtitle?.trim() || paper.abstract || '').replace(/\s+/g, ' ').trim();
  if (raw.length <= maxChars) return raw;
  const cut = raw.slice(0, maxChars);
  const lastSpace = cut.lastIndexOf(' ');
  return `${(lastSpace > 120 ? cut.slice(0, lastSpace) : cut).replace(/[.,;:\s-]+$/, '')}…`;
};

/** Look up a paper dynamically by ID. */
export const paperById = (id: string): Paper | undefined => PAPERS.find((p) => p.id === id);

/** Papers belonging to a canonical pillar ID. */
export const papersByPillar = (pillarId: string): Paper[] => PAPERS.filter((p) => p.pillar === pillarId);

/** Papers belonging to a series label. */
export const papersBySeries = (series: string): Paper[] =>
  PAPERS.filter((p) => (p.series ?? '').toLowerCase() === series.toLowerCase());

/** Conservation science and wildlife monitoring papers, derived dynamically. */
export const conservationPapers = (): Paper[] =>
  papersBySeries('Conservation AI').filter(
    (p) => !/\b(bond|carbon|token|nft|dex)\b/i.test(`${p.id} ${p.title}`)
  );

/** Education and citizen-science papers, derived dynamically. */
export const educationPapers = (): Paper[] =>
  PAPERS.filter(
    (p) =>
      p.pillar === 'conservation-dao' &&
      /\b(education|educational|citizen science|learning|tutor)\b/i.test(
        [p.title, p.subtitle ?? '', ...(p.tags ?? [])].join(' ')
      )
  );

/** ZenLM and foundation model papers, derived dynamically. */
export const zenPapers = (): Paper[] => papersByPillar('zen-models');
