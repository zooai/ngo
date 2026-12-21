import React from 'react';
import Away from '@/components/Away';
import { ECOSYSTEM, paperHref, paperSummary, type Paper } from '@/config/papers';

/**
 * Papers as editorial cards, rendered dynamically from the synced `papers.json`
 * index. Each card links to its canonical page on papers.zoo.ngo alongside
 * series/ZIP metadata and LaTeX source when published.
 */
export default function PaperList({ papers }: { papers: Paper[] }) {
  return (
    <ul className='grid-cards' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
      {papers.map((p) => (
        <li
          key={p.id}
          className='card-editorial p-6 flex flex-col'
          style={{ minWidth: 0, overflowWrap: 'anywhere' }}
        >
          {p.series && <p className='eyebrow'>{p.series}</p>}
          <h3 className='mt-2 text-lg font-bold' style={{ overflowWrap: 'anywhere' }}>
            <a
              href={paperHref(p)}
              target='_blank'
              rel='noopener noreferrer'
              style={{ display: 'inline' }}
            >
              {p.title}
              <span style={{ marginLeft: 4, whiteSpace: 'nowrap' }}>
                <Away />
              </span>
            </a>
          </h3>
          <p className='mt-3 text-sm text-secondary flex-1'>{paperSummary(p)}</p>
          <div
            className='mt-4 flex flex-wrap items-center gap-2 text-xs'
            style={{ color: 'var(--text-tertiary)' }}
          >
            {p.date && <span>{p.date}</span>}
            {typeof p.pages === 'number' && p.pages > 0 && <span>{p.pages} pp.</span>}
            {p.zips &&
              p.zips.slice(0, 3).map((zip) => (
                <a
                  key={zip}
                  href={ECOSYSTEM.zips}
                  target='_blank'
                  rel='noopener noreferrer'
                  className='pill font-mono'
                  style={{ padding: '0.15rem 0.5rem', fontSize: '0.72rem' }}
                >
                  {zip}
                </a>
              ))}
            {p.latexUrl && (
              <a
                href={p.latexUrl}
                target='_blank'
                rel='noopener noreferrer'
                aria-label={`LaTeX source for ${p.title}`}
                style={{ marginLeft: 'auto', display: 'inline-flex', alignItems: 'center', gap: 3 }}
              >
                LaTeX
                <Away />
              </a>
            )}
          </div>
        </li>
      ))}
    </ul>
  );
}
