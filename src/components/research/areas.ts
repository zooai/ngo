/**
 * The research, grouped dynamically by canonical pillar from `papers.json`.
 *
 * Zero hardcoded paper arrays: pillars and papers are synced at build time by
 * `scripts/sync-papers.mjs` from `papers.zoo.ngo/papers.json`.
 */
import { PILLARS, papersByPillar, type Paper } from '@/config/papers';

export type { Paper };
export type Area = { id: string; title: string; count: number; papers: Paper[] };

export const AREAS: Area[] = PILLARS.map((pillar) => {
  const papers = papersByPillar(pillar.id);
  return {
    id: pillar.id,
    title: pillar.label,
    count: papers.length,
    papers,
  };
}).filter((area) => area.papers.length > 0);
