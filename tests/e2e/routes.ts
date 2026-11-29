/** The final route list. Every browser check, the link crawl and Lighthouse read from here. */
export const ROUTES = [
  '/', '/about/', '/research/', '/models/', '/conservation/', '/education/', '/infrastructure/',
  '/programs/', '/governance/', '/transparency/', '/impact/', '/donate/', '/contact/', '/terms/',
] as const;

/** Pages that only forward, by meta refresh, to the page that now holds the content. */
export const REDIRECTS: Record<string, string> = {
  '/ai/': '/models/',
  '/donation/': '/donate/',
  '/donation/crypto/': '/donate/',
  '/blog/': '/research/',
};

export const WIDTHS = [375, 768, 1440] as const;

/** Hosts the sandbox blocks or that serve third-party analytics: a failed request to one is not a page defect. */
export const THIRD_PARTY_HOSTS = [
  'api.hanzo.ai',
  'analytics',
  'google-analytics.com',
  'googletagmanager.com',
  // Counts are read live from GitHub's unauthenticated API, which answers 403 once
  // a client is rate-limited (the sandbox proxy, a shared CI runner); the page degrades.
  'api.github.com',
  // The proof registry answers only to zoo.ngo origins (CORS), so the same fetch
  // is blocked from the local server. Held to account only against the live site.
  ...(new URL(process.env.SITE_URL ?? 'http://127.0.0.1:4173').hostname.endsWith('zoo.ngo') ? [] : ['proofs.zoo.ngo']),
];
