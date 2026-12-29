import { test, expect } from '@playwright/test';

test('home page has Playwright in the title', async ({ page }) => {
  await page.goto('https://playwright.dev');

  await page.waitForTimeout(3000);

  await expect(page).toHaveTitle(/Playwright/);
});