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

/**
 * Hosts a page may request without it being a defect. Measured from the built pages'
 * network logs: no page requests any third-party host on load. Blue's panel calls
 * api.hanzo.ai only when a question is asked, which no test does, so a failed request
 * to it is not the page's fault. Everything else is a defect.
 */
export const THIRD_PARTY_HOSTS = ['api.hanzo.ai'];
