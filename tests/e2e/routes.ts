/** The final route list. Every browser check, the link crawl and Lighthouse read from here. */
export const ROUTES = [
  '/', '/about/', '/research/', '/blog/', '/blog/seven-generations-of-open-intelligence/', '/models/',
  '/blog/federated-intelligence/', '/blog/rust-for-open-science/',
  '/conservation/', '/education/', '/infrastructure/', '/programs/', '/governance/', '/transparency/',
  '/impact/', '/donate/', '/contact/', '/terms/',
] as const;

/** Pages that only forward, by meta refresh, to the page that now holds the content. */
export const REDIRECTS: Record<string, string> = {
  '/ai/': '/models/',
  '/donation/': '/donate/',
  '/donation/crypto/': '/donate/',
};

export const WIDTHS = [375, 768, 1440] as const;

/**
 * Hosts a page may request without it being a defect: api.hanzo.ai, where Blue's
 * panel sends a question and the site's telemetry posts its pageview events. Every
 * other host is a defect, and routes.spec.ts fails on any request to one.
 */
export const THIRD_PARTY_HOSTS = ['api.hanzo.ai'];
