import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.beforeEach(async ({ page }) => {
const loginPage = new LoginPage(page);
await loginPage.open();
await loginPage.login('standar_user','secret_sauce');
});

test('inventory shows 6 prodcuts', async({ page }) => {
await expect(page).toHaveURL(/inventory/);
await expect(page.locator('.inventory_item')).toHaveCount(6);
await page.waitForTimeout(3000); 
});


test('sort prodcuts by price low to high', async({page}) => {
await page.locator('[data-test="product-sort-container"]').selectOption('lohi');
await page.waitForTimeout(3000); 

const firstPrice = await page.locator('.inventory_item_price').first().textContent();
expect(firstPrice).toBe('$7.99');
});

test('add item to cart updates the badge', async ({ page }) => {
await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
await page.waitForTimeout(3000); 

await expect(page.locator('.shopping_cart_badge')).toHaveText('1');
});

test('cart shows the added item', async ({ page }) => {
await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
await page.locator('.shopping_cart_link').click();
await page.waitForTimeout(3000); 

await expect(page).toHaveURL(/cart/);
await expect(page.getByText('Sauce Labs Backpack')).toBeVisible();

});