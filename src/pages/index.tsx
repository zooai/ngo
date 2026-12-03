import React from 'react';
import Link from 'next/link';
import {
  BookOpen,
  Boxes,
  FileText,
  GitPullRequest,
  Heart,
  Layers,
  Leaf,
  Lock,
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
import { WHERE } from '@/config/sources';

/**
 * Every number on this page is the length of a list the foundation published,
 * read by src/config/corpus.ts, labelled as activity and linked to the place
 * it was counted. None of them measures impact; /impact says so.
 *
 * The page is two grounds. The night carries the header and the hero, which is
 * where Blue is; the paper carries everything after it; and the numbers sit
 * across the seam, the only element that belongs to both.
 */

/** A custom property, typed. --hue is what a card is coloured with. */
const hue = (value: string) => ({ ['--hue']: value }) as React.CSSProperties;

const PILLARS = [
  {
    icon: Layers,
    hue: 'var(--blue)',
    title: 'Artificial intelligence & open models',
    body: 'Open-weight Zen models on Hugging Face, decentralized training and semantic optimization research, Hamiltonian language models, and AI education through Blue.',
    href: '/models',
    cta: 'Explore open models',
  },
  {
    icon: Boxes,
    hue: 'var(--night)',
    title: 'Blockchain & decentralized systems',
    body: 'Open consensus research including Proof of AI, numbered Zoo Improvement Proposals (ZIPs), verifiable compute, and decentralized science specifications in public repositories.',
    href: '/research/#proposals',
    cta: 'Explore proposals & proofs',
  },
  {
    icon: Lock,
    hue: 'var(--pink)',
    title: 'Cryptography & formal verification',
    body: 'Research on post-quantum cryptography (ML-KEM, ML-DSA, SLH-DSA), zero-knowledge proofs, fully homomorphic encryption, threshold signatures, and machine-checked Lean 4 and Halmos proofs.',
    href: '/infrastructure',
    cta: 'Explore proofs & tools',
  },
  {
    icon: Leaf,
    hue: 'var(--green)',
    title: 'Conservation, ethics & public goods',
    body: 'Open machine-learning research for wildlife monitoring and habitat modelling, interactive ocean education with Blue, and transparent open standards built for the public good.',
    href: '/conservation',
    cta: 'Explore conservation',
  },
];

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
    body: 'Everything we publish is open source. Review machine-checked Lean 4 and Halmos proofs, open pull requests on GitHub, or author a Zoo Improvement Proposal.',
    links: [
      { label: 'GitHub (zooai)', href: 'https://github.com/zooai', away: true },
      { label: 'Write a ZIP', href: 'https://zips.zoo.ngo', away: true },
    ],
  },
  {
    icon: BookOpen,
    hue: 'var(--blue)',
    title: 'Explore & share the research',
    body: 'Read our open papers and Zen models, learn ocean science with Blue, follow public updates, or share the archive with fellow researchers.',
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
  return (
    <Layout>
      <Seo
        title='Zoo Labs Foundation — Open research in AI, blockchain, cryptography and conservation'
        description='A 501(c)(3) nonprofit research institution publishing open-source work across artificial intelligence, blockchain systems, cryptography, and conservation science: papers, open models, proposals and machine-checked proofs.'
      />
      {/* The landing opens on the night band and the bar is the top of it. */}
      <Navbar ground="night" />

      {/* The padding lives with the rule in globals.css, not here: an inline style
          wins over the class, so stating it twice meant `.hero` could not decide
          its own height. */}
      <section className='night hero'>
        <div className='container'>
          <div className='hero-two'>
            <div>
              <span className='pill eyebrow'>
                <span>
                  501(c)(3) public charity • EIN <span style={{ whiteSpace: 'nowrap' }}>{ENTITY.ein}</span>
                </span>
              </span>

              <h1 className='mt-6'>
                <span style={{ display: 'block' }}>Intelligence</span>
                <span style={{ display: 'block' }}>for the</span>
                <span style={{ display: 'block' }}>public good.</span>
              </h1>

              <p className='mt-6 text-lg text-secondary' style={{ maxWidth: '46ch' }}>
                {ENTITY.short} is a 501(c)(3) nonprofit research institution publishing open-source work
                across artificial intelligence, blockchain systems, cryptography, and conservation
                science — as papers, open-weight models, proposals, and machine-checked proofs.
              </p>

              <p className='mt-4 text-secondary' style={{ maxWidth: '46ch' }}>
                Blue is here, right now — a beluga whale who answers questions about the ocean and
                about the research below it. No account, nothing to install; ask it anything.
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
              <Icon size={22} strokeWidth={1.5} style={{ color: 'var(--text-tertiary)' }} aria-hidden />
              <div>
                <p className='text-2xl md:text-4xl font-bold'>{value}</p>
                <p className='eyebrow mt-1'>{label}</p>
                <div className='mt-1'>
                  <Source href={where}>{`Source: ${label.toLowerCase()}`}</Source>
                </div>
              </div>
            </li>
          ))}
        </ul>
        <p className='mt-4 text-sm text-secondary' style={{ maxWidth: '64ch' }}>
          These are counts of published work, not measures of impact.{' '}
          <Link href='/impact'>What we do and do not measure</Link>.
        </p>
      </div>

      <section id='programs' className='container' style={{ paddingTop: 'var(--section-y-lg)' }}>
        <div style={{ maxWidth: '60ch' }}>
          <p className='eyebrow'>What we work on</p>
          <h2 className='mt-3 text-3xl md:text-4xl font-bold'>Open-source nonprofit research</h2>
          <p className='mt-4 text-secondary'>
            As a 501(c)(3) public charity, {ENTITY.short} publishes public-interest research across four
            areas.{' '}
            <Link href='/programs'>See each program with its papers, models and code</Link>, or{' '}
            <Link href='/research'>browse the research archive</Link>.
          </p>
        </div>

        <div className='mt-12 grid-cards' style={{ ['--grid-card-min']: '15rem' } as React.CSSProperties}>
          {PILLARS.map(({ icon: Icon, ...p }) => (
            <article
              key={p.title}
              className='card p-8 flex flex-col'
              style={{ ...hue(p.hue), background: '#ffffff' }}
            >
              <span className='disc'>
                <Icon size={20} strokeWidth={1.75} aria-hidden />
              </span>
              <h3 className='mt-5 text-xl font-semibold'>{p.title}</h3>
              <p className='mt-3 text-secondary flex-1'>{p.body}</p>
              <Link href={p.href} className='tint mt-6' style={{ alignSelf: 'flex-start' }}>
                {p.cta}
              </Link>
            </article>
          ))}
        </div>
      </section>

      <section id='participate' className='container' style={{ paddingTop: 'var(--section-y-lg)' }}>
        <div style={{ maxWidth: '60ch' }}>
          <p className='eyebrow'>Participate</p>
          <h2 className='mt-3 text-3xl md:text-4xl font-bold'>Get involved</h2>
          <p className='mt-4 text-secondary'>
            Every paper, model, proposal and proof is published in the open. Contribute to the code,
            read and share the research, or inspect our public record.
          </p>
        </div>

        <div className='mt-12 grid-cards' style={{ ['--grid-card-min']: '16rem' } as React.CSSProperties}>
          {PARTICIPATE.map(({ icon: Icon, ...item }) => (
            <article
              key={item.title}
              className='card p-6 flex flex-col'
              style={{ ...hue(item.hue), background: '#ffffff' }}
            >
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
              501(c)(3) public charity • EIN <span style={{ whiteSpace: 'nowrap' }}>{ENTITY.ein}</span>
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
