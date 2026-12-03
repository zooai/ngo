import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import { ENTITY, FACTS } from '@/config/foundation';

/**
 * Every statement here is read from foundation.ts, which names the record each
 * fact comes from. The page says what the IRS record says and where the
 * foundation's work is published; it describes no history beyond the ruling.
 */

/** A fact by its label. A label that is not there is a bug, not an empty string. */
const fact = (label: string) => {
  const f = FACTS.find((x) => x.label === label);
  if (!f) throw new Error(`foundation.ts has no fact labelled "${label}"`);
  return f;
};

export default function About() {
  const classification = fact('Classification');
  const ruling = fact('Ruling date');
  return (
    <Page
      title='About'
      eyebrow='501(c)(3) public charity'
      description={`${ENTITY.name} is a 501(c)(3) nonprofit research institution publishing open-source work in AI, blockchain systems, cryptography, and conservation science.`}
      lede={`${ENTITY.name} is a 501(c)(3) nonprofit research institution publishing open-source work across artificial intelligence, blockchain systems, cryptography, and conservation science. This site points to where each piece of it is published.`}
    >
      <Band title='Who the foundation is' intro='Read from the IRS record, which you can check yourself.'>
        <ul className='grid-cards' style={{ margin: 0, padding: 0, listStyle: 'none' }}>
          {FACTS.map((f) => (
            <li key={f.label} className='card p-5' style={{ background: '#ffffff' }}>
              <p className='eyebrow'>{f.label}</p>
              <p className='mt-2 text-lg font-semibold'>{f.value}</p>
              <div className='mt-2'>
                <Source href={f.source}>IRS record</Source>
              </div>
            </li>
          ))}
        </ul>
        <p className='mt-6 text-secondary' style={{ maxWidth: '60ch' }}>
          The IRS ruling is dated {ruling.value}, and classifies the foundation as {classification.value}.
        </p>
      </Band>

      <Band title='What the foundation publishes'>
        <div className='space-y-4 text-secondary' style={{ maxWidth: '60ch' }}>
          <p>
            The foundation publishes research papers across AI, blockchain consensus, cryptography, and
            conservation science, alongside open-weight Zen models, numbered Zoo Improvement
            Proposals (ZIPs), and machine-checked Lean 4 and Halmos proofs — each in the public
            place where it is kept.{' '}
            <Link href='/research'>
              Read the research
            </Link>{' '}
            or{' '}
            <Link href='/models'>
              see the open models
            </Link>
            .
          </p>
        </div>
      </Band>

      <Band title='Accountability'>
        <div className='flex flex-wrap gap-3'>
          <Link href='/governance' className='action'>
            Governance
          </Link>
          <Link href='/transparency' className='action'>
            Transparency
          </Link>
        </div>
      </Band>
    </Page>
  );
}
