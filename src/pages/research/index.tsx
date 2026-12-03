import React from 'react';
import Page, { Band, Source } from '@/components/Page';
import Away from '@/components/Away';
import PaperList from '@/components/research/PaperList';
import { AREAS } from '@/components/research/areas';
import { useCorpus } from '@/config/corpus';
import { WHERE } from '@/config/sources';

/**
 * The research, by area.
 *
 * Every paper named is a directory in zoo-apps/papers, titled as the paper
 * titles itself and described from its abstract. The lists are selections;
 * the counts come from `useCorpus()`. A result a paper reports is never stated
 * here as a fact.
 */
export default function Research() {
  const corpus = useCorpus();
  return (
    <Page
      title='Research'
      eyebrow='Open research'
      description='Open-source nonprofit research in AI, blockchain systems, cryptography, formal verification, and conservation science published by Zoo Labs Foundation.'
      lede={
        <>
          Everything below is published in the open, as source you can read. Each area lists a selection of papers, each linked to its own source, and what the
          paper is about. A paper describes a method or a design. It is not evidence that the method has been used.
        </>
      }
    >
      <Band
        title='Papers'
        intro={
          <>
            {corpus.papers} papers are published as LaTeX source in a public repository — covering artificial intelligence, blockchain consensus, post-quantum cryptography, zero-knowledge and homomorphic encryption designs, and conservation science. Below is a selection of research-only papers grouped by area.{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              Browse all papers
            </a>{' '}
            at{' '}
            <a href='https://papers.zoo.ngo' target='_blank' rel='noopener noreferrer'>
              papers.zoo.ngo
            </a>
            .
          </>
        }
      />
      {AREAS.map((area) => (
        <Band
          key={area.id}
          id={area.id}
          title={area.title}
          intro={area.intro}
        >
          <PaperList papers={area.papers} />
        </Band>
      ))}

      <Band
        id='proposals'
        title='Proposals'
        intro={
          <>
            Zoo Improvement Proposals (ZIPs) are numbered open specifications covering AI systems, blockchain architecture, cryptographic standards, data commons, and open research processes. {corpus.proposals} are published.
          </>
        }
      >
        <a href='https://zips.zoo.ngo' target='_blank' rel='noopener noreferrer' className='action'>
          Read the proposals at zips.zoo.ngo
          <Away />
        </a>
      </Band>

      <Band
        id='proofs'
        title='Formal proofs'
        intro={
          <>
            Machine-checked Lean 4 proofs and Halmos symbolic tests — covering Proof of AI consensus, Decentralized Semantic Optimization, Data Commons access, and wildlife AI models: {corpus.proofs} source files are listed at proofs.zoo.ngo. A checked proof shows that a
            stated property follows from a stated specification, and says nothing about whether the specification is the right one.
          </>
        }
      >
        <p>
          <a href='https://proofs.zoo.ngo' target='_blank' rel='noopener noreferrer' className='action'>
            See the proofs at proofs.zoo.ngo
            <Away />
          </a>
        </p>
      </Band>

      <Band id='sources' title='Where these are published'>
        <p className='text-secondary' style={{ maxWidth: '60ch' }}>
          The lists on this page are read from the repositories themselves when the site is built.
        </p>
        <p className='mt-3 flex flex-wrap gap-4'>
          <Source href={WHERE.papers}>Papers repository</Source>
          <Source href={WHERE.proposals}>Proposals repository</Source>
          <Source href={WHERE.proofs}>proofs.zoo.ngo</Source>
        </p>
      </Band>
    </Page>
  );
}
