import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.use({
  viewport: null,
  launchOptions: {
    args: ['--start-maximized'],
  },
});

test.beforeEach(async ({page}) => {
await page.goto('https://saucedemo.com');
});

test('valid user can login in', async({page}) => {
await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('secret_sauce');
await page.waitForTimeout(3000); // keeps the browser open for 5 seconds, then it closes
await page.getByRole('button',{name: 'Login'}).click();

await page.waitForTimeout(5000); // keeps the browser open for 5 seconds, then it closes
await expect(page.getByText('Products')).toBeVisible();
});

test('wrong password shows an error', async ({page}) => {
await page.goto('https://saucedemo.com');

await page.getByPlaceholder('Username').fill('standard_user');
await page.getByPlaceholder('Password').fill('invalid_secret_sauce');
await page.getByRole('button',{name: 'Login'}).click();

//await page.pause(); // browser stays open here
await page.waitForTimeout(3000); // keeps the browser open for 5 seconds, then it closes


await expect(page.locator('[data-test="error"]')).toContainText("Username and password do not match");
});