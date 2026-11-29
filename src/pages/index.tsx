import React from 'react';
import Link from 'next/link';
import { Boxes, FileText, GraduationCap, Heart, Layers, Leaf, ShieldCheck, TrendingUp } from 'lucide-react';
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
 * read by src/config/corpus.tsx, labelled as activity and linked to the place
 * it was counted. None of them measures impact; /impact says so.
 *
 * The page is two grounds. The night carries the header and the hero, which is
 * where Blue is; the paper carries everything after it; and the numbers sit
 * across the seam, the only element that belongs to both.
 */

/** A custom property, typed. --hue is what a card is coloured with. */
const hue = (value: string) => ({ ['--hue']: value }) as React.CSSProperties;

const PROGRAMS = [
  {
    icon: Leaf,
    hue: 'var(--green)',
    title: 'Conservation science',
    body: 'Papers on monitoring wildlife and habitats with machine learning, from species classification to habitat modelling.',
    href: '/conservation',
    cta: 'Explore conservation',
  },
  {
    icon: Layers,
    hue: 'var(--blue)',
    title: 'Open intelligence',
    body: 'The Zen family of open-weight models on Hugging Face, with base models and licences listed on the models page.',
    href: '/models',
    cta: 'Explore models',
  },
  {
    icon: GraduationCap,
    hue: 'var(--pink)',
    title: 'Education',
    body: 'Blue, the beluga on this page who answers questions about the ocean, and a paper on AI tutors across school subjects.',
    href: '/education',
    cta: 'Explore education',
  },
  {
    icon: Boxes,
    hue: 'var(--night)',
    title: 'Open infrastructure',
    body: 'Gym, an open-source model-training platform, and machine-checked proofs published at proofs.zoo.ngo.',
    href: '/infrastructure',
    cta: 'Explore infrastructure',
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
        title='Zoo Labs Foundation — Intelligence for the public good'
        description='A 501(c)(3) nonprofit research institution publishing open AI and conservation research: papers, open models, proposals and machine-checked proofs.'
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
                {ENTITY.short} is a nonprofit research institution. It publishes open AI and
                conservation research: papers, open-weight models, proposals and machine-checked proofs.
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

      <div className='container straddle' style={{ animation: 'none' }}>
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
          <Link href='/impact' style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>What we do and do not measure</Link>.
        </p>
      </div>

      <section id='programs' className='container' style={{ paddingTop: 'var(--section-y-lg)' }}>
        <div style={{ maxWidth: '58ch' }}>
          <h2 className='text-3xl md:text-4xl font-bold'>Research and programs</h2>
          <p className='mt-4 text-secondary'>
            The foundation&apos;s published work falls into four programs.{' '}
            <Link href='/programs' style={{ textDecoration: 'underline', textUnderlineOffset: 3 }}>See each program with its papers, models and code</Link>.
          </p>
        </div>

        <div className='mt-12 grid-cards' style={{ ['--grid-card-min']: '15rem' } as React.CSSProperties}>
          {PROGRAMS.map(({ icon: Icon, ...p }) => (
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

      <section className='container' style={{ paddingBlock: 'var(--section-y-lg)' }}>
        <div
          className='card p-8'
          style={{
            ...hue('var(--blue)'),
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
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
            <h2 className='mt-5 text-2xl md:text-3xl font-bold'>Support the foundation</h2>
            <p className='mt-3 text-secondary' style={{ maxWidth: '44ch' }}>
              {SEPARATION[0]}
            </p>
            <Link
              href='/donate'
              className='action mt-6'
              data-fill
              style={{ ['--fill']: 'var(--blue)' } as React.CSSProperties}
            >
              Donate to the Foundation
            </Link>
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
