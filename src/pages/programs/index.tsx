import React from 'react';
import Link from 'next/link';
import { Leaf, Layers, GraduationCap, Boxes } from 'lucide-react';
import Page, { Band, Source } from '@/components/Page';
import { CITED, type Cited } from '@/config/cited';
import { PUBLISHED } from '@/config/corpus';
import { paperUrl, WHERE } from '@/config/sources';

/**
 * The four programs, each a selection of what the foundation has published
 * under it. A list here is a selection, never a count; counts live on the
 * home page and come from useCorpus(). Papers are only those on CITED.
 */

const hue = (value: string) => ({ ['--hue']: value }) as React.CSSProperties;

type Item = { name: string; about: string; href: string; cta: string };

/** A cited paper, named and described as cited.ts describes it. */
const paper = (id: Cited): Item => ({
  name: CITED[id].title,
  about: CITED[id].about,
  href: paperUrl(id),
  cta: `Read the paper: ${CITED[id].title}`,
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
    items: [
      paper('zoo-conservation-ai'),
      paper('zoo-species-classification'),
      paper('zoo-habitat-modeling'),
      paper('zoo-federated-wildlife'),
    ],
  },
  {
    icon: Layers,
    hue: 'var(--blue)',
    title: 'Open intelligence',
    page: '/models',
    what: 'The Zen family of open-weight models. Each repository names its base model and licence, and the models page lists them. Two research papers are listed beside them.',
    items: [
      model('zenlm/zen-family', 'Zen family'),
      model('zenlm/zen-embedding', 'Zen embedding'),
      model('zenlm/zen-reranker', 'Zen reranker'),
      model('zenlm/zen-guard', 'Zen guard'),
      paper('zoo-hamiltonian-llm'),
      paper('embedding-7680'),
    ],
  },
  {
    icon: GraduationCap,
    hue: 'var(--pink)',
    title: 'Education',
    page: '/education',
    what: 'Blue, a beluga whale who answers questions about the ocean, and research on AI tutoring.',
    items: [
      { name: 'Blue', about: 'A beluga who answers questions about the ocean; no account is needed.', href: '/education/#blue', cta: 'Talk to Blue' },
      paper('zoo-avatar-tutors'),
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
