
1
import { test, expect } from '@playwright/test';
2
​
3
test('test', async ({ page }) => {
4
  await page.goto('https://stg.sum-it.eu/');
5
  await page.goto('https://stg.sum-it.eu/welcome');
6
  await page.getByRole('button', { name: 'Sign in' }).click();
7
  await page.getByRole('textbox', { name: 'Email' }).click();
8
  await page.getByRole('textbox', { name: 'Email' }).fill('rutuja.dedage@tekditechnologies.com');
9
  await page.getByRole('textbox', { name: 'Password' }).click();
10
  await page.getByRole('textbox', { name: 'Password' }).fill('Rutuja@20002');
11
  await page.getByRole('button', { name: 'Sign in' }).click();
12
  await page.getByRole('button', { name: 'Books' }).click();
13
  await page.getByRole('link', { name: 'More' }).click();
14
  await page.getByRole('button', { name: 'Organisation Profile Company' }).click();
15
  await page.getByRole('textbox', { name: 'Legal name' }).click();
16
  await page.getByRole('textbox', { name: 'Legal name' }).fill('Zoho_2');
17
  await page.getByRole('textbox', { name: 'Phone' }).click();
18
  await page.getByRole('textbox', { name: 'Phone' }).fill('9098787654');
19
  await page.getByRole('textbox', { name: 'Postal code' }).click();
20
  await page.getByRole('textbox', { name: 'City' }).click();
21
  await page.locator('.grid > .sumit-input').click();
22
  await page.getByRole('button', { name: 'Verify' }).click();
23
  await page.locator('body').press('ArrowDown');
24
  await page.getByText('LogoUpload logoRemoveCompany').click();
25
  await page.getByText('LogoUpload logoRemoveCompany').click();
26
  await page.locator('body').press('ControlOrMeta+-');
27
  await page.locator('body').press('ControlOrMeta+-');
28
  await page.locator('body').press('ControlOrMeta+-');
29
  await page.locator('body').press('ControlOrMeta+-');
// Locate the Bank Account section
const bankSection = page.getByText('Bank Account', {
    exact: true
});

// Scroll to the section
await bankSection.scrollIntoViewIfNeeded();

// Verify that it is visible
await expect(bankSection).toBeVisible();

// Locate IBAN field
const ibanField = page.getByRole('textbox', {
    name: 'IBAN'
});

// Wait for the field
await expect(ibanField).toBeVisible();

// Enter test data
await ibanField.fill('YOUR_TEST_IBAN');



36
  await page.locator('body').press('ControlOrMeta+-');
37
  await page.getByRole('textbox', { name: 'Phone' }).click();
38
  await page.getByRole('textbox', { name: 'Phone' }).fill('');
39
  await page.getByRole('button', { name: 'Save Organisation Profile' }).click();
40
  await page.locator('body').press('ControlOrMeta+-');
41
  await page.locator('body').press('ControlOrMeta+-');
42
  await page.locator('body').press('ControlOrMeta+-');
43
  await page.locator('body').press('ControlOrMeta+-');
44
  await page.locator('body').press('ControlOrMeta+-');
45
  await page.locator('body').press('ControlOrMeta+-');
46
  await page.locator('body').press('ControlOrMeta+=');
47
  await page.locator('body').press('ControlOrMeta+=');
48
  await page.locator('body').press('ControlOrMeta+=');
49
  await page.locator('body').press('ControlOrMeta+=');
50
});
