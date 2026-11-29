import React from 'react';
import Page, { Band, Source } from '@/components/Page';
import Away from '@/components/Away';
import PaperList from '@/components/research/PaperList';
import { AREAS } from '@/components/research/areas';
import { PUBLISHED, useCorpus } from '@/config/corpus';
import { SEPARATION } from '@/config/foundation';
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
      description='Papers, proposals, formal proofs and models published by Zoo Labs Foundation, grouped by research area.'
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
            {corpus.papers} papers are published as LaTeX source in a public repository. These are a selection, grouped by area.{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer' style={{ textDecoration: 'underline' }}>
              Browse all papers
            </a>{' '}
            at{' '}
            <a href='https://papers.zoo.ngo' target='_blank' rel='noopener noreferrer' style={{ textDecoration: 'underline' }}>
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
          intro={
            <>
              {area.intro}
              {area.id === 'protocol' && (
                <>
                  {' '}
                  {SEPARATION[1]}
                </>
              )}
            </>
          }
        >
          <PaperList papers={area.papers} />
        </Band>
      ))}

      <Band
        id='proposals'
        title='Proposals'
        intro={
          <>
            Zoo Improvement Proposals are numbered specifications, each a file in a public repository. {corpus.proposals} are published.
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
            Machine-checked proofs, as listed at proofs.zoo.ngo: Lean files and Halmos tests. This is the full list, {corpus.proofs} files. A checked proof shows that a
            stated property follows from a stated specification, and says nothing about whether the specification is the right one.
          </>
        }
      >
        <ul className='grid-cards' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {PUBLISHED.proofs.map((proof) => (
            <li key={proof.href} className='card' style={{ padding: 'var(--space-4) var(--space-6)' }}>
              <a href={proof.href} target='_blank' rel='noopener noreferrer' className='font-mono' style={{ textDecoration: 'underline', textUnderlineOffset: 3, wordBreak: 'break-word' }}>
                {proof.name}
                <span style={{ marginLeft: 4, whiteSpace: 'nowrap' }}>
                  <Away />
                </span>
              </a>
            </li>
          ))}
        </ul>
        <p className='mt-6'>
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
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
