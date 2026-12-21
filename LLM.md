# zoo.ngo — AI Assistant Context

Zoo Labs Foundation Next.js website: a static export, no accounts.

## No accounts

zoo.ngo holds no session and has no sign-in: it is a static export with no
`/api` routes. The IAM consumer config and the auth contexts were mounted
nowhere and were deleted; a reader signed in at zoolabs.id sees the page a
stranger sees.

## What we have published — `scripts/sync-papers.mjs`, `src/config/papers.json`, `src/config/sources.ts`, `published.json`

Every research paper is synced dynamically at build time from the canonical
`papers.json` index by `scripts/sync-papers.mjs` (wired into `prebuild`, `dev`,
and `typecheck`): primary `https://papers.zoo.ngo/papers.json` with fallback to
`https://zoo-apps-papers.hanzo.app/papers.json` and the committed snapshot at
`src/config/papers.json`. Zero hardcoded paper arrays exist in the codebase.

Every proposal, model and proof, by name, is read from where it is published by
the rules in `src/config/sources.ts` (pure TypeScript: the build script and the
tests import the same rules). `scripts/published.mjs` runs them once per build,
before Next, and writes `src/config/published.json`.

| List | Source | Rule |
|---|---|---|
| `papers` | `papers.zoo.ngo/papers.json` (fallback `zoo-apps-papers.hanzo.app/papers.json`) | canonical paper index (`src/config/papers.json`, 151 papers across 6 pillars) |
| `proposals` | `api.github.com/repos/zoo-apps/ZIPs/git/trees/main:ZIPs` | files matching `zip-<number>-*.md` |
| `models` | `huggingface.co/api/models?author=zenlm&full=true` | one per repository, with task, licence and base model from its tags |
| `proofs` | `proofs.zoo.ngo` | one per source file the page links into `github.com/zooai/proofs` |

- `published.json` is COMMITTED. It is the last answer the sources gave; a
  source that does not answer (no network, the 60-an-hour unauthenticated
  GitHub limit, a truncated tree) keeps its list. There is no typed floor and
  no typed count anywhere: proofs used to be typed as 15 while proofs.zoo.ngo
  listed 10.
- A count is the length of a list. `useCorpus()` gives the counts and
  `PUBLISHED` the lists, both as of the last build. The browser does not
  re-read the sources: proofs.zoo.ngo refuses cross-origin reads and GitHub
  allows a visitor 60 requests an hour, so a re-read was a console error for
  some readers. A deploy is what refreshes them.
- A list on a page is a SELECTION, never a count. A count is activity, never
  impact.
- Run locally behind a proxy with `NODE_USE_ENV_PROXY=1`, or Node's fetch
  ignores `HTTPS_PROXY` and every source keeps its list.

## What the site is — routes and where each fact comes from

Eight groups (`src/config/registry.ts`): Research, Open AI, Programs, Impact,
Governance, Transparency, Foundation, Participate. Every inner page is drawn
in `Page` / `Band` / `Source` / `List` (`src/components/Page.tsx`).

| Route | Holds | From |
|---|---|---|
| `/` | Blue's hero, four programs, activity counts with sources | `useCorpus()`, `WHERE` |
| `/research` | all papers dynamically grouped by pillar, proposals, proofs, and cross-ecosystem archives | `papers.ts`, `areas.ts` |
| `/blog`, `/blog/seven-generations-of-open-intelligence` | Research Journal index and December 2026 7-Generation (+ Zen 8) Zen Launch Thesis | `journal.ts`, `useCorpus()`, `foundation.ts` |
| `/models` | every zenlm repository by family plus ZenLM model papers | `PUBLISHED.models`, `papers.ts` |
| `/conservation`, `/education`, `/infrastructure`, `/programs` | the four programs | `papers.ts`, repos' READMEs and LICENSEs |
| `/impact` | activity, and documented outcomes (none yet), kept apart | `useCorpus()`, `RECORDS` |
| `/governance`, `/transparency` | entity facts, records that exist and do not | `foundation.ts` |
| `/donate`, `/contact` | giving channels, separation statement, addresses | `foundation.ts` |

Not shipped, for want of a record: `/board` (needs a published board roster or
a public Form 990), `/annual-reports` (none published), `/grants` (no grant
made or received on record). `/transparency` lists them as not yet published.
`/ai`, `/donation`, `/donation/crypto` are redirect pages.

## Dynamic paper catalog — `src/config/papers.ts`

All papers, research pillars, and cross-ecosystem archive links (`papers.zoo.ngo`,
`zips.zoo.ngo`, `papers.hanzo.ai`, `hips.hanzo.ai`, `papers.lux.network`,
`lps.lux.network`) are read dynamically from `src/config/papers.json`. The unit
tests verify schema integrity, unique IDs, complete pillar coverage, and all
cross-ecosystem links.

Never on the site: that Zoo owns Hanzo AI Inc., controls a network treasury
or assets, stewards a protocol, guarantees token holders, that tokens or a
network are tax-exempt, or that buying a token is a donation. Donations,
commercial services and tokens are kept apart by `SEPARATION`, quoted
verbatim. `tests/unit/records.spec.ts` holds a table of sentences the guard
must catch.

## Speed

