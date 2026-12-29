import { test,expect } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

const BASE = 'https://the-internet.herokuapp.com';

test('upload a file', async({ page }) => {
await page.goto(`${BASE}/upload`);

const filePath = path.join(__dirname, 'sample.txt');
fs.writeFileSync(filePath, 'hello playwright');

await page.locator('#file-upload').setInputFiles(filePath);
await page.locator('#file-submit').click();

await expect(page.locator('#uploaded-files')).toHaveText('sample.txt');
});

test('download a file', async ({ page })=> {
await page.goto(`${BASE}/download`);

const [download] = await Promise.all([
page.waitForEvent('download'),
page.locator('.example a').first().click(),
]);

console.log('Downloaded:',download.suggestedFilename());
await download.saveAs(path.join(__dirname, download.suggestedFilename()));

expect(download.suggestedFilename()).not.toBe('');
});