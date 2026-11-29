import { expect, test } from '@playwright/test';

/**
 * Blue's floating door hides while Blue's panel is on screen. It looked for
 * the panel once, when the app mounted, so arriving at /education/ from
 * another page — through the menu, the usual way — left the door showing
 * beside the panel it opens.
 */
test('the floating door hides on a page with the panel, however the page was reached', async ({ page }) => {
  await page.setViewportSize({ width: 1440, height: 900 });
  // The door is the 'Ask Blue' button outside any panel; the panel's own send
  // button carries the same name.
  const door = page.locator('button[aria-label="Ask Blue"]:not(.portal button)');
  await page.goto('/about/');
  await expect(door).toBeVisible();
  // Client-side navigation, as the menu does it.
  await page.evaluate(() => (window as unknown as { next: { router: { push: (u: string) => void } } }).next.router.push('/education/'));
  await page.waitForURL('**/education/');
  await page.locator('#blue .portal').scrollIntoViewIfNeeded();
  await expect(door).toHaveCount(0);
});
