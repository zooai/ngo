import React from 'react';
import Link from 'next/link';
import Page, { Band } from '@/components/Page';
import Facts from '@/components/governance/Facts';
import { RECORD_AS_OF, SEPARATION } from '@/config/foundation';

export default function Governance() {
  return (
    <Page
      title='Governance'
      eyebrow='How we are run'
      description='The legal entity behind zoo.ngo, what the public record shows about its officers, and the boundaries the foundation keeps.'
      lede='Who the foundation is in law, what is and is not published about its board, and what a donation is not.'
    >
      <Band title='The legal entity' intro={`Read from the IRS record as extracted on ${RECORD_AS_OF}.`}>
        <Facts />
      </Band>

      <Band title='Board and officers'>
        <p className='text-secondary' style={{ maxWidth: '60ch' }}>
          A board roster has not been published on this site. A Form 990 lists officers; none
          is in the public record yet. What is and is not yet published is on the{' '}
          <Link href='/transparency'>transparency page</Link>.
        </p>
      </Band>

      <Band title='Research proposals'>
        <p className='text-secondary' style={{ maxWidth: '60ch' }}>
          Research and software proposals are published at zips.zoo.ngo; see the{' '}
          <Link href='/research'>research page</Link>.
        </p>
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
