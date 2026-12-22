import React from 'react';
import Layout from '@/components/layout/Layout';
import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer';
import Seo from '@/components/Seo';
import Away from '@/components/Away';

/**
 * The frame every inner page is drawn in, so no page restates it: the head
 * tags, the bar, the opening heading and the foot. A page passes what it is
 * called, one paragraph saying what it holds, and its sections as children.
 *
 * The heading is the page's only <h1>; a section's title is an <h2>.
 */
export default function Page({
  title,
  description,
  author,
  eyebrow,
  lede,
  children,
}: {
  /** The <title> and the <h1>. */
  title: string;
  /** The meta description: one sentence, what a reader finds here. */
  description: string;
  author?: string;
  eyebrow?: string;
  /** The paragraph under the heading. */
  lede: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <Layout>
      <Seo templateTitle={title} description={description} author={author} />
      <Navbar />
      <main style={{ paddingBottom: 'var(--section-y-lg)' }}>
        <header className='container' style={{ paddingTop: 'var(--section-y-lg)' }}>
          <div style={{ maxWidth: '60ch' }}>
            {eyebrow && <span className='pill eyebrow'>{eyebrow}</span>}
            <h1 className={eyebrow ? 'mt-6' : undefined}>{title}</h1>
            {author && <p className='mt-4 text-secondary'>By {author}</p>}
            <div className='prose mt-6 text-lg text-secondary'>{lede}</div>
          </div>
        </header>
        {children}
      </main>
      <Footer />
    </Layout>
  );
}

/** One titled band of a page. */
export function Band({
  title,
  intro,
  id,
  children,
}: {
  title: string;
  intro?: React.ReactNode;
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <section id={id} className='container' style={{ paddingTop: 'var(--section-y-lg)' }}>
      <div style={{ maxWidth: '60ch' }}>
        <h2 className='text-3xl md:text-4xl font-bold'>{title}</h2>
        {intro && <div className='prose mt-4 text-secondary'>{intro}</div>}
      </div>
      {children && <div className='mt-8'>{children}</div>}
    </section>
  );
}

/**
 * Where a statement can be checked. Every fact a page states that is not the
 * foundation's own opinion carries one of these, pointing at the record.
 */
export function Source({ href, children = 'Source' }: { href: string; children?: React.ReactNode }) {
  return (
    <a
      href={href}
      target='_blank'
      rel='noopener noreferrer'
      className='text-sm'
      style={{ display: 'inline-flex', alignItems: 'center', gap: 4, color: 'var(--text-tertiary)' }}
    >
      {children}
      <Away />
    </a>
  );
}

/**
 * A list that reads as a list. The base layer resets `list-style` on every
 * `li` (most lists on the site are menus and grids), so a bulleted list has to
 * ask for its bullets on the items, and this is the one place that asks.
 */
export function List({ items }: { items: React.ReactNode[] }) {
  return (
    <ul style={{ paddingLeft: '1.25em', display: 'grid', gap: 'var(--space-2)' }}>
      {items.map((item, i) => (
        <li key={i} style={{ listStyle: 'disc' }}>
          {item}
        </li>
      ))}
    </ul>
  );
}
