import { Locator, Page, expect } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../config/routes';

export class WelcomePage extends BasePage {
  readonly signInButton: Locator;
  readonly createAccountButton: Locator;

  constructor(page: Page) {
    super(page);
    this.signInButton = page.getByRole('button', { name: 'Sign in' });
    this.createAccountButton = page.getByRole('button', { name: 'Create your account' });
  }

  async goto(): Promise<void> {
    await this.navigateTo(ROUTES.welcome);
    await this.waitForVisible(this.signInButton);
  }

  async clickSignIn(): Promise<void> {
    await this.waitForVisible(this.signInButton);
    await expect(this.signInButton).toBeEnabled();
    await Promise.all([this.waitForUrl(/\/login/), this.signInButton.click()]);
  }
}
