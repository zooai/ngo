import React from 'react';
import { Source } from '@/components/Page';
import { FACTS, IRS_RECORD, IRS_SEARCH } from '@/config/foundation';

/** The entity's facts from foundation.ts, with one pair of links to the record they were read from. */
export default function Facts() {
  return (
    <>
      <dl className='grid-cards' style={{ margin: 0 }}>
        {FACTS.map((f) => (
          <div key={f.label} className='card p-5'>
            <dt className='text-xs tracking-wide text-muted'>{f.label}</dt>
            <dd className='mt-2 text-xl font-bold' style={{ margin: 0, marginTop: 8 }}>
              {f.value}
            </dd>
          </div>
        ))}
      </dl>
      <p className='mt-6 flex flex-wrap gap-6'>
        <Source href={IRS_RECORD}>All of these, in the IRS record on ProPublica</Source>
        <Source href={IRS_SEARCH}>IRS Tax Exempt Organization Search</Source>
      </p>
    </>
  );
}
