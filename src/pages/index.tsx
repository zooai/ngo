import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  FileText,
  GitPullRequest,
  Heart,
  Layers,
  ShieldCheck,
  TrendingUp,
} from 'lucide-react';
import Layout from '@/components/layout/Layout';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Seo from '@/components/Seo';
import Away from '@/components/Away';
import Blue from '@/components/Blue';
import Portal from '@/components/Portal';
import { Source } from '@/components/Page';
import { useCorpus } from '@/config/corpus';
import { ENTITY, SEPARATION } from '@/config/foundation';
import { ECOSYSTEM_LINKS, paperById, paperHref } from '@/config/papers';
import { WHERE } from '@/config/sources';

/**
 * Every number on this page is the length of a list the foundation published,
 * read by src/config/corpus.ts, labelled as activity and linked to the place
 * it was counted. None of them measures impact; /impact says so.
 *
 * The page is two grounds. The night carries the header and the hero, which is
 * where Blue is; the paper carries the monograph dossier and participation
 * bands after it; and the numbers sit across the seam, belonging to both.
 */

/** A custom property, typed. --hue is what an accent dot or card carries. */
const hue = (value: string) => ({ ['--hue']: value }) as React.CSSProperties;

const ZIP_BASE = 'https://github.com/zoo-apps/ZIPs/blob/main/ZIPs/';
const PROOF_BASE = 'https://github.com/zooai/proofs/blob/main/';

type Artifact = {
  code: string;
  label: string;
  href: string;
  away?: boolean;
};

type Breakthrough = {
  num: string;
  field: string;
  title: string;
  hue: string;
  summary: string;
  artifacts: Artifact[];
};

type ActionLink = { label: string; href: string; away?: boolean };

const PARTICIPATE: {
  icon: typeof GitPullRequest;
  hue: string;
  title: string;
  body: string;
  links: ActionLink[];
}[] = [
  {
    icon: GitPullRequest,
    hue: 'var(--night)',
    title: 'Contribute code & proposals',
    body: 'Everything we publish is open source. Inspect Lean 4 and Halmos proofs, open pull requests on GitHub, or author a Zoo Improvement Proposal.',
    links: [
      { label: 'GitHub (zooai)', href: 'https://github.com/zooai', away: true },
      { label: 'Write a ZIP', href: 'https://zips.zoo.ngo', away: true },
    ],
  },
  {
    icon: BookOpen,
    hue: 'var(--blue)',
    title: 'Explore & share the research',
    body: 'Read open papers and Zen models, explore ocean science with Blue, follow public updates, or share the archive with fellow researchers.',
    links: [
      { label: 'Research', href: '/research' },
      { label: 'Education', href: '/education' },
      { label: 'X (@zoo_labs)', href: 'https://twitter.com/zoo_labs', away: true },
    ],
  },
  {
    icon: ShieldCheck,
    hue: 'var(--green)',
    title: 'Verify the public record',
    body: 'Inspect our IRS 501(c)(3) determination, governance boundaries, and published records — or write directly to the foundation.',
    links: [
      { label: 'Transparency', href: '/transparency' },
      { label: 'Governance', href: '/governance' },
      { label: 'Contact', href: '/contact' },
    ],
  },
];

