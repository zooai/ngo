import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import Away from '@/components/Away';
import { useCorpus } from '@/config/corpus';
import { WHERE } from '@/config/sources';

/**
 * The open tools the research runs on.
 *
 * Each entry is a repository or site that exists, described from its own
 * README or content, with the licence its LICENSE file states. Nothing here
 * describes a network, a chain or a token.
 */

const TOOLS = [
  {
    id: 'gym',
    name: 'Gym',
    href: 'https://github.com/zooai/gym',
    label: 'github.com/zooai/gym',
    licence: 'Apache License 2.0',
    body: 'A free and open-source framework for post-training and fine-tuning large language models, per its README.',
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
    id: 'models',
    name: 'Open-weight models',
    href: 'https://huggingface.co/zenlm',
    label: 'huggingface.co/zenlm',
    licence: 'Stated on each model repository',
    body: 'Model repositories on Hugging Face, many derived from open base models. The models page lists each with its task, licence and base.',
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
    body: 'Numbered Zoo Improvement Proposals (ZIPs) as open Markdown specifications covering AI, blockchain systems, cryptography, and public-goods standards.',
  },
];


export default function Infrastructure() {
  const corpus = useCorpus();
  return (
    <Page
      title='Infrastructure'
      eyebrow='Open tools'
      description='Open-source AI training frameworks, formal verification proofs, cryptography and blockchain specifications, and public repositories published by Zoo Labs Foundation.'
      lede={
        <>
          The research is built and published with open tools, each in a public repository you can read. This is what each one is and the licence its
          repository states.
        </>
      }
    >
      <Band id='tools' title='Repositories'>
        <ul className='grid-cards' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {TOOLS.map((t) => (
            <li key={t.id} className='card' style={{ padding: 'var(--space-6)' }}>
              <h3 className='text-lg font-bold'>{t.name}</h3>
              <p className='mt-3 text-secondary'>{t.body}</p>
              <p className='mt-3 text-sm'>
                <a href={t.href} target='_blank' rel='noopener noreferrer' style={{ wordBreak: 'break-word' }}>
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
        id='corpus'
        title='What the repositories hold'
        intro={
          <>
            Read from them at build time: {corpus.papers} papers, {corpus.proposals} proposals, {corpus.proofs} proof files and {corpus.models} model
            repositories. These are counts of what has been published and say nothing about use or impact. See the{' '}
            <Link href='/research'>
              research
            </Link>{' '}
            and{' '}
            <Link href='/models'>
              models
            </Link>{' '}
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
    </Page>
  );
}
