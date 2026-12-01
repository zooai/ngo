import React from 'react';
import Page, { Band } from '@/components/Page';
import Away from '@/components/Away';
import { WHERE } from '@/config/sources';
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
        <dl className='grid-cards' style={{ margin: 0 }}>
          {CONTACT.map((c) => (
            <div key={c.address} className='card p-6' style={{ background: '#ffffff' }}>
              <dt className='eyebrow'>{c.purpose}</dt>
              <dd className='mt-3 text-xl font-semibold' style={{ marginLeft: 0 }}>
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
        <div className='flex flex-wrap gap-3'>
          {[
            { label: 'Code and proofs', href: 'https://github.com/zooai' },
            { label: 'Papers', href: WHERE.papers },
            { label: 'Proposals', href: WHERE.proposals },
          ].map((w) => (
            <a key={w.label} href={w.href} target='_blank' rel='noopener noreferrer' className='action'>
              {w.label}
              <Away />
            </a>
          ))}
        </div>
      </Band>
    </Page>
  );
}
