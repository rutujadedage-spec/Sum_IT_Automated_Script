import { Locator, Page } from '@playwright/test';
import { BasePage } from './BasePage';
import { ROUTES } from '../config/routes';

export class LoginPage extends BasePage {
  readonly emailInput: Locator;
  readonly passwordInput: Locator;
  readonly submitButton: Locator;

  constructor(page: Page) {
    super(page);
    this.emailInput = page.locator('#email');
    this.passwordInput = page.locator('#password');
    this.submitButton = page.locator('button[type="submit"]');
  }

  async goto(): Promise<void> {
    await this.navigateTo(ROUTES.login);
    await this.waitForVisible(this.emailInput);
  }

  async login(email: string, password: string): Promise<void> {
    await this.waitForVisible(this.emailInput);
    await this.emailInput.fill(email);
    await this.waitForVisible(this.passwordInput);
    await this.passwordInput.fill(password);
    await this.waitForVisible(this.submitButton);
    await this.submitButton.click();
  }

  async waitForLoginSuccess(): Promise<void> {
    await this.waitForUrl(/\/apps/);
  }
}
