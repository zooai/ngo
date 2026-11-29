/**
 * What Zoo Labs has published, read from the places it is published.
 *
 * Every list the site shows a count of comes from here, and every count on the
 * site is the length of one of these lists. There is no second way to arrive
 * at a number: nobody types one, and a page that wants "how many papers" asks
 * for `published.papers.length` or `useCorpus().papers`, which is the same
 * thing.
 *
 * `scripts/published.mjs` runs `gather` once per build and writes the answer to
 * `published.json`, which is committed: it is the last record the sources gave,
 * and it is what stands when a source does not answer. The browser runs
 * `gather` again after a page loads, for the sources that allow it.
 *
 * This module is pure — no React, no JSX — so the build script, the browser and
 * the tests all import the same rules.
 */

/** One open-weight model repository under huggingface.co/zenlm. */
export type Model = {
  id: string;
  /** Hugging Face's own label for what the model does, when it gives one. */
  task: string | null;
  /** The `license:` tag on the repository, when it carries one. */
  license: string | null;
  /** The model the weights were derived from, when the repository names one. */
  base: string | null;
  created: string;
};

/** One machine-checked proof, as proofs.zoo.ngo links it. */
export type Proof = { name: string; href: string };

export type Published = {
  /** Directory names in github.com/zoo-apps/papers that hold `<name>/<name>.tex`. */
  papers: string[];
  /** File names in github.com/zoo-apps/ZIPs/ZIPs matching `zip-<n>-*.md`. */
  proposals: string[];
  models: Model[];
  proofs: Proof[];
};

export const WHERE = {
  papers: 'https://github.com/zoo-apps/papers',
  proposals: 'https://github.com/zoo-apps/ZIPs/tree/main/ZIPs',
  models: 'https://huggingface.co/zenlm',
  proofs: 'https://proofs.zoo.ngo',
} as const;

/** The public page of one paper's source. */
export const paperUrl = (id: string) => `https://github.com/zoo-apps/papers/tree/main/${id}`;

async function read(url: string, as: 'json' | 'text' = 'json') {
  const answer = await fetch(url, { headers: { accept: as === 'json' ? 'application/json' : 'text/html' } });
  if (!answer.ok) throw new Error(`${answer.status} ${url}`);
  return as === 'json' ? answer.json() : answer.text();
}

type Entry = { path: string; type: string };

/**
 * A tree from GitHub, one request and no clone. A truncated tree would be a
 * short list that reads as a real one, so it is an error and the caller keeps
 * what it had.
 */
async function tree(repo: string, at: string): Promise<Entry[]> {
  const whole = await read(`https://api.github.com/repos/${repo}/git/trees/${at}`);
  if (whole.truncated) throw new Error(`truncated tree ${repo} ${at}`);
  return whole.tree;
}

/** A paper is a directory holding `<name>/<name>.tex` — the repository's own convention. */
export const papersIn = (entries: Entry[]) =>
  entries
    .filter((e) => {
      const [dir, file, more] = e.path.split('/');
      return e.type === 'blob' && !more && file === `${dir}.tex`;
    })
    .map((e) => e.path.split('/')[0])
    .sort();

/** A proposal is a file named for the number it carries. */
export const proposalsIn = (entries: Entry[]) =>
  entries.map((e) => e.path).filter((p) => /^zip-\d+-[^/]+\.md$/.test(p)).sort();

type HubModel = { id: string; pipeline_tag?: string; tags?: string[]; createdAt: string };

const tag = (tags: string[] | undefined, prefix: string) =>
  tags?.find((t) => t.startsWith(prefix))?.slice(prefix.length) ?? null;

export const modelsIn = (hub: HubModel[]): Model[] =>
  hub
    .map((m) => ({
      id: m.id,
      task: m.pipeline_tag ?? null,
      license: tag(m.tags, 'license:'),
      // `base_model:Org/Name` names the parent; `base_model:quantized:…` and
      // friends say how it was derived, and are not a second parent.
      base: m.tags?.find((t) => /^base_model:[^:]+$/.test(t))?.slice('base_model:'.length) ?? null,
      created: m.createdAt,
    }))
    .sort((a, b) => a.id.localeCompare(b.id));

/**
 * A proof is one source file proofs.zoo.ngo links into github.com/zooai/proofs.
 * The page is the record the count has to agree with, so the count is read
 * from it rather than typed beside it.
 */
export function proofsIn(html: string): Proof[] {
  const hrefs = html.match(/https:\/\/github\.com\/zooai\/proofs\/blob\/main\/[^"'\\\s<>]+/g) ?? [];
  return Array.from(new Set(hrefs))
    .sort()
    .map((href) => ({ name: href.split('/').pop() as string, href }));
}

/** How many models one Hugging Face listing returns. */
export const MODEL_PAGE = 1000;

/**
 * A listing exactly as long as the page it was asked for may have been cut
 * off, and a cut list would read as a real one. So it is an error, and the
 * caller keeps what it had, until the listing is paged.
 */
export function complete<T>(page: T[]): T[] {
  if (page.length >= MODEL_PAGE) throw new Error(`listing filled its page of ${MODEL_PAGE}; it may be truncated`);
  return page;
}

const SOURCE: { [K in keyof Published]: () => Promise<Published[K]> } = {
  papers: async () => papersIn(await tree('zoo-apps/papers', 'main?recursive=1')),
  proposals: async () => proposalsIn(await tree('zoo-apps/ZIPs', 'main:ZIPs')),
  models: async () =>
    modelsIn(complete(await read(`https://huggingface.co/api/models?author=zenlm&limit=${MODEL_PAGE}&full=true`))),
  proofs: async () => proofsIn(await read(WHERE.proofs, 'text')),
};

/** A source that will not answer, or answers with nothing, keeps the list we had. */
async function keep<T>(had: T[], ask: () => Promise<T[]>): Promise<T[]> {
  try {
    const now = await ask();
    return Array.isArray(now) && now.length > 0 ? now : had;
  } catch {
    return had;
  }
}

/** Reads every source in parallel; each one that fails keeps what `had` says. */
export async function gather(had: Published): Promise<Published> {
  const [papers, proposals, models, proofs] = await Promise.all([
    keep(had.papers, SOURCE.papers),
    keep(had.proposals, SOURCE.proposals),
    keep(had.models, SOURCE.models),
    keep(had.proofs, SOURCE.proofs),
  ]);
  return { papers, proposals, models, proofs };
}
