import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import { useCorpus } from '@/config/corpus';
import { FACTS, IRS_RECORD, IRS_SEARCH, RECORDS, RECORD_AS_OF } from '@/config/foundation';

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
      description="Zoo Labs Foundation's registration, the records that exist and the ones not yet published, with links to the public record."
      lede='Everything on this page can be checked somewhere that is not this page. Where a document is not published, it says so.'
    >
      <Band title='Registration' intro={`As read from the IRS record, extract of ${RECORD_AS_OF}.`}>
        <dl className='grid-cards'>
          {FACTS.map((f) => (
            <div key={f.label} className='card p-5'>
              <dt className='text-xs tracking-wide text-muted'>{f.label}</dt>
              <dd className='mt-2 text-xl font-bold'>{f.value}</dd>
            </div>
          ))}
        </dl>
        <p className='mt-6 flex flex-wrap gap-6'>
          <Source href={IRS_RECORD}>Look us up in the IRS public record</Source>
          <Source href={IRS_SEARCH}>IRS Tax Exempt Organization Search</Source>
        </p>
      </Band>

      <Band title='Records' intro='Each record the foundation would be expected to publish, and its status.'>
        <div style={{ overflowX: 'auto' }}>
          <table style={{ width: '100%', borderCollapse: 'collapse', minWidth: 480 }}>
            <thead>
              <tr className='text-left text-sm text-muted'>
                <th scope='col' className='p-3'>Record</th>
                <th scope='col' className='p-3'>Status</th>
                <th scope='col' className='p-3'>Link</th>
              </tr>
            </thead>
            <tbody>
              {RECORDS.map((r) => (
                <tr key={r.name} style={{ borderTop: '1px solid rgba(127,127,127,.3)' }}>
                  <th scope='row' className='p-3 text-left font-bold'>{r.name}</th>
                  <td className='p-3 text-secondary'>{r.status}</td>
                  <td className='p-3'>
                    {r.href ? <Source href={r.href}>View record</Source> : <span className='text-secondary'>None</span>}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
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
            <a href='https://papers.zoo.ngo' className='mt-3 inline-flex font-bold'>Read the papers</a>
          </article>
          <article className='card p-6'>
            <p className='text-4xl font-black'>{corpus.proposals}</p>
            <h3 className='mt-2 text-lg font-bold'>Improvement proposals</h3>
            <a href='https://zips.zoo.ngo' className='mt-3 inline-flex font-bold'>Read the proposals</a>
          </article>
          <article className='card p-6'>
            <p className='text-4xl font-black'>{corpus.models}</p>
            <h3 className='mt-2 text-lg font-bold'>Models</h3>
            <a href='https://huggingface.co/zenlm' className='mt-3 inline-flex font-bold'>Browse the models</a>
          </article>
        </div>
      </Band>

      <Band title='Giving'>
        <div className='card p-8 flex flex-wrap items-center justify-between gap-6'>
          <p className='text-secondary' style={{ maxWidth: '52ch' }}>
            Gifts to Zoo Labs Foundation Inc. are tax-deductible to the extent the law allows.
            No accounting of how gifts are spent has been published.
          </p>
          <Link href='/donate' className='action' data-fill>
            Donate
          </Link>
        </div>
      </Band>
    </Page>
  );
}
