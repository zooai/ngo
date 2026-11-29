import React from 'react';
import Link from 'next/link';
import { Leaf, Layers, GraduationCap, Boxes } from 'lucide-react';
import Page, { Band, Source } from '@/components/Page';
import { PUBLISHED } from '@/config/corpus';
import { paperUrl, WHERE } from '@/config/sources';

/**
 * The four programs, each a selection of what the foundation has published
 * under it. A list here is a selection, never a count; counts live on the
 * home page and come from useCorpus().
 */

const hue = (value: string) => ({ ['--hue']: value }) as React.CSSProperties;

type Item = { name: string; about: string; href: string };

const paper = (id: string, name: string, about: string): Item => ({ name, about, href: paperUrl(id) });

/** A model's own Hugging Face record says what it does and under which licence. */
const model = (id: string, name: string): Item => {
  const m = PUBLISHED.models.find((x) => x.id === id);
  const facts = [m?.task, m?.license && `licence ${m.license}`].filter(Boolean).join(', ');
  return {
    name,
    about: facts ? `Open weights on Hugging Face (${facts}).` : 'Open weights on Hugging Face.',
    href: `https://huggingface.co/${id}`,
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
      paper('zoo-conservation-ai', 'Conservation AI', 'Deep learning for wildlife population monitoring and habitat assessment from camera-trap imagery.'),
      paper('zoo-species-classification', 'Species classification', 'Few-shot, taxonomy-aware recognition of species for ecological monitoring.'),
      paper('zoo-habitat-modeling', 'Habitat modelling', 'A graph neural network framework for species distribution under projected climate scenarios.'),
      paper('zoo-federated-wildlife', 'Federated wildlife monitoring', 'Training shared models across monitoring sites without sharing raw sensor data.'),
      paper('zoo-citizen-science', 'Citizen science', 'A platform design for improving the quality of volunteer biodiversity observations.'),
    ],
  },
  {
    icon: Layers,
    hue: 'var(--blue)',
    title: 'Open intelligence',
    page: '/models',
    what: 'The Zen family of open-weight models, and the research on model architecture and training behind them.',
    items: [
      model('zenlm/zen-family', 'Zen family'),
      model('zenlm/zen-embedding', 'Zen embedding'),
      model('zenlm/zen-reranker', 'Zen reranker'),
      model('zenlm/zen-guard', 'Zen guard'),
      paper('zoo-hamiltonian-llm', 'Hamiltonian language models', 'Energy-based reformulation of autoregressive language modelling.'),
      paper('hllm-training-free-grpo', 'Training-free GRPO', 'Improving a frozen model by curating experience in its context rather than updating its parameters.'),
    ],
  },
  {
    icon: GraduationCap,
    hue: 'var(--pink)',
    title: 'Education',
    page: '/education',
    what: 'Adaptive learning and tutoring systems, with conservation as the subject matter.',
    items: [
      paper('zoo-educational-ai', 'Educational AI for conservation', 'An adaptive learning system for conservation education across learner populations.'),
      paper('zoo-avatar-tutors', 'Avatar tutors', 'Domain-specialised AI tutors with prerequisite-aware scaffolding.'),
      paper('zoo-foundation-mission', 'Foundation mission statement', 'Names educational AI as one of the three research pillars.'),
    ],
  },
  {
    icon: Boxes,
    hue: 'var(--night)',
    title: 'Open infrastructure',
    page: '/infrastructure',
    what: 'The tools other researchers can build on: a training platform, open data, and machine-checked proofs.',
    items: [
      paper('gym-training-platform', 'Gym', 'An open-source model-training platform; the paper describes its design.'),
      { name: 'Gym source code', about: 'The repository for the training platform.', href: 'https://github.com/zooai/gym' },
      paper('zoo-data-commons', 'Data Commons', 'A repository design for open biodiversity datasets with recorded provenance.'),
      { name: 'Proofs', about: 'Machine-checked proofs, listed at proofs.zoo.ngo and kept in github.com/zooai/proofs.', href: WHERE.proofs },
    ],
  },
];

export default function Programs() {
  return (
    <Page
      title='Programs'
      eyebrow='What we publish'
      description='The four programs of Zoo Labs Foundation: conservation science, open intelligence, education and open infrastructure, with the papers, models and code in each.'
      lede="The foundation's work falls into four programs. Each band below names a selection of what is published under it, linked to where it is published, and a page for the program as a whole."
    >
      {PROGRAMS.map(({ icon: Icon, ...p }) => (
        <Band key={p.title} title={p.title} intro={p.what}>
          <div className='grid-cards' style={{ ...hue(p.hue), marginTop: 'var(--space-6)' }}>
            {p.items.map((it) => (
              <article key={it.name} className='card p-6 flex flex-col' style={{ background: '#ffffff' }}>
                <span className='disc'>
                  <Icon size={20} strokeWidth={1.75} aria-hidden />
                </span>
                <h3 className='mt-5 text-lg font-semibold'>{it.name}</h3>
                <p className='mt-3 text-secondary flex-1'>{it.about}</p>
                <div className='mt-4'>
                  <Source href={it.href}>{`Open ${it.name}`}</Source>
                </div>
              </article>
            ))}
          </div>
          <Link href={p.page} className='action mt-8' style={hue(p.hue)}>
            {p.title} program
          </Link>
        </Band>
      ))}
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
