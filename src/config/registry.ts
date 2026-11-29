import { CORPUS } from '@/config/corpus';

/**
 * Where the site points.
 *
 * The header and the footer both read this file, so a destination is added,
 * renamed or retired in exactly one place and the two can never disagree about
 * what the site contains. Nothing here decides how a link is DRAWN — that is
 * the header's and the footer's business.
 *
 * The one structural rule: a section with `items` has a menu, and the header
 * draws a chevron because it has one. A section without items is a plain link.
 * There is no separate "show a chevron" flag to get out of step with reality.
 *
 * The two counts below are the only ones on the site that do not refresh after
 * the page loads: this is a plain array of strings, read once when the module
 * loads, so the menu states what the build counted while a page states what the
 * sources say now. They differ only when a source has moved since the build.
 */

export type Dest = {
  label: string;
  href: string;
  /** Off site: opened in a new tab and drawn with the outward arrow. */
  away?: boolean;
  /** One line under the label, in a header menu. */
  note?: string;
};

export type Section = Dest & { items?: Dest[] };

/**
 * Eight groups, each the home of the routes under it. A route belongs to one
 * group. Routes a group would hold but that have no record to stand on — a
 * board roster, annual reports, a grants programme — are absent rather than
 * empty; /transparency says which records are still to come.
 */
export const SECTIONS: Section[] = [
  {
    label: 'Research',
    href: '/research',
    items: [
      { label: 'Research areas', href: '/research', note: 'What the papers are about, by area' },
      {
        label: `Papers (${CORPUS.papers})`,
        href: 'https://papers.zoo.ngo',
        away: true,
        note: 'Every paper, readable as PDF',
      },
      {
        label: `Proofs (${CORPUS.proofs})`,
        href: 'https://proofs.zoo.ngo',
        away: true,
        note: 'Machine-checked, with source',
      },
    ],
  },
  {
    label: 'Open AI',
    href: '/models',
    items: [
      { label: 'Zen models', href: '/models', note: 'Open weights, by family and licence' },
      {
        label: 'On Hugging Face',
        href: 'https://huggingface.co/zenlm',
        away: true,
        note: `${CORPUS.models} model repositories`,
      },
    ],
  },
  {
    label: 'Programs',
    href: '/programs',
    items: [
      { label: 'Conservation science', href: '/conservation', note: 'AI for monitoring and protecting wildlife' },
      { label: 'Education', href: '/education', note: 'Blue, and learning with open models' },
      { label: 'Open infrastructure', href: '/infrastructure', note: 'The tools the research runs on' },
    ],
  },
  { label: 'Impact', href: '/impact' },
  {
    label: 'Governance',
    href: '/governance',
    items: [
      { label: 'How the foundation is governed', href: '/governance', note: 'Status, decisions and boundaries' },
      {
        label: `Proposals (${CORPUS.proposals})`,
        href: 'https://zips.zoo.ngo',
        away: true,
        note: 'How a change is argued, and recorded',
      },
    ],
  },
  { label: 'Transparency', href: '/transparency' },
  {
    label: 'Foundation',
    href: '/about',
    items: [
      { label: 'About', href: '/about', note: 'Who we are and why we exist' },
      { label: 'Contact', href: '/contact', note: 'Reach the right desk' },
    ],
  },
  {
    label: 'Participate',
    href: '/donate',
    items: [
      { label: 'Donate', href: '/donate', note: 'Tax-deductible gifts to the foundation' },
      {
        label: 'Contribute code and research',
        href: 'https://github.com/zooai',
        away: true,
        note: 'Everything we publish takes pull requests',
      },
      {
        label: 'Write a proposal',
        href: 'https://zips.zoo.ngo',
        away: true,
        note: 'Argue a change in the open',
      },
    ],
  },
];

/**
 * The section whose pages we are on: the one whose own page, or one of whose
 * menu pages, the path is under. Home belongs to no section.
 */
export function currentOf(path: string): Section | undefined {
  const under = (href: string) => {
    const root = href.split('#')[0];
    return root.startsWith('/') && root !== '/' && path.startsWith(root);
  };
  return SECTIONS.find((s) => under(s.href) || s.items?.some((i) => !i.away && under(i.href)));
}

/** The lab. A wordmark, so it keeps its own capitals wherever it is drawn. */
export const LABS: Dest = { label: 'LABS', href: 'https://zoolabs.io', away: true };

/**
 * A charity that takes money has to keep these reachable from every page, so
 * they sit beside the copyright rather than in the link row.
 */
export const LEGAL: Dest[] = [{ label: 'Terms and privacy', href: '/terms' }];

/** Named here, drawn by the footer — which mark stands for which is its call. */
export const SOCIAL: Dest[] = [
  { label: 'GitHub', href: 'https://github.com/zooai', away: true },
  { label: 'X', href: 'https://twitter.com/zoo_labs', away: true },
  { label: 'Email', href: 'mailto:hello@zoo.ngo' },
];
