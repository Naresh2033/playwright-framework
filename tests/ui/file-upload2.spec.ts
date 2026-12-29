import { test,expect } from '@playwright/test';
import * as path from 'path';
import * as fs from 'fs';

const BASE = 'https://the-internet.herokuapp.com';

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