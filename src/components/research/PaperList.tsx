import React from 'react';
import Away from '@/components/Away';
import { paperUrl } from '@/config/sources';
import type { Paper } from './areas';

/** Papers as cards: the paper's own title, linked to its source, and what it is about. */
export default function PaperList({ papers }: { papers: Paper[] }) {
  return (
    <ul className='grid-cards' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {papers.map((p) => (
        <li key={p.paper} className='card' style={{ padding: 'var(--space-6)' }}>
          <h3 className='text-lg font-bold'>
            <a
              href={paperUrl(p.paper)}
              target='_blank'
              rel='noopener noreferrer'
              style={{ display: 'inline', textDecoration: 'underline', textUnderlineOffset: 3 }}
            >
              {p.title}
              <span style={{ marginLeft: 4, whiteSpace: 'nowrap' }}>
                <Away />
              </span>
            </a>
          </h3>
          <p className='mt-3 text-secondary'>{p.about}</p>
        </li>
      ))}
    </ul>
  );
}
