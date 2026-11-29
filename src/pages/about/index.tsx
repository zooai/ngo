import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import { ENTITY, FACTS, IRS_RECORD } from '@/config/foundation';
import { paperUrl } from '@/config/sources';

/**
 * Every statement here is read from foundation.ts or from a paper's own
 * abstract, and says which. The mission is described and attributed, not
 * restated as achievement.
 */

const ruling = FACTS.find((f) => f.label === 'Ruling date')?.value ?? '';

const HISTORY = [
  {
    when: 'October 2021',
    what: "The foundation's original whitepaper is dated October 2021.",
    source: paperUrl('zoo-2021-original-whitepaper'),
  },
  {
    when: ruling,
    what: 'The IRS ruling recognising the foundation as a 501(c)(3) public charity is dated this month.',
    source: IRS_RECORD,
  },
];

export default function About() {
  return (
    <Page
      title='About'
      eyebrow='501(c)(3) public charity'
      description={`${ENTITY.name} is a nonprofit research institution publishing open AI and conservation research.`}
      lede={`${ENTITY.name} is a nonprofit research institution. It publishes open AI and conservation research, and this site points to where each piece of it is published.`}
    >
      <Band title='Who the foundation is' intro='Read from the IRS record, which you can check yourself.'>
        <dl className='grid-cards' style={{ margin: 0, marginTop: 'var(--space-6)' }}>
          {FACTS.map((f) => (
            <div key={f.label} className='card p-5' style={{ background: '#ffffff' }}>
              <dt className='eyebrow'>{f.label}</dt>
              <dd className='mt-2 text-lg font-semibold' style={{ margin: 0, marginTop: 8 }}>{f.value}</dd>
              <div className='mt-2'>
                <Source href={f.source}>IRS record</Source>
              </div>
            </div>
          ))}
        </dl>
      </Band>

      <Band title='Mission'>
        <div className='space-y-4 text-secondary' style={{ maxWidth: '60ch', marginTop: 'var(--space-6)' }}>
          <p>
            The foundation&apos;s mission statement paper describes a 501(c)(3) research organization
            applying AI to conservation, education and open research. It sets out three research pillars:
            conservation AI, educational AI, and frontier AI.
          </p>
          <p>
            The paper is dated October 2021 and states the foundation&apos;s initial technical program. It
            describes intent at that date, not results.
          </p>
          <Source href={paperUrl('zoo-foundation-mission')}>Mission statement paper</Source>
        </div>
      </Band>

      <Band title='History, from the record'>
        <ol className='space-y-4' style={{ maxWidth: '60ch', listStyle: 'none', padding: 0, marginTop: 'var(--space-6)' }}>
          {HISTORY.map((h) => (
            <li key={h.when} className='card p-5' style={{ background: '#ffffff' }}>
              <p className='eyebrow'>{h.when}</p>
              <p className='mt-2 text-secondary'>{h.what}</p>
              <div className='mt-2'>
                <Source href={h.source}>{`Record for ${h.when}`}</Source>
              </div>
            </li>
          ))}
        </ol>
      </Band>

      <Band title='Accountability'>
        <div className='flex flex-wrap gap-3' style={{ marginTop: 'var(--space-6)' }}>
          <Link href='/governance' className='action'>
            Governance
          </Link>
          <Link href='/transparency' className='action'>
            Transparency
          </Link>
        </div>
      </Band>
      <div style={{ paddingBottom: 'var(--section-y-lg)' }} />
    </Page>
  );
}
