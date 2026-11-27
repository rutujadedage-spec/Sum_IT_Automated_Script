import { test, expect } from '@playwright/test';

test('Sum-IT Login Automation', async ({ page }) => {

    // Step 1: Open Sum-IT
    await page.goto('https://dev-sum-it.tekdinext.com/welcome');

    // Step 2: Navigate to Sign In
    await page.getByRole('link', { name: /sign in/i }).click();

    // Step 3: Enter email
    await page.getByLabel(/email/i).fill(
        process.env.SUMIT_EMAIL
    );

    // Step 4: Enter password
    await page.getByLabel(/password/i).fill(
        process.env.SUMIT_PASSWORD
    );

    // Step 5: Click Login
    await page.getByRole('button', {
        name: /sign in|log in|login/i
    }).click();

    // Step 6: Verify successful login
    await expect(
        page.getByRole('button', { name: /books/i })
    ).toBeVisible({ timeout: 30000 });

    console.log('Sum-IT login successful!');

    // Keep browser open for inspection
    await page.pause();

});