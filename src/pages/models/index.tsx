import React from 'react';
import Link from 'next/link';
import Page, { Band, Source } from '@/components/Page';
import Away from '@/components/Away';
import PaperList from '@/components/research/PaperList';
import { FAMILIES, familyOf } from '@/components/research/families';
import { PUBLISHED, useCorpus } from '@/config/corpus';
import { zenPapers } from '@/config/papers';
import { WHERE } from '@/config/sources';

/**
 * The open-weight models, read from huggingface.co/zenlm.
 *
 * Name, task, licence and base model are the repository's own tags and nothing
 * else: no size, window or score appears because the record does
 * not carry one. Many models are derived from open base models made by other
 * organisations, and the page says so wherever the repository names the base.
 */

const hub = (id: string) => `https://huggingface.co/${id}`;

export default function Models() {
  const corpus = useCorpus();
  const groups = FAMILIES.map((family) => ({
    ...family,
    models: PUBLISHED.models.filter((m) => familyOf(m.id) === family.key),
  })).filter((g) => g.models.length > 0);

  return (
    <Page
      title='Models'
      eyebrow='Open weights'
      description='Open-weight models published by Zoo Labs Foundation on Hugging Face, with their task, licence and base model.'
      lede={
        <>
          {corpus.models} model repositories are published under{' '}
          <a href={WHERE.models} target='_blank' rel='noopener noreferrer'>
            huggingface.co/zenlm
          </a>
          . Many are derived from open base models made by other organisations, such as Qwen, and each row names its base where the repository does. This page
          lists what each repository says about itself. It does not rank the models or report how well they perform. For the harmonized December 2026 seven-generation archival lineage, upstream licence attributions, and Zen 8 research horizon, read{' '}
          <Link href='/blog/seven-generations-of-open-intelligence'>
            Seven Generations of Open Intelligence
          </Link>
          .
        </>
      }
    >
      <Band id='families' title='Families'>
        <nav aria-label='Model families'>
          <ul className='flex flex-wrap gap-3' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {groups.map((g) => (
              <li key={g.key}>
                <a href={`#${g.key}`} className='action'>
                  {g.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </Band>
      {groups.map((g) => (
        <Band key={g.key} id={g.key} title={g.label}>
          <ul className='grid-cards' style={{ listStyle: 'none', padding: 0, margin: 0 }}>
            {g.models.map((m) => (
              <li key={m.id} className='card' style={{ padding: 'var(--space-4) var(--space-6)' }}>
                <h3 className='font-bold' style={{ fontSize: 'var(--text-base)', wordBreak: 'break-word' }}>
                  <a href={hub(m.id)} target='_blank' rel='noopener noreferrer'>
                    {m.id.split('/').pop()}
                    <span style={{ marginLeft: 4, whiteSpace: 'nowrap' }}>
                      <Away />
                    </span>
                  </a>
                </h3>
                <p
                  className='mt-2 text-sm text-secondary'
                  style={{ display: 'flex', flexWrap: 'wrap', columnGap: 'var(--space-4)', rowGap: 'var(--space-1)', wordBreak: 'break-word' }}
                >
                  <span>{m.task ?? 'Task not stated'}</span>
                  <span>{m.license ? `Licence: ${m.license}` : 'Licence not stated'}</span>
                  {m.base && (
                    <span>
                      Based on{' '}
                      <a href={hub(m.base)} target='_blank' rel='noopener noreferrer'>
                        {m.base}
                      </a>
                    </span>
                  )}
                </p>
              </li>
            ))}
          </ul>
        </Band>
      ))}

      <Band
        id='papers'
        title='ZenLM & foundation model papers'
        intro={
          <>
            Architecture papers for the Zen model family, synced dynamically from{' '}
            <a href={WHERE.papers} target='_blank' rel='noopener noreferrer'>
              papers.zoo.ngo
            </a>
            .
          </>
        }
      >
        <PaperList papers={zenPapers()} />
      </Band>

      <Band id='source' title='Where these are published'>
        <p className='text-secondary' style={{ maxWidth: '60ch' }}>
          Read from the Hugging Face listing and papers.zoo.ngo index when the site is built. For a model&rsquo;s intended use, training data and limits, read its own model card.
        </p>
        <p className='mt-3 flex flex-wrap gap-4'>
          <Source href={WHERE.models}>All models on Hugging Face</Source>
          <Source href={WHERE.papers}>All papers at papers.zoo.ngo</Source>
        </p>
      </Band>
    </Page>
  );
}
