import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { WelcomePage } from '../pages/WelcomePage';

type Fixtures = {
  welcomePage: WelcomePage;
  loginPage: LoginPage;
};

export const test = base.extend<Fixtures>({
  welcomePage: async ({ page }, use) => {
    await use(new WelcomePage(page));
  },
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
});

export { expect } from '@playwright/test';
