import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

// Values in .env win; .env.example supplies the public demo defaults.
dotenv.config({ path: ['.env', '.env.example'], quiet: true });

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [['list'], ['html', { open: 'never' }]],
  use: {
    baseURL: process.env.BASE_URL,
    testIdAttribute: 'data-test',
    screenshot: 'on',
    trace: 'retain-on-failure',
    video: 'retain-on-failure',
    launchOptions: { slowMo: Number(process.env.SLOWMO ?? 0) },
  },
  projects: [
    {
      name: 'chromium',
      // BROWSER_CHANNEL=chrome or msedge uses an installed browser; empty uses Playwright's Chromium.
      use: { ...devices['Desktop Chrome'], channel: process.env.BROWSER_CHANNEL || undefined },
    },
  ],
});
