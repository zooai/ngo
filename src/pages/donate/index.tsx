import React from 'react';
import Link from 'next/link';
import Page, { Band } from '@/components/Page';
import GiveChannels from '@/components/governance/GiveChannels';
import { CONTACT, ENTITY, SEPARATION } from '@/config/foundation';

const receipts = CONTACT.find((c) => c.address === 'hello@zoo.ngo') ?? CONTACT[0];

export default function Donate() {
  return (
    <Page
      title='Donate'
      eyebrow='Give'
      description={`Give to ${ENTITY.name}: the giving channels, receipts, and what donations are and are not.`}
      lede={`Each channel below goes to ${ENTITY.short} and to nothing else.`}
    >
      <Band title='Ways to give'>
        <GiveChannels />
      </Band>

      <Band title='Receipts and deductibility'>
        <ul className='text-secondary' style={{ maxWidth: '60ch', paddingLeft: '1.25rem', listStyle: 'disc' }}>
          <li style={{ listStyle: 'disc', display: 'list-item' }}>{SEPARATION[0]}</li>
          <li style={{ listStyle: 'disc', display: 'list-item' }}>
            For a receipt, write to <a href={`mailto:${receipts.address}`}>{receipts.address}</a>{' '}
            with the date and amount of your gift.
          </li>
          <li style={{ listStyle: 'disc', display: 'list-item' }}>
            No accounting of how gifts are spent has been published yet; see{' '}
            <Link href='/transparency'>transparency</Link>.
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
