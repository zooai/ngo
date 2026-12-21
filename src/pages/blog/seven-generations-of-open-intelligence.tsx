import React from 'react';
import Link from 'next/link';
import Page, { Band, List, Source } from '@/components/Page';
import Away from '@/components/Away';
import { useCorpus } from '@/config/corpus';
import { ENTITY, SEPARATION } from '@/config/foundation';
import { HISTORICAL_EXPERIMENTS, UPSTREAM_LICENSES, ZEN_GENERATIONS } from '@/config/journal';
import { WHERE } from '@/config/sources';

/**
 * December 2026 Zoo Labs Foundation Launch Thesis:
 * "Seven Generations of Open Intelligence: From Language to Memory and Continual Learning"
 *
 * Translates the canonical 7-Generation (+ Zen 8) Zen lineage into Zoo Labs
 * Foundation's 501(c)(3) open DeAI & DeSci voice: open weights, scientific
 * reproducibility, community-reviewed ZIPs, machine-checked Lean 4 proofs,
 * transparent upstream license attribution, and honest historical provenance.
 */

const ZIP_BASE = 'https://github.com/zoo-apps/ZIPs/blob/main/ZIPs/';

export default function SevenGenerationsThesis() {
  const corpus = useCorpus();

  return (
    <Page
      title='Seven Generations of Open Intelligence'
      eyebrow='Launch thesis · December 2026'
      description='From Language to Memory and Continual Learning: Zoo Labs Foundation’s December 2026 launch thesis harmonizing Zen 1 through Zen 7 and the Zen 8 research horizon as reproducible public-good science.'
      lede={
        <>
          <strong>From Language to Memory and Continual Learning.</strong> In December 2026, {ENTITY.short} is
          publishing the harmonized seven-generation archival lineage of the open-weight Zen model family — co-created
          with Hanzo AI — alongside the research horizon for Zen 8. Every checkpoint, paper, open specification, and
          formal proof is released in the open so independent scientists can inspect, replicate, and build on the work
          without proprietary gatekeepers.
        </>
      }
    >
      <Band id='summary' title='Open intelligence as reproducible public-good science'>
        <div className='space-y-4 text-secondary' style={{ maxWidth: '66ch', lineHeight: 1.7 }}>
          <p>
            Frontier artificial intelligence is too consequential to exist solely behind closed inference endpoints. When
            weights are hidden, training lineages are obscured, and benchmark claims cannot be independently re-run,
            machine learning ceases to function as an empirical science and becomes a black-box utility.
          </p>
          <p>
            As a 501(c)(3) nonprofit research institution dedicated to open decentralized AI (DeAI) and decentralized
            science (DeSci), {ENTITY.short} treats model development as public scientific infrastructure. Across two
            years of collaborative open-weight research with Hanzo AI, the Zen LM family has progressed across seven
            distinct capability regimes — from foundational language modeling in February 2024 to memory and neural
            editing with per-layer N-gram embeddings and native one-million-token context in December 2026 — while
            preparing an eighth generation dedicated to continual learning and recursive self-improvement.
          </p>
          <p>
            This launch thesis establishes the canonical December 2026 lineage record across our public commons:
          </p>
          <List
            items={[
              <>
                <strong>{corpus.papers} open research papers</strong> at{' '}
                <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
                  papers.zoo.ngo
                </a>{' '}
                (readable PDFs and Apache-2.0 LaTeX source at{' '}
                <a href={WHERE.papersSource} target='_blank' rel='noopener noreferrer'>
                  github.com/zoo-apps/papers
                </a>
                ).
              </>,
              <>
                <strong>{corpus.proposals} numbered Zoo Improvement Proposals (ZIPs)</strong> at{' '}
                <a href={WHERE.proposals} target='_blank' rel='noopener noreferrer'>
                  zips.zoo.ngo
                </a>
                , authored under CC0-1.0 for open community governance of technical standards and research benchmarks.
              </>,
              <>
                <strong>93 machine-checked Lean 4 formal proof modules</strong> (709 theorems, zero{' '}
                <code>sorry</code>, alongside Halmos symbolic tests) publicly indexed at{' '}
                <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer'>
                  proofs.zoo.ngo
                </a>
                .
              </>,
              <>
                <strong>{corpus.models} open-weight Zen model repositories</strong> published at{' '}
                <a href={WHERE.models} target='_blank' rel='noopener noreferrer'>
                  huggingface.co/zenlm
                </a>{' '}
                with open tooling and source repositories at{' '}
                <a href='https://github.com/zenlm' target='_blank' rel='noopener noreferrer'>
                  github.com/zenlm
                </a>{' '}
                and{' '}
                <a href='https://github.com/zooai/gym' target='_blank' rel='noopener noreferrer'>
                  github.com/zooai/gym
                </a>
                .
              </>,
            ]}
          />
        </div>
      </Band>

      <Band
        id='lineage'
        title='The canonical seven-generation (+ Zen 8) Zen lineage'
        intro='Harmonized December 2026 archival benchmark lineage mapping every Zen generation to its upstream open-weight foundation, release window, core capability regime, and named releases.'
      >
        <div
          className='lineage-wrap'
          role='region'
          aria-label='Canonical seven-generation Zen lineage table'
          tabIndex={0}
        >
          <table className='lineage-table'>
            <thead>
              <tr>
                <th scope='col' className='eyebrow'>Generation</th>
                <th scope='col' className='eyebrow'>Backbone &amp; Date</th>
                <th scope='col' className='eyebrow'>Capability Regime</th>
                <th scope='col' className='eyebrow'>Named Releases &amp; Scope</th>
                <th scope='col' className='eyebrow'>Status &amp; License</th>
              </tr>
            </thead>
            <tbody>
              {ZEN_GENERATIONS.map((row) => (
                <tr key={row.generation}>
                  <td className='font-semibold whitespace-nowrap'>{row.generation}</td>
                  <td>
                    <div className='font-medium'>{row.backbone}</div>
                    <div className='text-xs text-muted mt-1'>{row.released}</div>
                  </td>
                  <td>
                    <div className='font-semibold'>{row.theme}</div>
                    <div className='text-sm text-secondary mt-1'>{row.focus}</div>
                  </td>
                  <td className='text-sm text-secondary'>{row.releases}</td>
                  <td>
                    <span
                      className={
                        row.status === 'Active open weights'
                          ? 'pill badge-online'
                          : row.status === 'Research horizon'
                            ? 'pill badge-accent'
                            : 'pill'
                      }
                    >
                      {row.status}
                    </span>
                    <div className='text-xs text-muted mt-2'>{row.license}</div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
        <p className='mt-4 text-sm text-secondary' style={{ maxWidth: '66ch' }}>
          Zen 1 through Zen 5 are preserved as fixed archival baselines for longitudinal science; Zen 6 and Zen 7 are
          active open-weight generations; Zen 8 defines the open research horizon for continual learning.
        </p>
      </Band>

      <Band
        id='reproducibility'
        title='Zen 1–5 archived for longitudinal science; Zen 6–7 active open weights'
        intro='Why a research foundation preserves earlier generations instead of overwriting history.'
      >
        <div className='grid-cards' style={{ ['--grid-card-min']: '19rem' } as React.CSSProperties}>
          <article className='card-editorial p-6 flex flex-col'>
            <p className='eyebrow'>Zen 1 – Zen 5 · Feb 2024 – Sep 2025</p>
            <h3 className='mt-2 text-xl font-semibold'>Archived for longitudinal science</h3>
            <p className='mt-3 text-sm text-secondary flex-1' style={{ lineHeight: 1.65 }}>
              In empirical science, retiring old instruments destroys the baseline needed to measure progress. Keeping
              Zen 1 (Language on Qwen 1.5), Zen 2 (Knowledge on Qwen 2 with 128K context), Zen 3 (Specialization on
              Qwen 2.5 across coding, math, and QwQ-32B reasoning), Zen 4 (Reasoning on Qwen 3 with hybrid thinking and
              sparse MoE), and Zen 5 (Efficiency on Qwen 3-Next with Gated DeltaNet hybrid attention and ultra-sparse
              MoE) intact lets researchers run controlled ablation, quantization, and safety-regression studies across
              five architectural transitions.
            </p>
          </article>

          <article className='card-editorial p-6 flex flex-col'>
            <p className='eyebrow'>Zen 6 – Zen 7 · Feb – Dec 2026</p>
            <h3 className='mt-2 text-xl font-semibold'>Active open weights for agency &amp; memory</h3>
            <p className='mt-3 text-sm text-secondary flex-1' style={{ lineHeight: 1.65 }}>
              <strong>Zen 6</strong> (<code>Qwen 3.5 → 3.6 → 3.8</code>; Zen 6.0, 6.1, 6.2) brings native multimodality
              and autonomous tool-using agency to open weights across cloud and edge runtimes. <strong>Zen 7</strong> (
              <code>Qwen 3.8-Flash-Next → Qwen 4</code>; Zen 7.0 Preview, Zen 7.0) advances into{' '}
              <strong>memory and neural editing</strong>: per-layer N-gram embeddings, an efficient 35B-A3B Mixture of
              Experts footprint (only 3B active parameters per token), and native 1M-token context, shipped in GGUF,
              MLX, NVFP4, and LoRA formats on{' '}
              <a href={WHERE.models} target='_blank' rel='noopener noreferrer'>
                huggingface.co/zenlm
              </a>
              .
            </p>
          </article>

          <article className='card-editorial p-6 flex flex-col'>
            <p className='eyebrow'>Zen 8 · Research horizon</p>
            <h3 className='mt-2 text-xl font-semibold'>Continual learning &amp; recursive self-improvement</h3>
            <p className='mt-3 text-sm text-secondary flex-1' style={{ lineHeight: 1.65 }}>
              Every generation through Zen 7 built on open upstream checkpoints and pushed post-training, efficiency,
              agency, and neural memory forward. <strong>Zen 8</strong> is the research horizon for continual learning
              and recursive self-improvement — the first generation defined by our own learning architecture. It is
              researched in the open across Zoo Labs Foundation and Hanzo AI alongside Decentralized Semantic
              Optimization (DSO) and Hamiltonian language modeling.
            </p>
          </article>
        </div>
      </Band>

      <Band
        id='commons'
        title='DeAI & DeSci verification: papers, ZIPs, and 93 Lean 4 proof modules'
        intro='Open weights alone are not enough. Scientific trust requires open specifications, machine-checked invariants, and reproducible post-training code.'
      >
        <div className='space-y-4 text-secondary' style={{ maxWidth: '66ch', lineHeight: 1.7 }}>
          <p>
            The Zen model family sits inside a wider public-good research stack published by {ENTITY.short}. Rather
            than separating model releases from mathematical verification and community review, every core mechanism is
            documented across four complementary public repositories:
          </p>
          <List
            items={[
              <>
                <strong>Decentralized Semantic Optimization (ZIP-0410)</strong> and{' '}
                <strong>Hamiltonian Large Language Models (ZIP-0418)</strong>: open specifications for privacy-preserving
                collaborative improvement and energy-conserving training dynamics, paired with machine-checked{' '}
                <code>DSO.lean</code> proofs.{' '}
                <Source href={`${ZIP_BASE}zip-0410-decentralized-semantic-optimization.md`}>ZIP-0410</Source>{' '}
                <Source href={`${ZIP_BASE}zip-0418-hamiltonian-large-language-models.md`}>ZIP-0418</Source>
              </>,
              <>
                <strong>Proof of AI (ZIP-0419)</strong> and <strong>BitDelta 1-Bit Compression (ZIP-0427)</strong>:
                verifiable useful-work consensus for AI inference and training alongside compact 1-bit fine-tuning
                deltas that make open adaptation affordable on consumer hardware.{' '}
                <Source href={`${ZIP_BASE}zip-0419-proof-of-ai-consensus.md`}>ZIP-0419</Source>{' '}
                <Source href={`${ZIP_BASE}zip-0427-bitdelta-model-compression.md`}>ZIP-0427</Source>
              </>,
              <>
                <strong>93 machine-checked Lean 4 formal proof modules</strong> at{' '}
                <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer'>
                  proofs.zoo.ngo
                </a>
                : covering consensus, semantic optimization, cryptography, data commons, and wildlife AI. In keeping
                with rigorous formal-methods standards, a checked proof verifies that a stated property follows from
                its formal specification; it does not replace empirical evaluation in the real world.
              </>,
              <>
                <strong>151 research papers &amp; Apache-2.0 Gym training framework</strong>: complete LaTeX sources at{' '}
                <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
                  papers.zoo.ngo
                </a>{' '}
                and post-training infrastructure at{' '}
                <a href='https://github.com/zooai/gym' target='_blank' rel='noopener noreferrer'>
                  github.com/zooai/gym
                </a>{' '}
                so university labs, conservation researchers, and independent developers can reproduce every step.
              </>,
            ]}
          />
        </div>
      </Band>

      <Band
        id='provenance'
        title='Honest historical note & upstream license attribution'
        intro='Scientific integrity requires exact upstream attribution and an unedited record of earlier multi-family experiments.'
      >
        <div className='space-y-6'>
          <div className='card-editorial p-6' style={{ maxWidth: '68ch' }}>
            <h3 className='text-xl font-semibold'>Upstream open-weight licenses</h3>
            <p className='mt-2 text-sm text-secondary'>
              Every Zen 1 through Zen 7 checkpoint derived from Qwen open weights preserves its upstream license and
              attribution:
            </p>
            <div className='mt-4 space-y-4'>
              {UPSTREAM_LICENSES.map((item) => (
                <div key={item.scope} className='border-t pt-4'>
                  <div className='flex flex-wrap items-center justify-between gap-2'>
                    <strong className='text-sm'>{item.scope}</strong>
                    <span className='pill font-mono'>{item.license}</span>
                  </div>
                  <p className='mt-2 text-sm text-secondary'>
                    <strong>Backbones:</strong> {item.backbones}
                  </p>
                  <p className='mt-1 text-sm text-secondary'>{item.notes}</p>
                </div>
              ))}
            </div>
          </div>

          <div className='card-editorial p-6' style={{ maxWidth: '68ch' }}>
            <h3 className='text-xl font-semibold'>Earlier multi-family open-weight experiments</h3>
            <p className='mt-2 text-sm text-secondary' style={{ lineHeight: 1.65 }}>
              Before and alongside the clean December 2026 harmonized archival benchmark lineage (Zen 1 through Zen 7 on
              the Qwen 1.5 → Qwen 4 progression), early open-weight research under{' '}
              <a href={WHERE.models} target='_blank' rel='noopener noreferrer'>
                huggingface.co/zenlm
              </a>{' '}
              also evaluated, fine-tuned, and quantized additional open model families for specialized guard, image,
              and reasoning experiments. We keep those repositories visible with their original upstream{' '}
              <code>base_model</code> tags and licenses rather than erasing our experimental history:
            </p>
            <div className='mt-4 space-y-3'>
              {HISTORICAL_EXPERIMENTS.map((exp) => (
                <div key={exp.family} className='border-t pt-3'>
                  <p className='text-sm font-semibold'>
                    {exp.family}{' '}
                    <span className='font-normal text-muted'>({exp.examples})</span>
                  </p>
                  <p className='mt-1 text-sm text-secondary'>{exp.role}</p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </Band>

      <Band id='links' title='Inspect the weights, papers, and proofs'>
        <div className='flex flex-wrap gap-3'>
          <a href={WHERE.models} target='_blank' rel='noopener noreferrer' className='action' data-fill>
            huggingface.co/zenlm
            <Away />
          </a>
          <a href='https://github.com/zenlm' target='_blank' rel='noopener noreferrer' className='action'>
            github.com/zenlm
            <Away />
          </a>
          <a href={WHERE.papers} target='_blank' rel='noopener noreferrer' className='action'>
            papers.zoo.ngo ({corpus.papers})
            <Away />
          </a>
          <a href={WHERE.proposals} target='_blank' rel='noopener noreferrer' className='action'>
            zips.zoo.ngo ({corpus.proposals})
            <Away />
          </a>
          <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer' className='action'>
            proofs.zoo.ngo (93 Lean 4 modules)
            <Away />
          </a>
        </div>

        <div className='mt-6 flex flex-wrap gap-4 text-sm'>
          <Link href='/models'>All {corpus.models} open models on zoo.ngo</Link>
          <Link href='/research'>Full research catalog</Link>
          <Link href='/blog'>Back to Research Journal</Link>
        </div>

        <div className='boundary-note mt-8'>
          <div style={{ maxWidth: '66ch' }}>
            <p className='eyebrow'>501(c)(3) public-research boundary</p>
            {SEPARATION.map((line) => (
              <p key={line} className='mt-2 text-sm text-secondary'>
                {line}
              </p>
            ))}
          </div>
          <div className='flex flex-wrap gap-3 shrink-0'>
            <Link href='/transparency' className='action'>
              Transparency
            </Link>
            <Link href='/donate' className='action'>
              Donate
            </Link>
          </div>
        </div>
      </Band>
    </Page>
  );
}
