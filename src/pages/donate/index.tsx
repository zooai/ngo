import React from 'react';
import Link from 'next/link';
import Page, { Band, List } from '@/components/Page';
import GiveChannels from '@/components/governance/GiveChannels';
import { CONTACT, ENTITY, SEPARATION } from '@/config/foundation';

const receipts = CONTACT.find((c) => /receipts/i.test(c.purpose)) ?? CONTACT[0];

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
        <List
          items={[
            SEPARATION[0],
            <>
              For a receipt, write to <a href={`mailto:${receipts.address}`}>{receipts.address}</a> with
              the date and amount of your gift.
            </>,
            <>
              No accounting of how gifts are spent has been published yet; see{' '}
              <Link href='/transparency'>transparency</Link>.
            </>,
          ]}
        />
      </Band>

      <Band title='What a donation is not'>
        <div className='card p-6' style={{ maxWidth: '64ch' }}>
          <p className='text-secondary'>{SEPARATION[1]}</p>
        </div>
      </Band>
    </Page>
  );
}
