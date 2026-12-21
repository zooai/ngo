import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import PaperList from '@/components/research/PaperList';
import SpeciesPlates, { type Species } from '@/components/programs/SpeciesPlates';
import { conservationPapers } from '@/config/papers';
import { WHERE } from '@/config/sources';
import { useCorpus } from '@/config/corpus';
import { CONTACT } from '@/config/foundation';

const research = CONTACT.find((c) => c.address.startsWith('research@'))!;

/**
 * Conservation science. Papers are selected dynamically from the synced
 * `papers.json` catalog; none repeats a result as a claim about field work
 * the foundation has not run.
 */

const SPECIES: Species[] = [
  { src: '/images/web/tiger.jpg', name: 'Tiger' },
  { src: '/images/web/elephant.jpg', name: 'Elephant' },
  { src: '/images/web/giraffe.jpg', name: 'Giraffe' },
  { src: '/images/web/hippo.jpg', name: 'Hippopotamus' },
  { src: '/images/web/leopard.jpg', name: 'Leopard' },
  { src: '/images/web/rhino.jpg', name: 'Rhinoceros' },
  { src: '/images/web/wolf.jpg', name: 'Wolf' },
];

export default function Conservation() {
  const { papers } = useCorpus();
  const list = conservationPapers();

  return (
    <Page
      title='Conservation science'
      eyebrow='Programme · research'
      description='Zoo Labs Foundation’s conservation research: machine learning for monitoring species and habitats, with a link to each paper.'
      lede='Our conservation programme is research. We publish methods for counting animals, recognising species and modelling habitat, and we link every paper so you can read it yourself.'
    >
      <Band
        title='What this programme is, and is not'
        intro={
          <>
            <p>
              The foundation has not run field operations, rescues or sanctuaries. Nothing on this page describes an
              animal we have found, treated, moved or protected, and the pictures below are computer-generated
              illustrations, not a record of our work.
            </p>
            <p className='mt-4'>
              What the foundation has made so far is papers, models and open code. The <Link href='/impact'>impact page</Link>{' '}
              keeps that activity apart from outcomes.
            </p>
          </>
        }
      />

      <Band
        id='papers'
        title='The research'
        intro={
          <>
            Conservation AI papers indexed from the {papers} papers at{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              papers.zoo.ngo
            </a>
            . Each card summarises what the paper studies; its results are the authors’ to state, in the paper.
          </>
        }
      >
        <PaperList papers={list} />
      </Band>

      <Band
        title='The animals the research is about'
        intro='Pictures of species the research concerns, named and nothing more. They are computer-generated illustrations, not a record of our work.'
      >
        <SpeciesPlates species={SPECIES} />
      </Band>

      <Band
        title='Read, reuse, question'
        intro={
          <>
            Papers and models are open. If you work in conservation and a method here is wrong, or useful, write to{' '}
            <a href={`mailto:${research.address}`}>{research.address}</a>, or see <Link href='/research'>all of our research</Link>.{' '}
            <Source href={WHERE.papers}>All papers</Source>
          </>
        }
      />
    </Page>
  );
}
