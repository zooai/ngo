import React, { useState } from 'react';

function Bar({ label, percent }: { label: string; percent: number }) {
  return (
    <div>
      <div className='flex justify-between gap-3' style={{ fontVariantNumeric: 'tabular-nums' }}>
        <span>{label}</span>
        <strong>{percent.toFixed(2)}%</strong>
      </div>
      <div aria-hidden='true' className='mt-2' style={{ background: 'var(--paper)', borderRadius: 8 }}>
        <div style={{ width: percent + '%', height: 9, background: 'var(--night)', borderRadius: 8 }} />
      </div>
    </div>
  );
}

export function ListeningNights() {
  const [missing, setMissing] = useState(2);
  const valid = 10 - missing;
  return (
    <div className='card-editorial p-6 space-y-4 text-primary'>
      <label htmlFor='failed-nights'>Nights with a dead battery</label>
      <input
        id='failed-nights'
        type='range'
        min={0}
        max={6}
        value={missing}
        onChange={(event) => setMissing(event.currentTarget.valueAsNumber)}
        style={{ display: 'block', width: '100%', minHeight: 32, accentColor: 'var(--night)' }}
      />
      <div aria-live='polite' aria-atomic='true' className='space-y-3'>
        <p>Of ten nights, four have calls, {valid - 4} are quiet and {missing} have no recording.</p>
        <Bar label={'4 detections ÷ ' + valid + ' working nights'} percent={400 / valid} />
        <Bar label='4 detections ÷ 10 scheduled nights' percent={40} />
      </div>
    </div>
  );
}

// Both learners begin with 30 percentage points to go. The second changes its
// rule after round two. These are assumed rates for a lesson, never run data.
export function LearningCurves() {
  const [rounds, setRounds] = useState(6);
  const fixed = 90 - 30 * 0.9 ** rounds;
  const revised = 90 - 30 * 0.9 ** Math.min(rounds, 2) * 0.8 ** Math.max(rounds - 2, 0);

  return (
    <div className='card-editorial p-6 space-y-4 text-primary'>
      <label htmlFor='learning-rounds'>Practice rounds in the example</label>
      <input
        id='learning-rounds'
        type='range'
        min={0}
        max={15}
        value={rounds}
        onChange={(event) => setRounds(event.currentTarget.valueAsNumber)}
        style={{ display: 'block', width: '100%', minHeight: 32, accentColor: 'var(--night)' }}
      />
      <div aria-live='polite' aria-atomic='true' className='space-y-3'>
        <p>Hypothetical accuracy after {rounds} {rounds === 1 ? 'round' : 'rounds'}</p>
        <Bar label='Frozen model' percent={80} />
        <Bar label='Learner with a fixed rule' percent={fixed} />
        <Bar label='Learner with a revised rule' percent={revised} />
      </div>
    </div>
  );
}
