import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import Facts from '@/components/governance/Facts';
import { useCorpus } from '@/config/corpus';
import { ENTITY, RECORDS, RECORD_AS_OF, SEPARATION } from '@/config/foundation';
import { WHERE } from '@/config/sources';

/**
 * What can be checked, and where to check it. The records and their status
 * are read from foundation.ts; this page never asserts whether a return has
 * been filed, only what the public record holds as of the extract it names.
 */
export default function Transparency() {
  const corpus = useCorpus();
  return (
    <Page
      title='Transparency'
      eyebrow='Public record'
      description={`${ENTITY.name}: registration, the records that exist and the ones not yet published, with links to the public record.`}
      lede='Everything on this page can be checked somewhere that is not this page. Where a document is not published, it says so.'
    >
      <Band title='Registration' intro={`As read from the IRS record, extract of ${RECORD_AS_OF}.`}>
        <Facts />
      </Band>

      <Band title='Records' intro='Each record the foundation would be expected to publish, and its status.'>
        <ul style={{ listStyle: 'none', padding: 0, margin: 0, maxWidth: '80ch' }}>
          {RECORDS.map((r) => (
            <li
              key={r.name}
              className='py-4'
              style={{ borderTop: '1px solid rgba(127,127,127,.3)', display: 'flex', flexWrap: 'wrap', gap: '4px 24px', justifyContent: 'space-between' }}
            >
              <div style={{ flex: '1 1 18rem' }}>
                <h3 className='font-bold'>{r.name}</h3>
                <p className='text-secondary mt-1'>{r.status}</p>
              </div>
              {r.href && <Source href={r.href}>View record</Source>}
            </li>
          ))}
        </ul>
        <p className='mt-6 text-secondary' style={{ maxWidth: '60ch' }}>
          A record that is not published is not linked. The board is covered on the{' '}
          <Link href='/governance'>governance page</Link>.
        </p>
      </Band>

      <Band
        title='Published research'
        intro='Research is the output that can be shown today. The counts are the number of items in the public repositories, not a measure of impact.'
      >
        <div className='grid-cards'>
          <article className='card p-6'>
            <p className='text-4xl font-black'>{corpus.papers}</p>
            <h3 className='mt-2 text-lg font-bold'>Papers</h3>
            <a href={WHERE.papers} className='mt-3 inline-flex font-bold'>Read the papers</a>
          </article>
          <article className='card p-6'>
            <p className='text-4xl font-black'>{corpus.proposals}</p>
            <h3 className='mt-2 text-lg font-bold'>Improvement proposals</h3>
            <a href={WHERE.proposals} className='mt-3 inline-flex font-bold'>Read the proposals</a>
          </article>
          <article className='card p-6'>
            <p className='text-4xl font-black'>{corpus.models}</p>
            <h3 className='mt-2 text-lg font-bold'>Models</h3>
            <a href={WHERE.models} className='mt-3 inline-flex font-bold'>Browse the models</a>
          </article>
        </div>
      </Band>

      <Band title='Giving'>
        <div className='card p-8 flex flex-wrap items-center justify-between gap-6'>
          <p className='text-secondary' style={{ maxWidth: '52ch' }}>
            {SEPARATION[0]} No accounting of how gifts are spent has been published.
          </p>
          <Link href='/donate' className='action' data-fill>
            Donate
          </Link>
        </div>
      </Band>
    </Page>
  );
}
