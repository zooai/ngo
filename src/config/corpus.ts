import { PAPERS } from './papers';
import record from './published.json';
import type { Published } from './sources';

/**
 * How much Zoo Labs has published, as counts.
 *
 * Papers are counted from the canonical `papers.json` index synced at build
 * time (`scripts/sync-papers.mjs`). Proposals, models and proofs are counted
 * from `published.json` (`scripts/published.mjs`). No number on the site is
 * typed by hand, and no number can disagree with the list it counts.
 *
 * A page states a count by reading `useCorpus()`. It never learns where the
 * count came from, and a list on a page is still a SELECTION, never a count.
 * A count is activity, never impact: see /impact.
 */

export type Counts = { papers: number; proposals: number; models: number; proofs: number };

/** Every item the build read, by name. */
export const PUBLISHED: Published = record;

const tally = (p: Published): Counts => ({
  papers: PAPERS.length,
  proposals: p.proposals.length,
  models: p.models.length,
  proofs: p.proofs.length,
});

/**
 * What the build counted: first paint, JavaScript off, and whatever stands
 * when a source cannot be reached. Never a zero, a dash or a spinner.
 */
export const CORPUS: Counts = tally(PUBLISHED);

/**
 * The counts. They are what the build read: each deploy reads every source
 * again, so a page is as current as its deploy. The browser does not re-read
 * them — proofs.zoo.ngo refuses cross-origin reads and GitHub allows a visitor
 * sixty unauthenticated requests an hour, so a re-read in the page was a
 * console error for some readers and a silent no-op for others.
 */
export const useCorpus = (): Counts => CORPUS;
