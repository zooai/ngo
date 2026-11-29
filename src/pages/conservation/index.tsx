import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import PaperCards, { type PaperNote } from '@/components/programs/PaperCards';
import SpeciesPlates, { type Species } from '@/components/programs/SpeciesPlates';
import { WHERE } from '@/config/sources';
import { useCorpus } from '@/config/corpus';

/**
 * Conservation science. Each card says what a paper is ABOUT, read from its
 * abstract; none repeats a result the paper reports, and none is a claim about
 * anything the foundation has done in the field, because it has done none.
 */

const PAPERS: PaperNote[] = [
  {
    id: 'zoo-conservation-ai',
    hue: 'var(--green)',
    title: 'Monitoring wildlife populations from camera traps',
    about:
      'A deep learning pipeline for identifying species in camera trap images, estimating population density, and scoring habitat quality from satellite imagery.',
  },
  {
    id: 'zoo-wildlife-tracking',
    hue: 'var(--cyan)',
    title: 'Tracking without exposing location',
    about:
      'Movement analytics designed so that precise locations of endangered animals are not exposed to anyone who could use them to find one, using location cloaking, zero-knowledge proofs and access control.',
  },
  {
    id: 'zoo-species-classification',
    hue: 'var(--magenta)',
    title: 'Recognising a species from a handful of images',
    about:
      'Few-shot recognition for biodiversity monitoring, for the many species with almost no labelled images, using the taxonomic hierarchy to help.',
  },
  {
    id: 'zoo-habitat-modeling',
    hue: 'var(--yellow)',
    title: 'Where a species could live under climate change',
    about:
      'A graph neural network approach to species distribution modelling that considers habitat suitability, connectivity and migration corridors under projected climate scenarios.',
  },
  {
    id: 'zoo-federated-wildlife',
    hue: 'var(--blue)',
    title: 'Learning across sites without sharing raw data',
    about:
      'Federated learning for institutions that monitor wildlife with different sensors and different data-sharing rules, so a model can be trained without centralising raw recordings.',
  },
  {
    id: 'zoo-satellite-ecology',
    hue: 'var(--green)',
    title: 'Watching land-use change from orbit',
    about:
      'Deep learning on satellite image sequences to detect land-use change such as deforestation and encroachment, and a measure of habitat fragmentation built from what is detected.',
  },
  {
    id: 'zoo-citizen-science',
    hue: 'var(--cyan)',
    title: 'Collecting biodiversity data with the public',
    about:
      'A citizen science platform and the problem of observer bias: volunteers cluster near cities and on weekends, so the design tries to steer effort toward where data is scarce.',
  },
  {
    id: 'zoo-carbon-credits',
    hue: 'var(--red)',
    title: 'Measuring nature-based carbon credits',
    about:
      'Measurement, reporting and verification infrastructure for nature-based credits, motivated by analyses that question whether many certified offsets represent real reductions.',
  },
  {
    id: 'zoo-data-commons',
    hue: 'var(--magenta)',
    title: 'An open repository for biodiversity datasets',
    about:
      'A decentralised repository design for open biodiversity data, with signed metadata, a recorded provenance chain and three tiers of access governance.',
  },
  {
    id: 'zoo-conservation-mission',
    hue: 'var(--yellow)',
    title: 'The conservation mission, as a paper',
    about:
      'A paper that sets the foundation’s 2021 conservation commitments against what its authors say has since been built. It is the authors’ account; the impact page records what is evidenced.',
  },
];

const SPECIES: Species[] = [
  { src: '/images/web/tiger.jpg', name: 'Tiger' },
  { src: '/images/web/elephant.jpg', name: 'Elephant' },
  { src: '/images/web/giraffe.jpg', name: 'Giraffe' },
  { src: '/images/web/hippo.jpg', name: 'Hippopotamus' },
  { src: '/images/web/leopard.jpg', name: 'Leopard' },
  { src: '/images/web/rhino.jpg', name: 'Rhinoceros' },
  { src: '/images/web/wolf.jpg', name: 'Wolf' },
  { src: '/images/web/pygmy-hippo.jpg', name: 'Hippopotamus, mouth open' },
];

export default function Conservation() {
  const { papers } = useCorpus();
  return (
    <Page
      title='Conservation science'
      eyebrow='Programme · research'
      description='Zoo Labs Foundation’s conservation research: machine learning for monitoring species, habitats and land use, with a link to each paper.'
      lede='Our conservation programme is research. We publish methods for counting animals, recognising species, modelling habitat and watching land use change, and we link every paper so you can read it yourself.'
    >
      <Band
        title='What this programme is, and is not'
        intro={
          <>
            <p>
              The foundation has not run field operations, rescues or sanctuaries. Nothing on this page describes an
              animal we have found, treated, moved or protected, and the pictures below show the species the research
              concerns; they are not a record of our work.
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
            A selection from the {papers} papers published at{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              github.com/zoo-apps/papers
            </a>
            . Each card says what the paper is about; its results are the authors’ to state, in the paper. Several
            papers build on a decentralised network; that is a design choice in the research, not a statement about
            any token or financial product.
          </>
        }
      >
        <PaperCards papers={PAPERS} />
      </Band>

      <Band
        title='The animals the research is about'
        intro='Species named and nothing more. We did not photograph these animals and have not worked with them.'
      >
        <SpeciesPlates species={SPECIES} />
      </Band>

      <Band
        title='Read, reuse, question'
        intro={
          <>
            Papers and models are open. If you work in conservation and a method here is wrong, or useful, write to
            research@zoo.ngo, or see <Link href='/research'>all of our research</Link>.{' '}
            <Source href={WHERE.papers}>All papers</Source>
          </>
        }
      />
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
