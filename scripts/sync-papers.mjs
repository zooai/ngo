// Sync src/config/papers.json from the canonical Zoo research papers index.
//
// Primary:  https://papers.zoo.ngo/papers.json
// Fallback: https://zoo-apps-papers.hanzo.app/papers.json
//
// Runs automatically in `prebuild` (and before `dev` / `typecheck`). If both
// remote endpoints fail (offline build, timeout, or transient outage), the
// committed src/config/papers.json snapshot is preserved so static builds stay
// reproducible.
import { existsSync, mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const SOURCES = [
  'https://papers.zoo.ngo/papers.json',
  'https://zoo-apps-papers.hanzo.app/papers.json',
];

const TIMEOUT_MS = 12_000;
const root = new URL('..', import.meta.url);
const outPath = fileURLToPath(new URL('src/config/papers.json', root));

function isValidCatalog(data) {
  return (
    data &&
    typeof data === 'object' &&
    Array.isArray(data.papers) &&
    data.papers.length > 0 &&
    Array.isArray(data.pillars) &&
    data.pillars.length > 0
  );
}

async function fetchCatalog(url) {
  const res = await fetch(url, {
    headers: { accept: 'application/json', 'user-agent': 'zoo-ngo-sync-papers/1.0' },
    signal: AbortSignal.timeout(TIMEOUT_MS),
  });
  if (!res.ok) throw new Error(`HTTP ${res.status}`);
  const data = await res.json();
  if (!isValidCatalog(data)) throw new Error('invalid papers.json schema');
  return data;
}

let catalog = null;
let usedSource = null;
const errors = [];

for (const url of SOURCES) {
  try {
    catalog = await fetchCatalog(url);
    usedSource = url;
    break;
  } catch (err) {
    errors.push(`${url}: ${err instanceof Error ? err.message : String(err)}`);
  }
}

if (catalog) {
  mkdirSync(dirname(outPath), { recursive: true });
  writeFileSync(outPath, `${JSON.stringify(catalog, null, 2)}\n`);
  console.log(
    `src/config/papers.json — ${catalog.papers.length} papers across ${catalog.pillars.length} pillars (from ${usedSource})`
  );
  process.exit(0);
}

if (existsSync(outPath)) {
  try {
    const existing = JSON.parse(readFileSync(outPath, 'utf8'));
    if (isValidCatalog(existing)) {
      console.warn(
        `src/config/papers.json — kept committed snapshot (${existing.papers.length} papers); remote sync failed: ${errors.join('; ')}`
      );
      process.exit(0);
    }
  } catch {
    // Fall through to error exit below.
  }
}

console.error(`Failed to sync papers.json and no valid snapshot exists at ${outPath}:\n  ${errors.join('\n  ')}`);
process.exit(1);
