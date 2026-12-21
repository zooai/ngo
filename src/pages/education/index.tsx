import React from 'react';
import Link from 'next/link';
import Page, { Band, List, Source } from '@/components/Page';
import Portal from '@/components/Portal';
import PaperList from '@/components/research/PaperList';
import { educationPapers } from '@/config/papers';
import { WHERE } from '@/config/sources';

/**
 * Blue and learning. How Blue works is stated as LLM.md documents it and as
 * Portal.tsx instructs it; nothing here says how many people use it. Education
 * papers are read dynamically from `papers.json`.
 */

export default function Education() {
  const papers = educationPapers();

  return (
    <Page
      title='Blue and learning'
      eyebrow='Programme · education'
      description='Blue, a beluga who answers questions about the ocean, and the foundation’s research on learning.'
      lede='Blue is a beluga whale who answers questions about the ocean in plain words. Ask something, and Blue will say what is known and what is not.'
    >
      <Band
        id='blue'
        title='Ask Blue'
        intro='Blue is the foundation’s teaching character. Type a question below; no account is needed.'
      >
        <div className='grid-cols-1 md:grid-cols-2' style={{ display: 'grid', gap: 'var(--space-8)', alignItems: 'start' }}>
          <Portal />
          <div>
            <h3 className='text-xl font-bold'>How Blue works</h3>
            <p className='mt-2 text-secondary'>As documented in this site’s own notes and in the instructions Blue is given.</p>
            <div className='mt-4 text-secondary'>
              <List
                items={[
                  'Blue’s answers come from a Zen model (zen-free), reached through a public endpoint with no credential.',
                  'This site has no sign-in, and a question carries no cookie or account.',
                  'Blue is told to use plain words for children, students and researchers at once, to say what is known and what is uncertain, and never to invent data, recordings, place names or citations.',
                  'Blue is told the foundation’s published counts and not to state any other. A language model can still be wrong, so check anything that matters against a source.',
                  'If the public endpoint’s daily allowance is spent, the panel sends you to zoolabs.id.',
                ]}
              />
            </div>
          </div>
        </div>
      </Band>

      <Band
        title='Research on learning'
        intro={
          <>
            Papers from{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              papers.zoo.ngo
            </a>{' '}
            exploring educational AI and citizen-science learning. We make no claim here about how many people have used
            them or what they learned; see <Link href='/impact'>impact</Link>.
          </>
        }
      >
        <PaperList papers={papers} />
      </Band>

      <Band
        title='Where the animals come in'
        intro={
          <>
            Blue is a character, not a field programme. Our <Link href='/conservation'>conservation research</Link> is
            the science Blue talks about. <Source href={WHERE.models}>Open Zen models</Source>
          </>
        }
      />
    </Page>
  );
}
