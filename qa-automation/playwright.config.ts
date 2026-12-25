import { defineConfig, devices } from '@playwright/test';
import 'dotenv/config';

export default defineConfig({
  testDir: './tests',

  fullyParallel: true,

  forbidOnly: !!process.env.CI,

  retries: process.env.CI ? 2 : 0,

  workers: process.env.CI ? 2 : undefined,

  reporter: 'html',

  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
  },

  projects: [
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts$/,
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
      },
    },

    {
      name: 'chromium',
      testIgnore: /locale\.spec\.ts$/,
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        storageState: 'playwright/.auth/user.json',
      },
      dependencies: ['setup'],
    },

    {
      name: 'chromium-ua',
      testMatch: /locale\.spec\.ts$/,
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        locale: 'uk-UA',
      },
    },

    {
      name: 'chromium-en',
      testMatch: /locale\.spec\.ts$/,
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        locale: 'en-US',
      },
    },

    {
      name: 'chromium-pl',
      testMatch: /locale\.spec\.ts$/,
      use: {
        ...devices['Desktop Edge'],
        channel: 'msedge',
        locale: 'pl-PL',
      },
    },
  ],
});