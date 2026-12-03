import { expect, test, type Page } from '@playwright/test';
import { REDIRECTS, ROUTES, THIRD_PARTY_HOSTS, WIDTHS } from './routes';

/** Whether a URL (or a console line naming one) is on a host routes.ts allows. Exact host, never a substring. */
const thirdParty = (text: string) =>
  (text.match(/https?:\/\/[^\s/"')]+/g) ?? [text]).some((u) => {
    try {
      return THIRD_PARTY_HOSTS.includes(new URL(u.includes('://') ? u : `https://${u}`).host);
    } catch {
      return false;
    }
  });

/** Internal links of the top bar (not the footer's) that are actually on screen. */
const visibleNavLinks = (page: Page) =>
  page.locator('nav.bar a[href^="/"]').evaluateAll(
    (as) =>
      as.filter((a) => {
        const r = a.getBoundingClientRect();
        const s = getComputedStyle(a);
        return r.width > 0 && r.height > 0 && s.visibility !== 'hidden';
      }).length,
  );

for (const route of ROUTES) {
  for (const width of WIDTHS) {
    test(`${route} @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const problems: string[] = [];
      page.on('pageerror', (e) => problems.push(`pageerror: ${e.message}`));
      // A page asks only its own origin, and the hosts routes.ts names.
      const origin = new URL(page.url() === 'about:blank' ? test.info().project.use.baseURL! : page.url()).origin;
      page.on('request', (r) => {
        const url = new URL(r.url());
        if (url.protocol.startsWith('http') && url.origin !== origin && !thirdParty(url.host)) {
          problems.push(`third-party request: ${r.url()}`);
        }
      });
      page.on('console', (m) => {
        if (m.type() !== 'error') return;
        // The browser's "Failed to load resource" line names the URL only in location().
        const where = m.location().url ?? '';
        if (thirdParty(where) || thirdParty(m.text())) return;
        problems.push(`console: ${m.text()} (${where})`);
      });

      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status(), 'HTTP status').toBe(200);

      await expect(page.locator('h1'), 'exactly one h1').toHaveCount(1);

      const { scroll, inner } = await page.evaluate(() => ({
        scroll: document.scrollingElement!.scrollWidth,
        inner: window.innerWidth,
      }));
      expect(scroll, `scrollWidth ${scroll} > innerWidth ${inner}`).toBeLessThanOrEqual(inner);

      // Scroll through the page so lazy images load, then judge them.
      await page.evaluate(async () => {
        for (let y = 0; y < document.body.scrollHeight; y += window.innerHeight / 2) {
          window.scrollTo({ top: y, behavior: 'instant' });
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo({ top: 0, behavior: 'instant' });
      });
      await page.waitForLoadState('networkidle');
      const images = await page.evaluate(() =>
        [...document.images].map((i) => ({
          src: i.currentSrc || i.src,
          alt: i.getAttribute('alt'),
          ok: i.complete && i.naturalWidth > 0,
        })),
      );
      for (const i of images) {
        expect(i.alt, `img without alt: ${i.src}`).not.toBeNull();
        if (!thirdParty(i.src)) expect(i.ok, `img did not load: ${i.src}`).toBe(true);
      }

      // The nav is reachable: links in view on desktop, the menu button on a phone.
      if (width >= 1280) {
        expect(await visibleNavLinks(page), 'visible desktop nav links').toBeGreaterThan(2);
      } else {
        // A named destination is hidden until the menu opens, and shown after.
        const button = page.locator('nav.bar').getByRole('button', { name: /menu/i });
        const transparency = page.locator('nav.bar').getByRole('link', { name: 'Transparency', exact: true });
        await expect(button).toBeVisible();
        await expect(transparency).toBeHidden();
        await button.click();
        await expect(transparency).toBeVisible();
      }

      expect(problems, problems.join('\n')).toEqual([]);
    });
  }
}

for (const [from, to] of Object.entries(REDIRECTS)) {
  test(`${from} forwards to ${to}`, async ({ request }) => {
    // Read the markup itself: in a browser the refresh would already have left the page.
    const res = await request.get(from);
    expect(res.status()).toBe(200);
    const html = await res.text();
    expect(html).toMatch(new RegExp(`<meta[^>]*http-equiv="refresh"[^>]*content="0; url=${to}"`));
  });
}
