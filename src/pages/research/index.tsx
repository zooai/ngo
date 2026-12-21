import React, { useMemo, useState } from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import Away from '@/components/Away';
import PaperList from '@/components/research/PaperList';
import { AREAS } from '@/components/research/areas';
import { useCorpus } from '@/config/corpus';
import { ECOSYSTEM_LINKS, PAPERS, PAPERS_CATALOG } from '@/config/papers';
import { WHERE } from '@/config/sources';

/**
 * The research archive, driven dynamically by the canonical `papers.json`
 * catalog synced at build time (`scripts/sync-papers.mjs`).
 *
 * Every pillar, count, and paper card comes from `papers.json` with zero
 * hardcoded paper arrays. Cross-ecosystem links connect the Zoo, Hanzo, and
 * Lux research and proposal archives.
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
  const [selectedPillar, setSelectedPillar] = useState<string>('all');
  const [query, setQuery] = useState<string>('');

  const filteredAreas = useMemo(() => {
    const q = query.trim().toLowerCase();
    return AREAS.filter((area) => selectedPillar === 'all' || area.id === selectedPillar)
      .map((area) => ({
        ...area,
        papers: q
          ? area.papers.filter((p) =>
              [p.title, p.subtitle ?? '', p.abstract, p.series ?? '', ...(p.tags ?? []), ...(p.zips ?? [])]
                .join(' ')
                .toLowerCase()
                .includes(q)
            )
          : area.papers,
      }))
      .filter((area) => area.papers.length > 0);
  }, [selectedPillar, query]);

  const visibleCount = filteredAreas.reduce((sum, area) => sum + area.papers.length, 0);

  return (
    <Page
      title='Research'
      eyebrow='Open research'
      description='Open-source nonprofit research in AI, blockchain systems, cryptography, formal verification, and conservation science published by Zoo Labs Foundation.'
      lede={
        <>
          Everything below is indexed dynamically from{' '}
          <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
            papers.zoo.ngo
          </a>{' '}
          and published in the open as readable PDFs and LaTeX source. A paper describes a method or a design; it is
          not evidence that the method has been deployed in the field. For our December 2026 Zen lineage launch thesis,
          read the <Link href='/blog/seven-generations-of-open-intelligence'>Seven Generations of Open Intelligence</Link>{' '}
          in the <Link href='/blog'>Research Journal</Link>.
        </>
      }
    >
      <Band
        id='papers'
        title={`Papers (${PAPERS.length})`}
        intro={
          <>
            {corpus.papers} papers across {AREAS.length} research pillars are indexed from the canonical archive (index
            updated {PAPERS_CATALOG.generatedAt}). Filter by research pillar or search by title, ZIP, or topic, or{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              open papers.zoo.ngo
            </a>
            .
          </>
        }
      >
        <div className='flex flex-col gap-4'>
          <div style={{ maxWidth: '30rem', width: '100%' }}>
            <label htmlFor='paper-search' className='eyebrow' style={{ display: 'block', marginBottom: 6 }}>
              Search papers
            </label>
            <input
              id='paper-search'
              type='search'
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder='Filter by title, Zen model, ZIP, proof, or topic…'
              style={{
                width: '100%',
                minHeight: 44,
                padding: '0.6rem 0.9rem',
                borderRadius: 'var(--radius-full)',
                border: '1px solid var(--border-strong)',
                background: '#ffffff',
                color: 'var(--carbon)',
                fontSize: 'var(--text-sm)',
              }}
            />
          </div>

          <div className='flex flex-wrap gap-2' role='group' aria-label='Filter papers by research pillar'>
            <button
              type='button'
              className='action'
              data-fill={selectedPillar === 'all' ? '' : undefined}
              aria-pressed={selectedPillar === 'all'}
              onClick={() => setSelectedPillar('all')}
              style={{ minHeight: 38, paddingInline: 'var(--space-4)', whiteSpace: 'normal', maxWidth: '100%' }}
            >
              All ({PAPERS.length})
            </button>
            {AREAS.map((area) => {
              const active = selectedPillar === area.id;
              return (
                <button
                  key={area.id}
                  type='button'
                  className='action'
                  data-fill={active ? '' : undefined}
                  aria-pressed={active}
                  onClick={() => setSelectedPillar(area.id)}
                  style={{ minHeight: 38, paddingInline: 'var(--space-4)', whiteSpace: 'normal', maxWidth: '100%' }}
                >
                  {area.title} ({area.count})
                </button>
              );
            })}
          </div>

          <p className='text-sm text-secondary'>
            Showing {visibleCount} of {PAPERS.length} papers.
          </p>
        </div>
      </Band>

      {filteredAreas.length > 0 ? (
        filteredAreas.map((area) => (
          <Band
            key={area.id}
            id={area.id}
            title={`${area.title} (${area.papers.length})`}
          >
            <PaperList papers={area.papers} />
          </Band>
        ))
      ) : (
        <Band title='No matching papers'>
          <p className='text-secondary'>
            No papers matched &ldquo;{query}&rdquo;. Clear the search box or switch pillars to browse all{' '}
            {PAPERS.length} papers.
          </p>
        </Band>
      )}

      <Band
        id='proposals'
        title='Proposals'
        intro={
          <>
            Zoo Improvement Proposals (ZIPs) are numbered open specifications covering AI systems, blockchain
            architecture, cryptographic standards, data commons, and open research processes. {corpus.proposals} are
            published. Below is a selection of core specifications.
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
          <a href={WHERE.proposals} target='_blank' rel='noopener noreferrer' className='action'>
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
            Machine-checked Lean 4 proofs and Halmos symbolic tests — covering Proof of AI consensus, Decentralized
            Semantic Optimization, Data Commons access, and wildlife AI models: {corpus.proofs} source files are listed
            at proofs.zoo.ngo. A checked proof shows that a stated property follows from a stated specification, and
            says nothing about whether the specification is the right one.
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
          <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer' className='action'>
            See all {corpus.proofs} proofs at proofs.zoo.ngo
            <Away />
          </a>
        </p>
      </Band>

      <Band
        id='ecosystem'
        title='Cross-ecosystem research & standards'
        intro='Open research papers and numbered technical standards across independent sibling archives in the broader open AI and cryptography ecosystem.'
      >
        <div className='archive-strip' aria-label='Cross-ecosystem research archives'>
          {ECOSYSTEM_LINKS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              target='_blank'
              rel='noopener noreferrer'
              className='archive-link'
            >
              <span className='text-sm font-semibold' style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                {item.label}
                <Away />
              </span>
              <span className='text-xs text-secondary'>{item.detail}</span>
            </a>
          ))}
        </div>
      </Band>

      <Band id='sources' title='Where these are published'>
        <p className='text-secondary' style={{ maxWidth: '60ch' }}>
          The papers catalog and counts on this page are synced from the canonical archives when the site is built.
        </p>
        <p className='mt-3 flex flex-wrap gap-4'>
          <Source href={WHERE.papers}>papers.zoo.ngo</Source>
          <Source href={WHERE.papersSource}>Papers repository</Source>
          <Source href={WHERE.proposals}>zips.zoo.ngo</Source>
          <Source href={WHERE.proposalsSource}>Proposals repository</Source>
          <Source href={WHERE.proofs}>proofs.zoo.ngo</Source>
        </p>
      </Band>
    </Page>
  );
}
