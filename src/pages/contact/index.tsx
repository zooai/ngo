import React from 'react';
import Page, { Band } from '@/components/Page';
import Away from '@/components/Away';
import { CONTACT } from '@/config/foundation';

export default function Contact() {
  return (
    <Page
      title='Contact'
      eyebrow='Reach the foundation'
      description='Email addresses for Zoo Labs Foundation, by purpose, and where to report an issue with its published code.'
      lede='Write to the address that matches your purpose. Addresses are by function, so a message reaches whoever holds the job today.'
    >
      <Band title='Email'>
        <dl className='grid-cards' style={{ margin: 0, marginTop: 'var(--space-6)' }}>
          {CONTACT.map((c) => (
            <div key={c.address} className='card p-6' style={{ background: '#ffffff' }}>
              <dt className='eyebrow'>{c.purpose}</dt>
              <dd className='mt-3 text-xl font-semibold' style={{ margin: 0, marginTop: 12 }}>
                <a href={`mailto:${c.address}`}>{c.address}</a>
              </dd>
            </div>
          ))}
        </dl>
      </Band>
      <Band
        title='Issues with code or research'
        intro='Problems with published code, proofs or papers are best filed where the work is kept, so they are public and can be answered in the open.'
      >
        <a href='https://github.com/zooai' target='_blank' rel='noopener noreferrer' className='action' style={{ marginTop: 'var(--space-6)' }}>
          github.com/zooai
          <Away />
        </a>
      </Band>
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
