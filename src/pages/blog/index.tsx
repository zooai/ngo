import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import Away from '@/components/Away';
import { useCorpus } from '@/config/corpus';
import { JOURNAL_POSTS } from '@/config/journal';
import { WHERE } from '@/config/sources';

/**
 * Zoo Labs Foundation Research Journal (/blog).
 *
 * Editorial dispatches, launch theses, and lineage notes explaining how the
 * foundation's open-weight models, papers, improvement proposals, and formal
 * proofs fit together as reproducible public-good science.
 */

export default function BlogIndex() {
  const corpus = useCorpus();

  return (
    <Page
      title='Research Journal'
      eyebrow='Dispatches & theses'
      description='Launch theses, open-weight model lineage notes, and DeAI/DeSci research essays from Zoo Labs Foundation.'
      lede={
        <>
          Long-form research notes and architectural theses from Zoo Labs Foundation. Every dispatch points back to the
          primary public record — open papers at{' '}
          <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
            papers.zoo.ngo
          </a>
          , community-reviewed ZIPs at{' '}
          <a href={WHERE.proposals} target='_blank' rel='noopener noreferrer'>
            zips.zoo.ngo
          </a>
          , machine-checked Lean 4 proofs at{' '}
          <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer'>
            proofs.zoo.ngo
          </a>
          , and open weights at{' '}
          <a href={WHERE.models} target='_blank' rel='noopener noreferrer'>
            huggingface.co/zenlm
          </a>
          .
        </>
      }
    >
      <Band id='featured' title='Published dispatches'>
        <div className='space-y-6'>
          {JOURNAL_POSTS.map((post) => (
            <article key={post.slug} className='card-editorial p-8'>
              <div className='flex flex-wrap items-center gap-3'>
                <span className='pill eyebrow'>{post.eyebrow}</span>
                <span className='text-xs text-muted'>{post.date}</span>
                <span className='text-xs text-muted'>· {post.readingTime}</span>
              </div>

              <h3 className='mt-4 text-2xl md:text-3xl font-bold'>
                <Link href={post.href} style={{ textDecoration: 'none' }}>
                  {post.title}
                </Link>
              </h3>

              <p className='mt-3 text-lg text-secondary' style={{ maxWidth: '64ch' }}>
                {post.subtitle}
              </p>

              <p className='mt-4 text-secondary' style={{ maxWidth: '66ch', lineHeight: 1.65 }}>
                {post.summary}
              </p>

              <div className='mt-6 flex flex-wrap gap-2'>
                {post.tags.map((tag) => (
                  <span key={tag} className='pill'>
                    {tag}
                  </span>
                ))}
              </div>

              <div className='mt-6 flex flex-wrap gap-3'>
                <Link href={post.href} className='action' data-fill>
                  Read the launch thesis
                </Link>
                <Link href='/models' className='action'>
                  Browse {corpus.models} open models
                </Link>
                <Link href='/research' className='action'>
                  Explore {corpus.papers} papers
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Band>

      <Band
        id='archives'
        title='Primary public archives'
        intro='Dispatches summarize and connect the work; every formal claim lives in the primary open repositories below.'
      >
        <div className='archive-strip' aria-label='Primary Zoo Labs Foundation archives'>
          <a href={WHERE.papers} target='_blank' rel='noopener noreferrer' className='archive-link'>
            <span className='text-sm font-semibold' style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              papers.zoo.ngo
              <Away />
            </span>
            <span className='text-xs text-secondary'>{corpus.papers} open LaTeX papers</span>
          </a>
          <a href={WHERE.proposals} target='_blank' rel='noopener noreferrer' className='archive-link'>
            <span className='text-sm font-semibold' style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              zips.zoo.ngo
              <Away />
            </span>
            <span className='text-xs text-secondary'>{corpus.proposals} numbered ZIP specifications</span>
          </a>
          <a href={WHERE.proofs} target='_blank' rel='noopener noreferrer' className='archive-link'>
            <span className='text-sm font-semibold' style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              proofs.zoo.ngo
              <Away />
            </span>
            <span className='text-xs text-secondary'>93 Lean 4 proof modules ({corpus.proofs} linked files)</span>
          </a>
          <a href={WHERE.models} target='_blank' rel='noopener noreferrer' className='archive-link'>
            <span className='text-sm font-semibold' style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              huggingface.co/zenlm
              <Away />
            </span>
            <span className='text-xs text-secondary'>{corpus.models} Zen open-weight repositories</span>
          </a>
          <a href='https://github.com/zenlm' target='_blank' rel='noopener noreferrer' className='archive-link'>
            <span className='text-sm font-semibold' style={{ display: 'inline-flex', alignItems: 'center', gap: 5 }}>
              github.com/zenlm
              <Away />
            </span>
            <span className='text-xs text-secondary'>Zen LM code &amp; evaluation tooling</span>
          </a>
        </div>
        <p className='mt-6 text-sm text-secondary'>
          <Source href={WHERE.papersSource}>Papers LaTeX source on GitHub</Source>
        </p>
      </Band>
    </Page>
  );
}
