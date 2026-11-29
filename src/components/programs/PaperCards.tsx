import React from 'react';
import { paperUrl } from '@/config/sources';
import { Source } from '@/components/Page';

export type PaperNote = {
  /** A directory in zoo-apps/papers; the unit test holds it to `PUBLISHED.papers`. */
  id: string;
  hue: string;
  title: string;
  /** What the paper is about, in our words. Never one of its reported results. */
  about: string;
};

/** A selection of papers, each described by what it is about and linked to its source. */
export default function PaperCards({ papers }: { papers: PaperNote[] }) {
  return (
    <div className='grid-cards'>
      {papers.map((p) => (
        <article key={p.id} className='card p-6' style={{ borderLeft: `10px solid ${p.hue}` }}>
          <h3 className='text-xl font-bold'>{p.title}</h3>
          <p className='mt-3 text-secondary'>{p.about}</p>
          <p className='mt-4'>
            <Source href={paperUrl(p.id)}>Paper source: {p.id}</Source>
          </p>
        </article>
      ))}
    </div>
  );
}
