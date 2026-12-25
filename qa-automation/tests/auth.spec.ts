import { test, expect } from '../fixtures/base';

test('User should be authorized using saved storage state', async ({ page }) => {
  await page.goto('/');

  await expect(
    page.getByText('My Profile', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByText('Add Recipe', { exact: true })
  ).toBeVisible();

  await expect(
    page.getByRole('link', { name: 'Log in' })
  ).toHaveCount(0);
});