import { defineConfig, devices } from '@playwright/test';
import { config } from './utils/envLoader';

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  retries: 1,
  timeout: Number(config.DEFAULT_TIMEOUT) || 30000,
  reporter: [
    ['list'],
    ['html',   { outputFolder: 'reports/playwright-report', open: 'never' }],
    ['allure-playwright', { outputFolder: 'reports/allure-results' }],
  ],
  use: {
    baseURL:    config.BASE_URL,
    trace:      'on-first-retry',
    screenshot: 'only-on-failure',
    video:      'on-first-retry',
    headless:   true,
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome']  } },
    { name: 'firefox',  use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit',   use: { ...devices['Desktop Safari']  } },
  ],
});