export default function Home() {
  const corpus = useCorpus();

  const ACTIVITY = [
    { icon: FileText, value: corpus.papers, label: 'Papers published', where: WHERE.papers },
    { icon: TrendingUp, value: corpus.proposals, label: 'Proposals published', where: WHERE.proposals },
    { icon: Layers, value: corpus.models, label: 'Open models published', where: WHERE.models },
    { icon: ShieldCheck, value: corpus.proofs, label: 'Proofs published', where: WHERE.proofs },
  ];

  const BREAKTHROUGHS: Breakthrough[] = [
    {
      num: '01',
      field: 'Consensus & verifiable compute',
      title: 'Proof of AI (PoAI)',
      hue: 'var(--blue)',
      summary:
        'A useful-work consensus specification where compute participants commit verifiable AI execution — inference, embeddings, training, and data contributions — so ordinary CPUs can audit challenged work without re-running GPU workloads. Published in the open with a machine-checked Lean 4 specification.',
      artifacts: [
        { code: 'ZIP-0419', label: 'Proof of AI', href: `${ZIP_BASE}zip-0419-proof-of-ai-consensus.md`, away: true },
        { code: 'Lean 4', label: 'PoAI.lean', href: `${PROOF_BASE}lean/Consensus/PoAI.lean`, away: true },
        { code: 'Archive', label: 'papers.zoo.ngo', href: 'https://papers.zoo.ngo', away: true },
        { code: 'Index', label: 'Proposals & proofs', href: '/research/#proposals' },
      ],
    },
    {
      num: '02',
      field: 'Open frontier AI',
      title: 'Decentralized Semantic Optimization & Zen Models',
      hue: 'var(--berry)',
      summary: `Decentralized Semantic Optimization (DSO), Hamiltonian language modelling, and 1-bit BitDelta compression explore transparent, community-curated model improvement alongside ${corpus.models} open-weight Zen model repositories on Hugging Face and the Apache-2.0 Gym training framework.`,
      artifacts: [
        { code: 'ZIP-0410', label: 'DSO', href: `${ZIP_BASE}zip-0410-decentralized-semantic-optimization.md`, away: true },
        { code: 'Lean 4', label: 'DSO.lean', href: `${PROOF_BASE}lean/Governance/DSO.lean`, away: true },
        { code: 'ZIP-0418', label: 'Hamiltonian LLMs', href: `${ZIP_BASE}zip-0418-hamiltonian-large-language-models.md`, away: true },
        { code: 'ZIP-0427', label: 'BitDelta', href: `${ZIP_BASE}zip-0427-bitdelta-model-compression.md`, away: true },
        { code: 'Paper', label: 'Hamiltonian LLM', href: paperById('zoo-hamiltonian-llm') ? paperHref(paperById('zoo-hamiltonian-llm')!) : WHERE.papers, away: true },
        { code: 'Thesis', label: '7-Gen Zen Lineage', href: '/blog/seven-generations-of-open-intelligence' },
        { code: 'Papers', label: 'ZenLM series', href: '/research/#zen-models' },
        { code: 'Models', label: `${corpus.models} Zen repos`, href: '/models' },
        { code: 'Code', label: 'Gym (Apache-2.0)', href: 'https://github.com/zooai/gym', away: true },
      ],
    },
    {
      num: '03',
      field: 'Open standards & architecture',
      title: 'Open Blockchain & Decentralized Infrastructure',
      hue: 'var(--night)',
      summary: `Public architectural specifications (${corpus.proposals} numbered ZIPs) covering L2 and L3 chain designs, Beluga thinking-chain inference, cross-ecosystem settlement, and open interoperability. Independent networks including zoo.network, hanzo.network, and lux.network may read and implement these open specs under separate, independent operation.`,
      artifacts: [
        { code: 'ZIP-0015', label: 'L2 Architecture', href: `${ZIP_BASE}zip-0015-zoo-l2-chain-architecture.md`, away: true },
        { code: 'ZIP-0901', label: 'Beluga L3', href: `${ZIP_BASE}zip-0901-beluga-l3-thinking-chain-architecture.md`, away: true },
        { code: 'ZIP-0800', label: 'Zoo–Lux Bridge', href: `${ZIP_BASE}zip-0800-zoo-lux-bridge-protocol.md`, away: true },
        { code: 'ZIP-0801', label: 'Settlement Spec', href: `${ZIP_BASE}zip-0801-zoo-hanzo-settlement-integration.md`, away: true },
        { code: 'Network', label: 'zoo.network', href: 'https://zoo.network', away: true },
        { code: 'Network', label: 'hanzo.network', href: 'https://hanzo.network', away: true },
        { code: 'Network', label: 'lux.network', href: 'https://lux.network', away: true },
      ],
    },
    {
      num: '04',
      field: 'Cryptography & formal verification',
      title: 'Post-Quantum Security & Formal Proofs',
      hue: 'var(--berry)',
      summary: `Open specifications for post-quantum security — NIST FIPS 203 (ML-KEM), FIPS 204 (ML-DSA), FIPS 205 (SLH-DSA), STARK/FRI identity rollups, decentralized identity, and threshold FHE research — paired with ${corpus.proofs} machine-checked Lean 4 and Halmos proof files at proofs.zoo.ngo.`,
      artifacts: [
        { code: 'ZIP-0810', label: 'Z-Chain PQ Rollup', href: `${ZIP_BASE}zip-0810-z-chain-pq-identity-rollup.md`, away: true },
        { code: 'ZIP-0811', label: 'Q-Chain Finality', href: `${ZIP_BASE}zip-0811-q-chain-finality-blocks.md`, away: true },
        { code: 'ZIP-0813', label: 'PQ Accounts', href: `${ZIP_BASE}zip-0813-wallet-pq-account-type.md`, away: true },
        { code: 'ZIP-0033', label: 'Zoo DID', href: `${ZIP_BASE}zip-0033-zoo-did.md`, away: true },
        { code: 'Proofs', label: `${corpus.proofs} verified files`, href: 'https://proofs.zoo.ngo', away: true },
        { code: 'Tools', label: 'Open infrastructure', href: '/infrastructure' },
      ],
    },
    {
      num: '05',
      field: 'Conservation, education & open science',
      title: 'Wildlife AI & Marine Science Learning',
      hue: 'var(--green)',
      summary: `Open machine-learning research for camera-trap population monitoring, few-shot species classification, climate habitat modelling, and differentially private federated wildlife analysis — alongside Blue, our interactive beluga marine-science tutor, and ${corpus.papers} open LaTeX papers at papers.zoo.ngo.`,
      artifacts: [
        { code: 'Paper', label: 'Conservation AI', href: paperById('conservation-ai') ? paperHref(paperById('conservation-ai')!) : WHERE.papers, away: true },
        { code: 'Lean 4', label: 'FederatedWildlife.lean', href: `${PROOF_BASE}lean/AI/FederatedWildlife.lean`, away: true },
        { code: 'Lean 4', label: 'SpeciesClassification.lean', href: `${PROOF_BASE}lean/AI/SpeciesClassification.lean`, away: true },
        { code: 'Paper', label: 'Educational AI', href: paperById('educational-ai') ? paperHref(paperById('educational-ai')!) : WHERE.papers, away: true },
        { code: 'Program', label: 'Conservation science', href: '/conservation' },
        { code: 'Program', label: 'Learn with Blue', href: '/education' },
      ],
    },
  ];

  const ARCHIVES = [
    ...ECOSYSTEM_LINKS.map((item) => ({ label: item.label, detail: item.detail, href: item.href })),
    { label: 'proofs.zoo.ngo', detail: `${corpus.proofs} formal proofs`, href: WHERE.proofs },
    { label: 'huggingface.co/zenlm', detail: `${corpus.models} Zen open models`, href: WHERE.models },
    { label: 'github.com/zooai', detail: 'Open-source repositories', href: 'https://github.com/zooai' },
  ];

  return (
    <Layout>
      <Seo
        title='Zoo Labs Foundation — Open research in AI, consensus, cryptography and conservation'
        description='A 501(c)(3) nonprofit research institution publishing open-source breakthroughs in Proof of AI, Decentralized Semantic Optimization, Zen open models, post-quantum cryptography, formal proofs, and conservation science.'
      />
      {/* The landing opens on the night band and the bar is the top of it. */}
      <Navbar ground='night' />

      {/* The padding lives with the rule in globals.css, not here: an inline style
          wins over the class, so stating it twice meant `.hero` could not decide
          its own height. */}
      <section className='night hero'>
        <div className='container'>
          <div className='hero-two'>
            <div>
              <span className='pill eyebrow'>
                <span>
                  501(c)(3) public charity · EIN <span style={{ whiteSpace: 'nowrap' }}>{ENTITY.ein}</span>
                </span>
              </span>

              <h1 className='mt-6'>
                <span style={{ display: 'block' }}>Intelligence</span>
                <span style={{ display: 'block' }}>for the</span>
                <span style={{ display: 'block' }}>public good.</span>
              </h1>

              <p className='mt-6 text-lg text-secondary' style={{ maxWidth: '46ch' }}>
                {ENTITY.short} is a 501(c)(3) nonprofit research institution inventing and publishing open AI,
                Proof of AI consensus, Decentralized Semantic Optimization, post-quantum cryptography, and
                conservation science — in public repositories anyone can verify.
              </p>

              <p className='mt-4 text-secondary' style={{ maxWidth: '46ch' }}>
                Blue is here, right now — a beluga whale who answers questions about ocean science and about
                the open research below. No account, nothing to install; ask anything.
              </p>

              <div className='mt-8 flex flex-wrap gap-3'>
                <Link href='/donate' className='action' data-fill>
                  Donate
                </Link>
                <a href='https://papers.zoo.ngo' target='_blank' rel='noopener noreferrer' className='action'>
                  Read the research
                  <Away />
                </a>
              </div>
            </div>

            <Portal />
          </div>
        </div>
      </section>

      <div className='container straddle'>
        <ul className='stats' style={{ listStyle: 'none', padding: 0 }}>
          {ACTIVITY.map(({ icon: Icon, value, label, where }) => (
            <li key={label}>
              <Icon size={20} strokeWidth={1.5} style={{ color: 'var(--text-tertiary)' }} aria-hidden />
              <div>
                <p className='stats-num text-2xl md:text-4xl font-bold'>{value}</p>
                <p className='eyebrow mt-1'>{label}</p>
                <div className='mt-1'>
                  <Source href={where}>{`Source: ${label.toLowerCase()}`}</Source>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className='mt-4 text-sm text-secondary' style={{ maxWidth: '64ch' }}>
          Counts of published artifacts read from public repositories at build time — activity, not measures
          of impact. <Link href='/impact'>What we do and do not measure</Link>.
        </p>
      </div>

      <section id='inventions' className='container' style={{ paddingTop: 'var(--section-y-lg)' }}>
        <div className='editorial-head'>
          <div>
            <p className='eyebrow'>What we invented &amp; publish in the open</p>
            <h2 className='mt-3 text-3xl md:text-4xl font-bold'>Published breakthroughs</h2>
          </div>
          <p className='editorial-head-copy text-secondary'>
            Every specification, model repository, paper, and machine-checked proof below is published in the
            open by {ENTITY.short}. Inspect the primary source directly, or{' '}
            <Link href='/programs'>view our four programs</Link> and{' '}
            <Link href='/research'>browse the research archive</Link>.
          </p>
        </div>

        <ol className='dossier mt-8' style={{ listStyle: 'none', padding: 0, margin: 'var(--space-8) 0 0' }}>
          {BREAKTHROUGHS.map((item) => (
            <li key={item.num} className='dossier-item' style={hue(item.hue)}>
              <div className='dossier-index'>
                <span className='dossier-dot' aria-hidden />
                <span className='dossier-num'>{item.num}</span>
              </div>

              <div className='dossier-title-col'>
                <p className='eyebrow'>{item.field}</p>
                <h3 className='mt-2 text-xl font-semibold'>{item.title}</h3>
              </div>

              <div className='dossier-body-col'>
                <p className='dossier-summary'>{item.summary}</p>
                <div className='artifact-row'>
                  {item.artifacts.map((art) =>
                    art.away ? (
                      <a
                        key={`${item.num}-${art.code}-${art.label}`}
                        href={art.href}
                        target='_blank'
                        rel='noopener noreferrer'
                        className='artifact'
                      >
                        <span className='artifact-code'>{art.code}</span>
                        <span>{art.label}</span>
                        <Away />
                      </a>
                    ) : (
                      <Link
                        key={`${item.num}-${art.code}-${art.label}`}
                        href={art.href}
                        className='artifact'
                      >
                        <span className='artifact-code'>{art.code}</span>
                        <span>{art.label}</span>
                      </Link>
                    )
                  )}
                </div>
              </div>
            </li>
          ))}
        </ol>

        <div className='archive-strip mt-6' aria-label='Public research repositories'>
          {ARCHIVES.map((a) => (
            <a
              key={a.label}
              href={a.href}
              target='_blank'
              rel='noopener noreferrer'
              className='archive-link'
            >
              <span className='text-sm font-semibold' style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
                {a.label}
                <Away />
              </span>
              <span className='text-xs text-secondary'>{a.detail}</span>
            </a>
          ))}
        </div>

        <div className='boundary-note mt-6'>
          <div style={{ maxWidth: '64ch' }}>
            <p className='eyebrow'>501(c)(3) public-research boundary</p>
            <p className='mt-2 text-sm text-secondary'>{SEPARATION[1]}</p>
          </div>
          <div className='flex flex-wrap gap-3 shrink-0'>
            <Link href='/governance' className='action'>
              Governance
            </Link>
            <Link href='/transparency' className='action'>
              Transparency
            </Link>
          </div>
        </div>
      </section>

      <section id='participate' className='container' style={{ paddingTop: 'var(--section-y-lg)' }}>
        <div className='editorial-head'>
          <div>
            <p className='eyebrow'>Participate</p>
            <h2 className='mt-3 text-3xl md:text-4xl font-bold'>Get involved</h2>
          </div>
          <p className='editorial-head-copy text-secondary'>
            Every paper, open-weight model, proposal, and formal proof is published in the open. Review the
            proofs, open a pull request, share the archive, or audit our public charity record.
          </p>
        </div>

        <div className='mt-8 grid-cards' style={{ ['--grid-card-min']: '16rem' } as React.CSSProperties}>
          {PARTICIPATE.map(({ icon: Icon, ...item }) => (
            <article key={item.title} className='card-editorial p-6 flex flex-col' style={hue(item.hue)}>
              <span className='disc' data-outline>
                <Icon size={20} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className='mt-5 text-xl font-semibold'>{item.title}</h3>
              <p className='mt-3 text-secondary flex-1'>{item.body}</p>
              <div className='mt-6 flex flex-wrap gap-3'>
                {item.links.map((to) =>
                  to.away ? (
                    <a
                      key={to.label}
                      href={to.href}
                      target='_blank'
                      rel='noopener noreferrer'
                      className='tint'
                    >
                      {to.label}
                      <Away />
                    </a>
                  ) : (
                    <Link key={to.label} href={to.href} className='tint'>
                      {to.label}
                    </Link>
                  )
                )}
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className='container' style={{ paddingBlock: 'var(--section-y-lg)' }}>
        <div
          className='card p-8'
          style={{
            ...hue('var(--blue)'),
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(min(300px, 100%), 1fr))',
            gap: 'var(--space-8)',
            alignItems: 'center',
            background: 'color-mix(in oklab, var(--blue) 7%, #ffffff)',
            borderColor: 'color-mix(in oklab, var(--blue) 18%, transparent)',
          }}
        >
          <div>
            <span className='disc' data-outline>
              <Heart size={20} strokeWidth={1.75} aria-hidden />
            </span>
            <p className='eyebrow mt-5'>
              501(c)(3) public charity · EIN <span style={{ whiteSpace: 'nowrap' }}>{ENTITY.ein}</span>
            </p>
            <h2 className='mt-3 text-2xl md:text-3xl font-bold'>Support the foundation</h2>
            <p className='mt-3 text-secondary' style={{ maxWidth: '46ch' }}>
              {SEPARATION[0]}
            </p>
            <div className='mt-6 flex flex-wrap gap-3'>
              <Link
                href='/donate'
                className='action'
                data-fill
                style={{ ['--fill']: 'var(--blue)' } as React.CSSProperties}
              >
                Donate to the Foundation
              </Link>
              <Link href='/transparency' className='action'>
                Public record
              </Link>
            </div>
          </div>

          <div style={{ width: '100%', maxWidth: 360, marginLeft: 'auto' }}>
            <Blue ratio='4 / 3' />
          </div>
        </div>
      </section>

      <Footer />
    </Layout>
  );
}
