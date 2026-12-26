import { test, expect } from '@playwright/test';

test('Browser language matches configured locale', async ({ page }, testInfo) => {
  await page.goto('/');

  const language = await page.evaluate(() => navigator.language);

  expect(language).toBe(testInfo.project.use.locale);
});