import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import record from './published.json';
import { gather, type Published } from './sources';

/**
 * How much Zoo Labs has published, as counts.
 *
 * A count is the length of a list in `published.json` — every paper, proposal,
 * model and proof by name, as `src/config/sources.ts` reads them — so no number
 * on the site is typed, and no number can disagree with the list it counts.
 *
 * A page states a count by reading `useCorpus()`. It never learns where the
 * count came from, and a list on a page is still a SELECTION, never a count.
 * A count is activity, never impact: see /impact.
 */

export type Counts = { papers: number; proposals: number; models: number; proofs: number };

/** Every item the build read, by name. */
export const PUBLISHED: Published = record;

const tally = (p: Published): Counts => ({
  papers: p.papers.length,
  proposals: p.proposals.length,
  models: p.models.length,
  proofs: p.proofs.length,
});

/**
 * What the build counted: first paint, JavaScript off, and whatever stands
 * when a source cannot be reached. Never a zero, a dash or a spinner.
 */
export const CORPUS: Counts = tally(PUBLISHED);

/** Reads the sources again; a source that does not answer keeps the build's list. */
export const count = async (): Promise<Counts> => tally(await gather(PUBLISHED));

const Live = createContext<Counts>(CORPUS);

/** The counts, as of the last source that answered. */
export const useCorpus = () => useContext(Live);

/** How long a browser trusts what it last counted. */
const FRESH = 60 * 60 * 1000;
const REMEMBERED = 'corpus';

/**
 * What this browser counted last, if it is still fresh.
 *
 * Storage can throw outright — a private window, blocked site data — so every
 * read and write is guarded and a failure simply means we count again.
 */
function remembered(): Counts | undefined {
  try {
    const raw = localStorage.getItem(REMEMBERED);
    if (!raw) return;
    const { at, counts } = JSON.parse(raw) as { at: number; counts: Counts };
    return Date.now() - at < FRESH ? counts : undefined;
  } catch {
    return;
  }
}

function remember(counts: Counts) {
  try {
    localStorage.setItem(REMEMBERED, JSON.stringify({ at: Date.now(), counts }));
  } catch {
    /* nothing to do: the next page counts again */
  }
}

/**
 * Holds the counts for the whole app: the ones the build compiled in, then the
 * ones this browser last counted, then the ones the sources report.
 *
 * A browser counts at most once an hour. Without that a visitor spends two of
 * their sixty hourly GitHub requests on every page they open, which is thirty
 * pages before the sources start refusing — and the refusal is invisible, since
 * the page simply keeps the number it already had. Remembering turns a per-page
 * cost into a per-hour one, and a reader moving through the site pays it once.
 *
 * The remembered value is shown immediately and is itself replaced when the
 * hour is up, so a page served from a month-old cache still corrects itself and
 * a page whose sources are unreachable keeps the last number that answered.
 */
export function Corpus({ children }: { children: ReactNode }) {
  const [live, set] = useState(CORPUS);
  useEffect(() => {
    const had = remembered();
    if (had) {
      set(had);
      return;
    }
    count().then((counts) => {
      set(counts);
      remember(counts);
    });
  }, []);
  return <Live.Provider value={live}>{children}</Live.Provider>;
}
