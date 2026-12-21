import { expect, test } from '@playwright/test';

const survey = '/blog/seven-generations-of-open-intelligence/';

test('a battery failure changes the denominator, never the detection count', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto(survey);
  const section = page.locator('#zen-2');
  const nights = section.getByRole('slider', { name: 'Nights with a dead battery' });
  await expect(section).toContainText('50.00%');
  await nights.press('ArrowLeft');
  await expect(section).toContainText('44.44%');
  await nights.press('End');
  await expect(section).toContainText('100.00%');
  await expect(section).toContainText('40.00%');
  await nights.press('Home');
  await expect(section).toContainText('4 detections ÷ 10 working nights');
  await expect(section.getByText('40.00%', { exact: true })).toHaveCount(2);
  for (const id of ['zen-2', 'zen-8']) {
    expect(await page.locator('#' + id).evaluate((el) => el.scrollWidth <= el.clientWidth)).toBe(true);
  }
});

test('both learners start together, then cross 80% in rounds six and eleven', async ({ page }) => {
  await page.goto(survey);
  const section = page.locator('#zen-8');
  const rounds = section.getByRole('slider', { name: 'Practice rounds in the example' });
  await expect(section).toContainText('80.00%');
  await expect(section).toContainText('74.06%');
  await rounds.press('Home');
  await expect(section.getByText('60.00%', { exact: true })).toHaveCount(2);
  for (let i = 1; i <= 11; i++) {
    await rounds.press('ArrowRight');
    if (i === 2) await expect(section.getByText('65.70%', { exact: true })).toHaveCount(2);
    if (i === 5) await expect(section).toContainText('77.56%');
    if (i === 6) await expect(section).toContainText('80.05%');
    if (i === 10) await expect(section).toContainText('79.54%');
    if (i === 11) await expect(section).toContainText('80.59%');
  }
});
