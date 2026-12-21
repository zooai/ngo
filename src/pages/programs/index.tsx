import React from 'react';
import Link from 'next/link';
import { Leaf, Layers, GraduationCap, Boxes } from 'lucide-react';
import Page, { Band, Source } from '@/components/Page';
import { PUBLISHED } from '@/config/corpus';
import {
  conservationPapers,
  educationPapers,
  paperHref,
  paperSummary,
  zenPapers,
  type Paper,
} from '@/config/papers';
import { WHERE } from '@/config/sources';

/**
 * The four programs, each a dynamic selection of what the foundation has
 * published under it. Papers come from the synced `papers.json` catalog and
 * models come from `published.json`.
 */

const hue = (value: string) => ({ ['--hue']: value }) as React.CSSProperties;

type Item = { name: string; about: string; href: string; cta: string };

/** A paper card derived dynamically from `papers.json`. */
const paperItem = (p: Paper): Item => ({
  name: p.title,
  about: paperSummary(p, 180),
  href: paperHref(p),
  cta: `Read the paper: ${p.title}`,
});

/** A model's own Hugging Face record says what it does and under which licence. */
const model = (id: string, name: string): Item => {
  const m = PUBLISHED.models.find((x) => x.id === id);
  if (!m) throw new Error(`${id} is not under huggingface.co/zenlm`);
  const facts = [m.task, m.license && `licence ${m.license}`].filter(Boolean).join(', ');
  return {
    name,
    about: facts ? `Open weights on Hugging Face (${facts}).` : 'Open weights on Hugging Face.',
    href: `https://huggingface.co/${id}`,
    cta: `Open ${name} on Hugging Face`,
  };
};

const PROGRAMS: {
  icon: typeof Leaf;
  hue: string;
  title: string;
  page: string;
  what: string;
  items: Item[];
}[] = [
  {
    icon: Leaf,
    hue: 'var(--green)',
    title: 'Conservation science',
    page: '/conservation',
    what: 'Machine-learning methods for monitoring wildlife and habitats, written up as open papers.',
    items: conservationPapers().slice(0, 4).map(paperItem),
  },
  {
    icon: Layers,
    hue: 'var(--blue)',
    title: 'Open intelligence',
    page: '/models',
    what: 'The Zen family of open-weight models and research papers. Each repository names its base model and licence, and the models page lists them alongside the ZenLM paper series.',
    items: [
      model('zenlm/zen-family', 'Zen family'),
      model('zenlm/zen-embedding', 'Zen embedding'),
      model('zenlm/zen-reranker', 'Zen reranker'),
      model('zenlm/zen-guard', 'Zen guard'),
      ...zenPapers().slice(0, 2).map(paperItem),
    ],
  },
  {
    icon: GraduationCap,
    hue: 'var(--pink)',
    title: 'Education',
    page: '/education',
    what: 'Blue, a beluga whale who answers questions about the ocean, and research on educational AI and citizen science.',
    items: [
      { name: 'Blue', about: 'A beluga who answers questions about the ocean; no account is needed.', href: '/education/#blue', cta: 'Talk to Blue' },
      ...educationPapers().slice(0, 2).map(paperItem),
    ],
  },
  {
    icon: Boxes,
    hue: 'var(--night)',
    title: 'Open infrastructure',
    page: '/infrastructure',
    what: 'Open tools and specifications other researchers can build on: a training platform, machine-checked Lean 4 and Halmos proofs, and numbered ZIPs across blockchain, AI, and cryptography.',
    items: [
      { name: 'Gym', about: 'The repository for the open-source model-training platform.', href: 'https://github.com/zooai/gym', cta: 'Open the Gym repository' },
      { name: 'Proofs', about: 'Machine-checked proofs, listed at proofs.zoo.ngo and kept in github.com/zooai/proofs.', href: WHERE.proofs, cta: 'Open proofs.zoo.ngo' },
      { name: 'Proposals (ZIPs)', about: 'Numbered open specifications for AI, consensus, cryptography, and data commons.', href: WHERE.proposals, cta: 'Open zips.zoo.ngo' },
    ],
  },
];

export default function Programs() {
  return (
    <Page
      title='Programs'
      eyebrow='What we publish'
      description='The programs of Zoo Labs Foundation: open AI models, blockchain and cryptography research, formal verification infrastructure, conservation science, and education.'
      lede="The foundation's work falls into four programs. Each band below names a selection of what is published under it, linked to where it is published, and a page for the program as a whole."
    >
      {PROGRAMS.map(({ icon: Icon, ...p }) => (
        <Band key={p.title} title={p.title} intro={p.what}>
          <div className='grid-cards' style={hue(p.hue)}>
            {p.items.map((it) => (
              <article key={it.name} className='card p-6 flex flex-col' style={{ background: '#ffffff' }}>
                <span className='disc'>
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className='mt-5 text-lg font-semibold'>{it.name}</h3>
                <p className='mt-3 text-secondary flex-1'>{it.about}</p>
                <p className='mt-4'>
                  {it.href.startsWith('/') ? (
                    <Link href={it.href} className='text-sm' style={{ color: 'var(--text-secondary)' }}>
                      {it.cta}
                    </Link>
                  ) : (
                    <Source href={it.href}>{it.cta}</Source>
                  )}
                </p>
              </article>
            ))}
          </div>
          <Link href={p.page} className='action mt-8' style={hue(p.hue)}>
            {`More on ${p.title.toLowerCase()}`}
          </Link>
        </Band>
      ))}
    </Page>
  );
}
