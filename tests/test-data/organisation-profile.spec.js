import { test, expect } from '@playwright/test';
import 'dotenv/config';

test('Sum-IT Organisation Profile', async ({ page }) => {

  // Step 1: Open Sum-IT
  await page.goto('https://stg.sum-it.eu/welcome');

  // Step 2: Login
  await page.getByRole('button', { name: 'Sign in' }).click();

  await page.getByRole('textbox', { name: 'Email' })
    .fill(process.env.SUMIT_EMAIL);

  await page.getByRole('textbox', { name: 'Password' })
    .fill(process.env.SUMIT_PASSWORD);

  await page.getByRole('button', { name: 'Sign in' }).click();

  // Step 3: Verify successful login
  await expect(
    page.getByRole('link', { name: 'Dashboard' })
  ).toBeVisible();

  // Step 4: Navigate to More
  await page.getByRole('link', { name: 'More' }).click();

  // Step 5: Open Organisation Profile
  await page.getByRole('button', {
    name: /Organisation Profile Company/
  }).click();

  // Step 6: Update Company Details
  await page.getByRole('textbox', { name: 'Legal name' })
    .fill('Zoho_1');

  // Step 7: Update Address
  await page.getByRole('textbox', { name: 'Address line 1' })
    .fill('Netherlands');

  await page.getByRole('textbox', { name: 'Postal code' })
    .fill('1012 AW');

  // Step 8: Update Bank Account
  await page.getByRole('textbox', { name: 'IBAN' })
    .fill(process.env.TEST_IBAN);

  // Step 9: Save Organisation Profile
  const saveButton = page.getByRole('button', {
    name: 'Save Organisation Profile'
  });

  await expect(saveButton).toBeEnabled();
  await saveButton.click();

  console.log('Organisation Profile test completed');
});