import { test, expect } from '../fixtures';

test('User should be authorized using saved storage state', async ({
  authenticatedPage,
}) => {
  await expect(
    authenticatedPage.getByText('My Profile', { exact: true })
  ).toBeVisible();

  await expect(
    authenticatedPage.getByText('Add Recipe', { exact: true })
  ).toBeVisible();

  await expect(
    authenticatedPage.getByRole('link', { name: 'Log in' })
  ).toHaveCount(0);
});