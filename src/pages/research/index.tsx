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

const ZIP_BASE = 'https://github.com/zoo-apps/ZIPs/blob/main/ZIPs/';
const PROOF_BASE = 'https://github.com/zooai/proofs/blob/main/';

const SELECTED_ZIPS = [
  {
    code: 'ZIP-0419',
    title: 'Proof of AI (PoAI)',
    about: 'Useful-work consensus specification for verifiable AI inference, embeddings, training, and data contributions.',
    href: `${ZIP_BASE}zip-0419-proof-of-ai-consensus.md`,
  },
  {
    code: 'ZIP-0410',
    title: 'Decentralized Semantic Optimization (DSO)',
    about: 'Privacy-preserving collaborative AI improvement through shared semantic gradients and context curation.',
    href: `${ZIP_BASE}zip-0410-decentralized-semantic-optimization.md`,
  },
  {
    code: 'ZIP-0418',
    title: 'Hamiltonian Large Language Models (HLLM)',
    about: 'Energy-conserving Hamiltonian formulation for language-model training and inference dynamics.',
    href: `${ZIP_BASE}zip-0418-hamiltonian-large-language-models.md`,
  },
  {
    code: 'ZIP-0427',
    title: 'BitDelta Model Compression',
    about: '1-bit delta encoding for compact fine-tuned model adaptations and open sharing.',
    href: `${ZIP_BASE}zip-0427-bitdelta-model-compression.md`,
  },
  {
    code: 'ZIP-0810',
    title: 'Z-Chain Post-Quantum Identity Rollup',
    about: 'Post-quantum identity and attestation rollup using STARK/FRI over SHA-3 and ML-DSA commitments.',
    href: `${ZIP_BASE}zip-0810-z-chain-pq-identity-rollup.md`,
  },
  {
    code: 'ZIP-0901',
    title: 'Beluga L3 Thinking-Chain Architecture',
    about: 'Two-tier verifiable cognitive architecture combining deterministic int8 in-consensus inference with off-chain proofs.',
    href: `${ZIP_BASE}zip-0901-beluga-l3-thinking-chain-architecture.md`,
  },
];

const SELECTED_PROOFS = [
  { code: 'Lean 4', name: 'PoAI.lean', href: `${PROOF_BASE}lean/Consensus/PoAI.lean` },
  { code: 'Lean 4', name: 'DSO.lean', href: `${PROOF_BASE}lean/Governance/DSO.lean` },
  { code: 'Lean 4', name: 'FederatedWildlife.lean', href: `${PROOF_BASE}lean/AI/FederatedWildlife.lean` },
  { code: 'Lean 4', name: 'SpeciesClassification.lean', href: `${PROOF_BASE}lean/AI/SpeciesClassification.lean` },
];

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
            Zoo Improvement Proposals (ZIPs) are numbered open specifications covering AI systems, blockchain architecture, cryptographic standards, data commons, and open research processes. {corpus.proposals} are published. Below is a selection of core specifications.
          </>
        }
      >
        <ul className='grid-cards' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
          {SELECTED_ZIPS.map((z) => (
            <li key={z.code} className='card-editorial p-6 flex flex-col'>
              <p className='eyebrow font-mono'>{z.code}</p>
              <h3 className='mt-2 text-lg font-semibold'>{z.title}</h3>
              <p className='mt-2 text-sm text-secondary flex-1'>{z.about}</p>
              <div className='mt-4'>
                <Source href={z.href}>Read specification</Source>
              </div>
            </li>
          ))}
        </ul>
        <p className='mt-6'>
          <a href='https://zips.zoo.ngo' target='_blank' rel='noopener noreferrer' className='action'>
            Read all {corpus.proposals} proposals at zips.zoo.ngo
            <Away />
          </a>
        </p>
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
        <div className='artifact-row' style={{ marginTop: 0, ['--hue']: 'var(--blue)' } as React.CSSProperties}>
          {SELECTED_PROOFS.map((p) => (
            <a
              key={p.name}
              href={p.href}
              target='_blank'
              rel='noopener noreferrer'
              className='artifact'
            >
              <span className='artifact-code'>{p.code}</span>
              <span>{p.name}</span>
              <Away />
            </a>
          ))}
        </div>
        <p className='mt-6'>
          <a href='https://proofs.zoo.ngo' target='_blank' rel='noopener noreferrer' className='action'>
            See all {corpus.proofs} proofs at proofs.zoo.ngo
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
