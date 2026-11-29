import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import { PUBLISHED, useCorpus } from '@/config/corpus';
import { WHERE } from '@/config/sources';
import { IRS_RECORD, RECORDS, SEPARATION } from '@/config/foundation';

/**
 * Two things, kept apart: what has been published (activity) and what has been
 * independently documented as an outcome (none yet).
 *
 * This page used to claim $12.3M in conservation funding, 15,420 animals
 * rescued, 284,000 volunteer hours, deployment to 200+ sites, 15 million images
 * analysed and 98% accuracy. The foundation's IRS determination is dated June
 * 2025 and the public record carries no filing; none of those things happened.
 */

/** Hugging Face gives an ISO timestamp; the day is what is sourced. */
const day = (iso: string) =>
  new Date(iso).toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });

const byDate = [...PUBLISHED.models].sort((a, b) => a.created.localeCompare(b.created));
const FIRST = byDate[0];
const LATEST = byDate[byDate.length - 1];

const EVIDENCE = [
  'A peer-reviewed publication, by someone other than the foundation, that cites and uses the work.',
  'A field deployment with a named partner, backed by that partner’s own report.',
  'An audited programme report: audited financial statements and a Form 990 that show what was spent on what.',
  'An independent evaluation or replication of a method, published where others can read it.',
];

export default function Impact() {
  const corpus = useCorpus();
  const rows: { count: number; what: string; href: string; where: string }[] = [
    { count: corpus.papers, what: 'papers', href: WHERE.papers, where: 'github.com/zoo-apps/papers' },
    { count: corpus.proposals, what: 'improvement proposals', href: WHERE.proposals, where: 'github.com/zoo-apps/ZIPs' },
    { count: corpus.models, what: 'open models', href: WHERE.models, where: 'huggingface.co/zenlm' },
    { count: corpus.proofs, what: 'machine-checked proofs', href: WHERE.proofs, where: 'proofs.zoo.ngo' },
  ];

  return (
    <Page
      title='Impact'
      eyebrow='What we can show'
      description='What Zoo Labs Foundation has published, kept apart from outcomes, and what would count as evidence of impact.'
      lede='We are a research foundation, and this page keeps two things apart: what we have published, which we can count, and what that work has changed in the world, which we cannot yet show.'
    >
      <Band
        id='activity'
        title='Activity: what has been published'
        intro='Counts of what exists in the places it is published. Activity is not impact: a paper or a model existing says nothing about whether anyone used it or what came of it.'
      >
        <div className='grid-cards'>
          {rows.map((r) => (
            <div key={r.what} className='card p-6'>
              <p className='text-4xl font-bold'>{r.count}</p>
              <p className='mt-2 font-bold'>{r.what}</p>
              <p className='mt-3'>
                <Source href={r.href}>{r.where}</Source>
              </p>
            </div>
          ))}
        </div>

        <div className='mt-12' style={{ maxWidth: '60ch' }}>
          <h3 className='text-xl font-bold'>Dates we can source</h3>
          <ul className='mt-3 text-secondary' style={{ paddingLeft: '1.25rem', listStyle: 'disc' }}>
            <li className='mt-2'>
              The earliest model repository under zenlm, <code>{FIRST.id}</code>, was created on {day(FIRST.created)}.
            </li>
            <li className='mt-2'>
              The most recent, <code>{LATEST.id}</code>, was created on {day(LATEST.created)}.
            </li>
            <li className='mt-2'>
              The foundation’s IRS ruling is dated June 2025. <Source href={IRS_RECORD}>IRS record</Source>
            </li>
          </ul>
          <p className='mt-4 text-secondary'>
            Creation dates are those Hugging Face reports for each repository. We hold no comparable dates for papers
            or proposals, so we give none.
          </p>
        </div>
      </Band>

      <Band
        id='outcomes'
        title='Documented outcomes'
        intro={
          <>
            <p>
              There are none on record. We have no independent evidence that this work has changed a conservation or
              education outcome, and we will not suggest otherwise.
            </p>
            <p className='mt-4'>What would count as evidence:</p>
          </>
        }
      >
        <ul className='text-secondary' style={{ maxWidth: '60ch', paddingLeft: '1.25rem', listStyle: 'disc' }}>
          {EVIDENCE.map((e) => (
            <li key={e} className='mt-2'>
              {e}
            </li>
          ))}
        </ul>
        <p className='mt-6' style={{ maxWidth: '60ch' }}>
          When one exists it will be listed here with a link to the evidence itself. If you know of one we have
          missed, write to research@zoo.ngo.
        </p>
      </Band>

      <Band id='not-yet' title='What we have not done yet'>
        <div className='card p-8' style={{ borderLeft: '10px solid var(--yellow)', maxWidth: '68ch' }}>
          <p className='text-secondary'>
            We have not run a rescue operation, funded a sanctuary, or deployed a sensor network. These records do not
            exist yet:
          </p>
          <ul className='mt-3 text-secondary' style={{ paddingLeft: '1.25rem', listStyle: 'disc' }}>
            {RECORDS.filter((r) => !r.href).map((r) => (
              <li key={r.name} className='mt-2'>
                {r.name}: {r.status}
              </li>
            ))}
          </ul>
          <p className='mt-3 text-secondary'>
            Until they do, this page is short, and that is its honest length. See{' '}
            <Link href='/transparency'>registration and filings</Link>, and the research we have published in{' '}
            <Link href='/conservation'>conservation</Link> and <Link href='/education'>education</Link>.
          </p>
        </div>
      </Band>

      <Band id='give' title='Support the research'>
        <div className='card p-8' style={{ maxWidth: '68ch' }}>
          {SEPARATION.map((line) => (
            <p key={line} className='text-secondary mt-2'>
              {line}
            </p>
          ))}
          <p className='mt-6'>
            <Link href='/donation' className='action' data-fill>
              Donate
            </Link>
          </p>
        </div>
      </Band>
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
