import { Page, Locator } from '@playwright/test';

export class LoginPage {
  readonly page: Page;
  readonly loginLink: Locator;
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly loginButton: Locator;

  constructor(page: Page) {
    this.page = page;

    this.loginLink = page.getByRole('link', {
      name: 'Log in',
    });

    this.emailInput = page.getByRole('textbox', {
      name: 'Enter your email address',
    });

    this.passwordInput = page.getByRole('textbox', {
      name: 'Create a strong password',
    });

    this.loginButton = page.getByRole('button', {
      name: 'Login',
    });
  }

  async open(): Promise<void> {
    await this.page.goto('/');
    await this.loginLink.click();
  }

  async login(
    email: string,
    password: string
  ): Promise<void> {
    await this.emailInput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }
}