import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import { useCorpus } from '@/config/corpus';
import { FACTS, IRS_RECORD, IRS_SEARCH, RECORD_AS_OF, SEPARATION } from '@/config/foundation';

export default function Governance() {
  const corpus = useCorpus();
  return (
    <Page
      title='Governance'
      eyebrow='How we are run'
      description='The legal entity behind zoo.ngo, what is and is not published about its board, and how research proposals are argued in public.'
      lede='Who the foundation is in law, what has not been published about its board, and the separate public process used to argue research and software decisions.'
    >
      <Band
        title='The legal entity'
        intro={`Read from the IRS record as extracted on ${RECORD_AS_OF}. The IRS's own search is the other place to check it.`}
      >
        <dl className='grid-cards'>
          {FACTS.map((f) => (
            <div key={f.label} className='card p-5'>
              <dt className='text-xs tracking-wide text-muted'>{f.label}</dt>
              <dd className='mt-2 text-xl font-bold'>{f.value}</dd>
              <div className='mt-2'>
                <Source href={f.source}>Source</Source>
              </div>
            </div>
          ))}
        </dl>
        <p className='mt-6 flex flex-wrap gap-6'>
          <Source href={IRS_RECORD}>Public record on ProPublica</Source>
          <Source href={IRS_SEARCH}>IRS Tax Exempt Organization Search</Source>
        </p>
      </Band>

      <Band title='Board and officers'>
        <p className='text-secondary' style={{ maxWidth: '60ch' }}>
          A board roster has not been published on this site. The IRS record will list
          officers once a Form 990 is public. What is and is not yet published is on the{' '}
          <Link href='/transparency'>transparency page</Link>.
        </p>
      </Band>

      <Band title='How research decisions are argued in public' intro='Zoo Improvement Proposals, or ZIPs.'>
        <div style={{ maxWidth: '60ch' }} className='text-secondary'>
          <p>
            The ZIPs repository describes the process as: write the ZIP, open a pull request,
            take review, land it. ZIP-0, which is itself a Meta proposal, gives the lifecycle as
            Idea, Draft, Review, Last Call (14 days), Final, Superseded, and names three types:
            Standards Track, Meta (process and governance) and Informational.
          </p>
          <p className='mt-4'>
            A ZIP&rsquo;s status is recorded only in its own frontmatter. Draft means proposed
            with no implementation, or describing an experiment. Final means the thing it
            specifies exists in code, and the ZIP names where. Living means a policy or registry
            that is amended and never finalises.
          </p>
          <p className='mt-4'>
            There are {corpus.proposals} proposals in the repository. That is a count of
            documents, not a measure of what any of them achieved.
          </p>
          <p className='mt-4'>
            ZIPs govern the open research and software. They do not govern the corporation: its
            legal governance is that of the entity above.
          </p>
          <p className='mt-4'>
            <Source href='https://zips.zoo.ngo'>Read the proposals at zips.zoo.ngo</Source>
          </p>
        </div>
      </Band>

      <Band title='Boundaries'>
        <div className='card p-6' style={{ maxWidth: '64ch' }}>
          {SEPARATION.map((s) => (
            <p key={s} className='text-secondary mt-2'>
              {s}
            </p>
          ))}
        </div>
        <p className='mt-6'>
          <Link href='/donate' className='action' data-fill>
            Donate
          </Link>
        </p>
      </Band>
    </Page>
  );
}
