/**
 * The papers this site may cite, and nothing else.
 *
 * The papers repository is the foundation's research archive, and it holds
 * more than research: whitepapers for tokens, a DAO treasury, NFT markets,
 * securities positioning, and abstracts that report field deployments, users
 * and partners nobody has evidenced. A charity's site citing one of those
 * adopts it. So a paper is cited only when its abstract is research and only
 * research — a method, a model, an analysis — with no token, NFT, treasury,
 * chain, market, deployment, user or partner claim in it.
 *
 * Every page reads this list; `tests/unit/records.spec.ts` fails on any paper
 * a page names that is not on it. To add one, read its abstract against the
 * rule above, then add it here with what it is.
 */
export const CITED = {
  'zoo-conservation-ai': 'Deep learning for wildlife population monitoring and habitat assessment',
  'zoo-species-classification': 'Few-shot visual recognition of species with almost no labelled images',
  'zoo-habitat-modeling': 'Neural models of how species distributions shift under climate change',
  'zoo-federated-wildlife': 'Federated learning across sites whose wildlife data cannot be pooled',
  'zoo-hamiltonian-llm': 'Language models framed through Hamiltonian mechanics',
  'embedding-7680': 'A 7,680-dimension embedding model and what the extra width buys',
  'zoo-avatar-tutors': 'AI tutors across logic, biology, computer science, mathematics and physics',
} as const;

export type Cited = keyof typeof CITED;
