import { test, expect } from '@playwright/test';

test('valid user can login', async ({page}) => {
await page.goto('https://saucedemo.com');

await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('invalid_secret_sauce');
await page.getByRole('button',{name: 'Login'}).click();

await expect(page.locator('[data-test="error"]')).toBeVisible();
});