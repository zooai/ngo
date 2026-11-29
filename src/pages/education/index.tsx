import React from 'react';
import Link from 'next/link';
import Page, { Band, List, Source } from '@/components/Page';
import Portal from '@/components/Portal';
import PaperCards, { type PaperNote } from '@/components/programs/PaperCards';
import { WHERE } from '@/config/sources';

/**
 * Blue and learning. How Blue works is stated as LLM.md documents it and as
 * Portal.tsx instructs it; nothing here says how many people use it. The one
 * paper is chosen because its abstract describes a method and nothing else:
 * no deployment, partner, user or token claims.
 */

const PAPERS: PaperNote[] = [
  {
    id: 'zoo-avatar-tutors',
    hue: 'var(--green)',
    title: 'Animal-themed tutors that build on prerequisites',
    about:
      'Subject-specialised AI tutors that track what a learner has mastered and do not introduce a concept before its prerequisites, with cited sources and stated uncertainty.',
  },
];

export default function Education() {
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
            One paper from{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              our papers repository
            </a>{' '}
            describes a method for teaching with AI tutors. We make no claim here about how many people have used it or
            what they learned; see <Link href='/impact'>impact</Link>.
          </>
        }
      >
        <PaperCards papers={PAPERS} />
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
