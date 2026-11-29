import React from 'react';
import Page, { Band, Source } from '@/components/Page';
import Away from '@/components/Away';
import PaperList from '@/components/research/PaperList';
import type { Paper } from '@/components/research/areas';
import { useCorpus } from '@/config/corpus';
import { WHERE } from '@/config/sources';

/**
 * The open tools the research runs on.
 *
 * Each entry is a repository or site that exists, described from its own
 * README or content, with the licence its LICENSE file states. Nothing here
 * describes a network, a chain or a token.
 */

const GYM_PAPERS: Paper[] = [
  { paper: 'gym-training-platform', title: 'Gym: Democratizing AI Model Training Through Comprehensive Open-Source Infrastructure', about: 'The platform itself: the model architectures and training methods it supports, and how it grew from a fork of LLaMA Factory made in May 2023, as the paper tells it.' },
  { paper: 'zoo-gym-orchestrator', title: 'Hanzod: Distributed Training Orchestration for the Zoo Gym', about: 'An orchestrator that groups heterogeneous GPU nodes, schedules training jobs, checks submitted updates and aggregates checkpoints.' },
  { paper: 'zoo-gym-grpo-continuous', title: 'Continuous GRPO: Training-Free Preference Optimization for Federated Language Models', about: 'Improving a model by curating a library of strategies in its context rather than by gradient updates.' },
];

const TOOLS = [
  {
    id: 'gym',
    name: 'Gym',
    href: 'https://github.com/zooai/gym',
    label: 'github.com/zooai/gym',
    licence: 'Apache License 2.0',
    body: 'A free and open-source framework for post-training and fine-tuning large language models, per its README. The papers below describe it and the methods built on it.',
  },
  {
    id: 'docs',
    name: 'Documentation',
    href: 'https://docs.zoo.ngo',
    label: 'docs.zoo.ngo',
    licence: null,
    body: 'The documentation site: it sets out the foundation’s mission and links to the Gym, the research papers and the improvement proposals.',
  },
  {
    id: 'proofs',
    name: 'Formal proofs',
    href: 'https://github.com/zooai/proofs',
    label: 'github.com/zooai/proofs',
    licence: 'Apache License 2.0',
    body: 'Machine-checked and paper proofs for the foundation’s published designs: Lean 4 sources, TLA+ specifications and Halmos symbolic tests. proofs.zoo.ngo lists the source files.',
  },
  {
    id: 'papers',
    name: 'Papers source',
    href: 'https://github.com/zoo-apps/papers',
    label: 'github.com/zoo-apps/papers',
    licence: 'Apache License 2.0',
    body: 'Every paper as LaTeX source, one directory per paper, with the shared cover styles used to build them.',
  },
  {
    id: 'zips',
    name: 'Proposals source',
    href: 'https://github.com/zoo-apps/ZIPs',
    label: 'github.com/zoo-apps/ZIPs',
    licence: 'CC0 1.0 Universal',
    body: 'Zoo Improvement Proposals as numbered Markdown files.',
  },
];

const link = { textDecoration: 'underline', textUnderlineOffset: 3 } as const;

export default function Infrastructure() {
  const corpus = useCorpus();
  return (
    <Page
      title='Infrastructure'
      eyebrow='Open tools'
      description='The open-source tools, documentation and repositories behind the research published by Zoo Labs Foundation.'
      lede={
        <>
          The research is built and published with open tools, each in a public repository you can read. This is what each one is and the licence its
          repository states.
        </>
      }
    >
      <Band id='tools' title='Repositories and sites'>
        <ul className='grid-cards' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {TOOLS.map((t) => (
            <li key={t.id} className='card' style={{ padding: 'var(--space-6)' }}>
              <h3 className='text-lg font-bold'>{t.name}</h3>
              <p className='mt-3 text-secondary'>{t.body}</p>
              <p className='mt-3 text-sm'>
                <a href={t.href} target='_blank' rel='noopener noreferrer' style={{ ...link, wordBreak: 'break-word' }}>
                  {t.label}
                  <span style={{ marginLeft: 4, whiteSpace: 'nowrap' }}>
                    <Away />
                  </span>
                </a>
              </p>
              {t.licence && <p className='mt-1 text-sm text-secondary'>Licence: {t.licence}</p>}
            </li>
          ))}
        </ul>
      </Band>

      <Band
        id='gym'
        title='Papers about the Gym'
        intro='A selection of the papers on the training platform and the methods built on it.'
      >
        <PaperList papers={GYM_PAPERS} />
      </Band>

      <Band
        id='corpus'
        title='What the repositories hold'
        intro={
          <>
            Read from them at build time: {corpus.papers} papers, {corpus.proposals} proposals, {corpus.proofs} proof files and {corpus.models} model
            repositories. These are counts of what has been published and say nothing about use or impact. See the{' '}
            <a href='/research/' style={link}>
              research
            </a>{' '}
            and{' '}
            <a href='/models/' style={link}>
              models
            </a>{' '}
            pages.
          </>
        }
      >
        <p className='flex flex-wrap gap-4'>
          <Source href={WHERE.papers}>Papers</Source>
          <Source href={WHERE.proposals}>Proposals</Source>
          <Source href={WHERE.proofs}>Proofs</Source>
          <Source href={WHERE.models}>Models</Source>
        </p>
      </Band>
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
