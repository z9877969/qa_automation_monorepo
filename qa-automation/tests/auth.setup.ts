import { test as setup, expect } from '../fixtures';
import path from 'node:path';

const authFile = path.join(
  __dirname,
  '../playwright/.auth/user.json'
);

setup('Authenticate user', async ({ page, loginPage }) => {
  const email = process.env.TEST_EMAIL;
  const password = process.env.TEST_PASSWORD;

  if (!email || !password) {
    throw new Error('Missing TEST_EMAIL or TEST_PASSWORD');
  }

  await loginPage.open();
  await loginPage.login(email, password);

  await page.waitForURL('/');

  await expect(
    page.getByText('My Profile', { exact: true })
  ).toBeVisible();

  await page.context().storageState({
    path: authFile,
  });
});