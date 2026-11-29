import React, { useState } from 'react';
import { GIVING } from '@/config/foundation';
import Away from '@/components/Away';

/**
 * The foundation's giving channels, as foundation.ts states them. The two
 * crypto addresses are shown in full so a reader can compare them against any
 * other record, and copied with a button that says whether it worked.
 */

function Address({ label, value }: { label: string; value: string }) {
  const [state, setState] = useState('');
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(value);
      setState(`${label} address copied.`);
    } catch {
      setState(`Could not copy automatically. Select the ${label} address and copy it by hand.`);
    }
  };
  return (
    <article className='card p-6'>
      <h3 className='text-xl font-bold'>{label}</h3>
      <p
        className='mt-3'
        style={{ fontFamily: 'ui-monospace, SFMono-Regular, Menlo, monospace', overflowWrap: 'anywhere', userSelect: 'all' }}
      >
        {value}
      </p>
      <button type='button' className='action mt-4' onClick={copy}>
        Copy {label} address
      </button>
      <p role='status' aria-live='polite' className='mt-3 text-sm text-secondary' style={{ minHeight: '1.5em' }}>
        {state}
      </p>
    </article>
  );
}

export default function GiveChannels() {
  return (
    <div className='grid-cards'>
      <article className='card p-6'>
        <h3 className='text-xl font-bold'>PayPal</h3>
        <p className='mt-3 text-secondary'>Give by card or PayPal balance through the foundation&rsquo;s PayPal page.</p>
        <a
          href={GIVING.paypal}
          target='_blank'
          rel='noopener noreferrer'
          className='action mt-4'
          data-fill
          style={{ display: 'inline-flex', gap: 6, alignItems: 'center' }}
        >
          Give with PayPal
          <Away />
        </a>
      </article>
      <Address label='Bitcoin' value={GIVING.bitcoin} />
      <Address label='Ethereum' value={GIVING.ethereum} />
    </div>
  );
}