Lighthouse mobile median: home ~2.45 s LCP (budget 2.5 s, thin), text pages
~0.65 s, CLS 0. What holds it there: the Zen Latin subset
(`scripts/zen-latin.sh`, `font-display: optional`), Blue's still as a WebP
`<img>` under the film (no poster), Ask and Look loaded after paint, no gui
runtime provider. Anything added above the fold on `/` spends that margin.

## What the foundation is — `src/config/foundation.ts`

Legal name, EIN, IRS status and classification, the records that exist and the
ones that do not yet, the giving channels, the contact addresses, and
`SEPARATION`: the two sentences every money-adjacent page draws, in the same
words, keeping donations, commercial services and tokens apart. Each fact names
the record it was read from. A page never types one of these itself.

## Tests — one runner

`@playwright/test` runs everything. `pnpm test:unit` (no browser) holds the
site to its records: every paper and model named exists, every menu and page
link lands, and no page says what the charity must never say (owning Hanzo AI,
controlling a treasury or protocol, tokens as donations or tax-exempt, sponsor
a node). `pnpm test:e2e` serves `out/` with `scripts/serve.mjs`.

## Blue is the hero, in the water — `src/components/Portal.tsx`

The panel is the clip, not an iframe: zoolabs.io is the full room (feelings,
voice, history) and the panel links it as `Open Blue ↗` rather than framing it,
because a frame brought a second header, sign-in and footer into this page.
Turns are laid along the edges, Blue left and the reader right, so the middle of
the frame, where the whale is, stays water. The panel asks the public lane
(`api.hanzo.ai/v1/chat/public`, `zen-free`) with no credential; a spent daily
allowance sends the reader to zoolabs.id.

The film is three files with one stem, all cut from the foundation's own render:

| File | What | Size |
|---|---|---|
| `public/videos/blue.webm` | AV1, 1080p, 5.04 s loop, no audio | ~390 KB |
| `public/videos/blue.mp4` | H.264 High 4.1, same loop, `+faststart` | ~900 KB |
| `public/videos/blue-960.webp`, `blue-1920.webp` | the loop's first frame, the still under the film | ~6 / 17 KB |
| `public/videos/blue.jpg` | the same frame as JPEG, the `<img>`'s `src` fallback | ~42 KB |

The loop opens on the source's frame 60 (the beluga centred, face up), so the
poster, the first frame and what a reduced-motion reader sees are one picture.
Re-cut from the source render with `trim` 60–121 then 0–60, `concat`, then
libsvtav1 `-crf 27` and libx264 `-preset veryslow -crf 22`; each `<source>`
names its codec so a browser skips the one it cannot decode.

- **Never an empty box.** The still is an `<img>` under the `<video>` (which has
  no poster): it paints as soon as it arrives, before the scripts, and stays
  when the film is refused. React preloads it (eager, `fetchPriority` high).
  It was a video poster until November 2026; a poster paints only once the
  media element is set up, which made it the slowest paint on a phone.
- **Reduced motion gets the still and no film**: there is no `autoplay`
  attribute and `preload='none'`; `Film` calls `play()` only when the panel is on
  screen and motion is welcome, and pauses otherwise.
- **The water answers** (`data-mood` on `.portal`): `listen` while a question is
  out and no word has come back — the film eases to 0.8× and the frame breathes;
  `speak` while the answer streams — 1.35×, leaned in 4%, a wash of light over
  the animal; `rest` after, back to 1×. The pace is one property on the media
  element eased a step a frame; the rest is transform and opacity. Reduced
  motion keeps the light and drops the movement.
- **Signed in or not, the panel is the same.** zoo.ngo holds no session: it is a
  static export with no `/api` routes, `AuthContext` is mounted nowhere, and the
  ask carries no cookie or bearer. A person signed in at zoolabs.id sees the
  page a stranger sees.

## Publishing — the Sites plane, `zoo/ngo`

zoo.ngo is `infra/aws/routes/sites.yaml` `zoo-ngo` in hanzoai/universe:
staticFiles over `s3://hanzo-sites/zoo/ngo` (the in-cluster S3 gateway, whose
bucket is AWS `hanzo-s3-hanzo-sites-532217001883`). GitHub Pages is off for
this repo; nothing it published is served. `.github/workflows/deploy.yml` builds
every push and pull request, holds the export to carrying the film, and on main
publishes through `hanzoai/ci`'s site action as slug `ngo`. Its KMS credential
is the run's own GitHub ID token (`id-token: write`) exchanged at IAM for the CI
application the repository speaks for, with no stored secret; it publishes once
IAM answers that token for org `zoo` and the Sites plane holds the project `ngo`
there. Until then the publish step fails and says which.

A copy placed in the prefix by hand must be the WHOLE export. The copies made
in October left out `videos/`, `models/`, `document/`, `guidebook.pdf` and the
sitemaps, and the hero answered 404 for its film while every build carried it;
the bucket's version history holds no object under `zoo/ngo/videos/` before
2026-10-22.

`zooai/zoo` still carries a second lane for the same slug
(`.github/workflows/deploy.yml`, slug `ngo`, from `foundation/**`), the site
this repo replaced. Retire it before the project is created, or a push there
puts the old foundation site on zoo.ngo.
