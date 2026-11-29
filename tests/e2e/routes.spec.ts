import { expect, test, type Page } from '@playwright/test';
import { REDIRECTS, ROUTES, THIRD_PARTY_HOSTS, WIDTHS } from './routes';

const thirdParty = (text: string) => THIRD_PARTY_HOSTS.some((h) => text.includes(h));

/** Internal links of the nav that are actually on screen. */
const visibleNavLinks = (page: Page) =>
  page.locator('nav a[href^="/"]').evaluateAll(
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
          window.scrollTo(0, y);
          await new Promise((r) => setTimeout(r, 40));
        }
        window.scrollTo(0, 0);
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
        const button = page.locator('nav').getByRole('button', { name: /menu/i });
        await expect(button).toBeVisible();
        await button.click();
        await expect.poll(() => visibleNavLinks(page), { message: 'nav links after opening the menu' }).toBeGreaterThan(2);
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
