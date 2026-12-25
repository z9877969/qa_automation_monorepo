import { test as base, expect } from '@playwright/test';
import type { Page } from '@playwright/test';
import { LoginPage } from '../pageObjects/LoginPage';
import { AddRecipePage } from '../pageObjects/AddRecipePage';

type Fixtures = {
  loginPage: LoginPage;
  authenticatedPage: Page;
  addRecipePage: AddRecipePage;
};

export const test = base.extend<Fixtures>({
  loginPage: async ({ page }, use) => {
    const loginPage = new LoginPage(page);
    await use(loginPage);
  },

  authenticatedPage: async ({ page }, use) => {
    await page.goto('/');

    await expect(
      page.getByText('My Profile', { exact: true })
    ).toBeVisible();

    await use(page);
  },

  addRecipePage: async ({ authenticatedPage }, use) => {
    const addRecipePage = new AddRecipePage(
      authenticatedPage
    );

    await use(addRecipePage);
  },
});

export { expect };