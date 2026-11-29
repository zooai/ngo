import React from 'react';
import Link from 'next/link';
import Page, { Band } from '@/components/Page';
import GiveChannels from '@/components/governance/GiveChannels';
import { CONTACT, ENTITY, SEPARATION } from '@/config/foundation';

const receipts = CONTACT[0];

export default function Donate() {
  return (
    <Page
      title='Donate'
      eyebrow='Give'
      description={`Give to ${ENTITY.name}: the three channels, receipts, and what donations are and are not.`}
      lede={`These are the only ways to give to ${ENTITY.short}. Each goes to the foundation and to nothing else.`}
    >
      <Band title='Ways to give'>
        <GiveChannels />
      </Band>

      <Band title='What a gift funds'>
        <p className='text-secondary' style={{ maxWidth: '60ch' }}>
          The foundation&rsquo;s open research and its publication: the papers, proposals and
          models listed on <Link href='/research'>the research page</Link>. The{' '}
          <Link href='/impact'>impact page</Link> sets out what has been published so far. The
          foundation has not published an accounting of how gifts are spent; see{' '}
          <Link href='/transparency'>transparency</Link> for the records that exist and the
          ones that do not yet.
        </p>
      </Band>

      <Band title='Receipts and deductibility'>
        <ul className='text-secondary' style={{ maxWidth: '60ch', paddingLeft: '1.25rem', listStyle: 'disc' }}>
          <li>{SEPARATION[0]}</li>
          <li>
            For a receipt, write to <a href={`mailto:${receipts.address}`}>{receipts.address}</a>{' '}
            with the date and amount of your gift.
          </li>
        </ul>
      </Band>

      <Band title='What a donation is not'>
        <div className='card p-6' style={{ maxWidth: '64ch' }}>
          <p className='text-secondary'>{SEPARATION[1]}</p>
        </div>
      </Band>
    </Page>
  );
}
