import { defineConfig, devices } from '@playwright/test';

/**
 * Playwright configuration
 * Docs: https://playwright.dev/docs/test-configuration
 *
 * Override the URLs without touching code, e.g.:
 *   BASE_URL=https://staging.example.com npx playwright test
 */
const BASE_URL = process.env.BASE_URL ?? 'https://www.saucedemo.com';
const API_URL = process.env.API_URL ?? 'https://jsonplaceholder.typicode.com';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,          // fail CI if someone leaves test.only
  retries: process.env.CI ? 2 : 0,       // retry flaky tests only on CI
  workers: process.env.CI ? 2 : undefined,
  timeout: 30_000,
  expect: { timeout: 5_000 },

  reporter: [
    ['list'],
    ['html', { open: 'never' }],
  ],

  use: {
    // Sauce Demo uses data-test="..." attributes, so getByTestId() reads those
    testIdAttribute: 'data-test',
    trace: 'on-first-retry',             // full trace when a retry happens
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    // ---------- UI tests (cross-browser) ----------
    {
      name: 'chromium',
      testDir: './tests/ui',
      use: { ...devices['Desktop Chrome'], baseURL: BASE_URL },
    },
    {
      name: 'firefox',
      testDir: './tests/ui',
      use: { ...devices['Desktop Firefox'], baseURL: BASE_URL },
    },
    {
      name: 'webkit',
      testDir: './tests/ui',
      use: { ...devices['Desktop Safari'], baseURL: BASE_URL },
    },
    {
      name: 'mobile-chrome',
      testDir: './tests/ui',
      grep: /@smoke/,                    // only smoke tests on mobile
      use: { ...devices['Pixel 7'], baseURL: BASE_URL },
    },

    // ---------- API tests (no browser) ----------
    {
      name: 'api',
      testDir: './tests/api',
      use: {
        baseURL: API_URL,
        extraHTTPHeaders: { Accept: 'application/json' },
      },
    },
  ],
});
