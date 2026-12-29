import {test,expect} from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';

test('added items appears in the cart',async({ page }) => {
const loginPage = new LoginPage(page);
const inventoryPage = new InventoryPage(page);
const cartPage = new CartPage(page);

await loginPage.open();
await loginPage.login('standar_user','secrete_sauce');
await page.waitForTimeout(3000);

await inventoryPage.addToCart('sauce-labs-backpack');
await page.waitForTimeout(3000);
await expect(inventoryPage.cartBadge).toHaveText('1');

await page.waitForTimeout(3000);
await inventoryPage.openCart();
await page.waitForTimeout(3000);
await expect(page).toHaveURL(/cart/);
await expect(cartPage.items).toHaveCount(1);
await expect(cartPage.items).toContainText('Sauce Labs Backpack');
});
