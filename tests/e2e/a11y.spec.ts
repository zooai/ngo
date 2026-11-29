import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { ROUTES } from './routes';

for (const route of ROUTES) {
  for (const width of [375, 1440]) {
    test(`a11y ${route} @${width}`, async ({ page }) => {
      await page.setViewportSize({ width, height: 900 });
      const res = await page.goto(route, { waitUntil: 'networkidle' });
      expect(res?.status(), 'HTTP status').toBe(200);

      const { violations } = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21aa'])
        .analyze();

      const line = (v: (typeof violations)[number]) =>
        `${v.impact} ${v.id}: ${v.help} (${v.nodes.length} nodes) e.g. ${v.nodes[0]?.target.join(' ')}`;
      const blocking = violations.filter((v) => v.impact === 'serious' || v.impact === 'critical');
      const rest = violations.filter((v) => !blocking.includes(v));
      if (rest.length) console.log(`[${route} @${width}] other violations:\n  ${rest.map(line).join('\n  ')}`);
      expect(blocking.map(line), 'serious or critical violations').toEqual([]);
    });
  }
}
