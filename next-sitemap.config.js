/**
 * @type {import('next-sitemap').IConfig}
 * @see https://github.com/iamvishnusankar/next-sitemap#readme
 */
module.exports = {
  siteUrl: 'https://zoo.ngo',
  generateRobotsTxt: true,
  // Redirect pages are addresses, not pages: they stay out of the index.
  exclude: ['/ai', '/blog', '/donation', '/donation/crypto', '/404'],
  robotsTxtOptions: {
    policies: [{ userAgent: '*', allow: '/' }],
  },
};
