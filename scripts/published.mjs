// Refresh src/config/published.json — what the sources say Zoo Labs has
// published: every paper, proposal, model and proof, by name.
//
// The rules live in src/config/sources.ts, which the browser and the tests also
// import; this decides only WHEN they run: once per build, before Next starts.
// A page's getStaticProps would run them once per worker per export pass, and a
// per-page fetch once spent the whole 60-an-hour GitHub allowance on one build.
//
// published.json is committed. It is the last answer the sources gave, so a
// source that does not answer — no network, a rate limit, a truncated tree —
// keeps the list it had rather than shrinking it. There is no typed floor.
//
// First link of `dev`, `build` and `typecheck`, named in each so that
// `typecheck` and `dev`, which have no pre-hook, run it too.
import { build } from 'esbuild';
import { readFileSync, rmSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const file = new URL('src/config/published.json', root);
const bundle = new URL('.published.gen.mjs', root);

// sources.ts is TypeScript; Node needs it bundled before it can be imported.
await build({
  absWorkingDir: root.pathname,
  entryPoints: ['src/config/sources.ts'],
  bundle: true,
  format: 'esm',
  platform: 'node',
  outfile: bundle.pathname,
  logLevel: 'error',
});

const { gather } = await import(bundle.href);
rmSync(bundle);

const had = JSON.parse(readFileSync(file, 'utf8'));
const now = await gather(had);
writeFileSync(file, `${JSON.stringify(now, null, 2)}\n`);

console.log(
  `src/config/published.json — ${Object.entries(now)
    .map(([k, list]) => `${list.length} ${k}${list.length !== had[k].length ? ` (was ${had[k].length})` : ''}`)
    .join(', ')}`
);
