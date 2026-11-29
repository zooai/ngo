import { defineConfig, devices } from '@playwright/test';

/**
 * One runner for every test in this repository.
 *
 * `unit` holds the rules that decide what the site may say — what counts as a
 * paper, a proof, a model — and runs with no browser. `e2e` serves the static
 * export in `out/` and drives it at the three widths the site is held to.
 */
const SITE = process.env.SITE_URL ?? 'http://127.0.0.1:4173';

export default defineConfig({
  testDir: 'tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  reporter: process.env.CI ? [['list'], ['html', { open: 'never' }]] : 'list',
  use: { baseURL: SITE, trace: 'off' },
  projects: [
    { name: 'unit', testDir: 'tests/unit' },
    {
      name: 'e2e',
      testDir: 'tests/e2e',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  // Only the browser tests need the export served; the rules run without it.
  webServer:
    process.env.SITE_URL || process.argv.includes('--project=unit')
      ? undefined
      : {
          command: 'node scripts/serve.mjs out 4173',
          url: SITE,
          reuseExistingServer: !process.env.CI,
        },
});
