import React from 'react';

export type Species = { src: string; name: string };

/**
 * Computer-generated pictures of animals the research is concerned with. A caption names the
 * species and nothing else: they are illustrations, not a record of the foundation's work, so no
 * caption or alt text may say the foundation made, found or protected the animal.
 */
export default function SpeciesPlates({ species }: { species: Species[] }) {
  return (
    <ul
      className='grid-cards'
      style={{ listStyle: 'none', padding: 0, margin: 0, ['--grid-card-min' as string]: '9rem' }}
    >
      {species.map((s) => (
        <li key={s.src}>
          <figure style={{ margin: 0 }}>
            <div className='plate' style={{ aspectRatio: '3 / 4' }}>
              <img src={s.src} alt={s.name} width={720} height={960} loading='lazy' decoding='async' />
            </div>
            <figcaption className='mt-2 text-sm text-secondary'>{s.name}</figcaption>
          </figure>
        </li>
      ))}
    </ul>
  );
}
