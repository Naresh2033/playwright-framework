import { test,expect } from '@playwright/test';

const BASE = 'https://the-internet.herokuapp.com';


test('type into a JS Confirm', async ({ page }) => {
await page.goto(`${BASE}/javascript_alerts`);
page.once('dialog', dialog => dialog.dismiss());
await page.getByRole('button', { name: 'Click for JS Confirm'}).click();
await expect(page.locator('#result')).toHaveText('You clicked: Cancel');
});