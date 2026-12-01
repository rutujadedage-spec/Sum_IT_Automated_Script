import { test, expect } from '../../src/fixtures/testFixtures';
import { env } from '../../src/config/env';
import { API_ENDPOINTS } from '../../src/config/routes';

test.describe('Login Flow - https://stg.sum-it.eu/welcome', () => {
  test.beforeEach(async ({ welcomePage, loginPage }) => {
    await welcomePage.goto();
    await welcomePage.clickSignIn();
    await loginPage.waitForVisible(loginPage.emailInput);
  });

  test('navigates from /welcome to /login via Sign in button', async ({ page, welcomePage, loginPage }) => {
    await welcomePage.goto();
    await expect(welcomePage.signInButton).toBeVisible();
    await expect(welcomePage.createAccountButton).toBeVisible();

    await welcomePage.clickSignIn();
    await expect(page).toHaveURL(/\/login/);
    await expect(loginPage.emailInput).toBeVisible();
  });

  test('renders login form elements', async ({ loginPage }) => {
    await expect(loginPage.emailInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.passwordInput).toHaveAttribute('type', 'password');
    await expect(loginPage.submitButton).toBeVisible();
  });

  test('logs in with valid credentials, lands on /apps, and persists session on reload', async ({
    page,
    loginPage,
  }) => {
    test.skip(
      !env.testUserEmail || !env.testUserPassword,
      'Set TEST_USER_EMAIL and TEST_USER_PASSWORD in .env to run valid login test.',
    );

    const loginResponsePromise = page.waitForResponse(
      (res) => res.url().includes(API_ENDPOINTS.login) && res.request().method() === 'POST',
    );

    await loginPage.login(env.testUserEmail, env.testUserPassword);

    const loginResponse = await loginResponsePromise;
    expect(loginResponse.status()).toBe(200);

    await loginPage.waitForLoginSuccess();
    await expect(page).toHaveURL(/\/apps/);

    // Verify HttpOnly refresh cookie keeps session alive after reload
    const refreshPromise = page.waitForResponse(
      (res) => res.url().includes(API_ENDPOINTS.refresh) && res.request().method() === 'POST',
    );
    await page.reload({ waitUntil: 'domcontentloaded' });
    const refreshResponse = await refreshPromise;
    expect(refreshResponse.status()).toBe(200);
    await loginPage.waitForLoginSuccess();
    await expect(page).toHaveURL(/\/apps/);
  });
});
