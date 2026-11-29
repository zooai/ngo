import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import Blue from '@/components/Blue';
import PaperCards, { type PaperNote } from '@/components/programs/PaperCards';
import { WHERE } from '@/config/sources';

/**
 * Blue and learning. How Blue works is stated as LLM.md documents it and as
 * Portal.tsx instructs it; nothing here says how many people use it.
 */

const PAPERS: PaperNote[] = [
  {
    id: 'zoo-educational-ai',
    hue: 'var(--blue)',
    title: 'Adaptive learning for conservation',
    about:
      'An adaptive learning system for conservation education aimed at very different learners, from field biologists to the general public, with a competency map covering species identification, habitat ecology and field methods.',
  },
  {
    id: 'zoo-avatar-tutors',
    hue: 'var(--green)',
    title: 'Animal-themed tutors that build on prerequisites',
    about:
      'Subject-specialised AI tutors that track what a learner has mastered and do not introduce a concept before its prerequisites, with cited sources and stated uncertainty.',
  },
  {
    id: 'zoo-conservation-mission',
    hue: 'var(--yellow)',
    title: 'Conservation and education as one mission',
    about:
      'The foundation’s mission paper, which pairs conservation with education. It is the authors’ account of the programme; the impact page records what is evidenced.',
  },
  {
    id: 'gym-training-platform',
    hue: 'var(--magenta)',
    title: 'Open infrastructure for training models',
    about:
      'An open-source platform for fine-tuning language models, written up from an education angle: lowering the cost and skill needed for students and small labs to train their own.',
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
      <Band title='Meet Blue'>
        <div className='grid-cols-1 md:grid-cols-2' style={{ display: 'grid', gap: 'var(--space-8)', alignItems: 'center' }}>
          <div style={{ maxWidth: 420, width: '100%' }}>
            <Blue ratio='1 / 1' />
          </div>
          <div>
            <p className='text-secondary' style={{ maxWidth: '50ch' }}>
              Blue is the foundation’s teaching character. The room where Blue answers is at zoolabs.io, and no
              account is needed to ask.
            </p>
            <p className='mt-6'>
              <a href='https://zoolabs.io' target='_blank' rel='noopener noreferrer' className='action' data-fill>
                Open Blue
              </a>
            </p>
          </div>
        </div>
      </Band>

      <Band title='How Blue works' intro='As documented in this site’s own notes and in the instructions Blue is given.'>
        <ul className='text-secondary' style={{ maxWidth: '60ch', paddingLeft: '1.25rem', listStyle: 'disc' }}>
          <li className='mt-2'>Blue’s answers come from an open Zen language model, reached through a public endpoint with no credential.</li>
          <li className='mt-2'>There is no sign-in on this site, and a question carries no cookie or account.</li>
          <li className='mt-2'>
            Blue is told to use plain words for children, students and researchers at once, to say what is known and
            what is uncertain, and never to invent data, recordings, place names or citations.
          </li>
          <li className='mt-2'>
            Blue is told the foundation’s published counts and not to state any other. A language model can still be
            wrong, so check anything that matters against a source.
          </li>
          <li className='mt-2'>If the public endpoint’s daily allowance is spent, Blue sends you to zoolabs.id.</li>
        </ul>
      </Band>

      <Band
        title='Research on learning'
        intro={
          <>
            A selection of papers on education from{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              our papers repository
            </a>
            . They describe systems and methods. We make no claim here about how many people have used them or what
            they learned; see <Link href='/impact'>impact</Link>.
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
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
