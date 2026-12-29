import { test,expect } from '@playwright/test';

const BASE = 'https://the-internet.herokuapp.com';

test('accept a JS alert',async ({ page }) => {
await page.goto(`${BASE}/javascript_alerts`);

page.once('dialog', async dialog => {
expect(dialog.message()).toBe('I am a JS Alert');
await dialog.accept(); 

});


await page.getByRole('button', { name: 'Click for JS Alert'}).click();
await expect(page.locator('#result')).toHaveText('You successfully clicked an alert');
});

test('type into a JS prompt', async ({ page }) => {
await page.goto(`${BASE}/javascript_alerts`);

page.once('dialog', dialog => dialog.accept('Naresh'));

await page.getByRole('button', { name: 'Click for JS prompt'}).click();

await expect(page.locator('#result')).toHaveText('You entered: Naresh');
});

test('type inside an iframe', async ({ page }) => {
await page.goto(`${BASE}/iframe`);

const editor = page.frameLocator('#mce_0_ifr').locator('#tinymce');
await editor.fill('Hello from playwright');

await expect(editor).toHaveText('Hello from playwright');
});

test('handle a new tab', async ({ page, context }) => {
await page.goto(`${BASE}/windows`);

const [newPage] = await Promise.all ([
	context.waitForEvent('page'),
	page.getByRole('link', { name: 'Click here'}).click(),

]);

await newPage.waitForLoadState();
await expect(newPage.locator('h3')).toHaveText('New Window');


await page.bringToFront();
await expect(page.locator('h3')).toHaveText('Opening a new window');
});

