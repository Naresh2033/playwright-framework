import { test, expect } from '../fixtures/fixtures';

test('added item appears in the cart', async({ page, loggedInInventory, cartPage }) => {
await loggedInInventory.addToCart('sauce-labs-backpack');
await expect(loggedInInventory.cartBadge).toHaveText('1');

await loggedInInventory.openCart();
await page.waitForTimeout(3000);
await expect(page).toHaveURL(/cart/);
await expect(cartPage.items).toHaveCount(1);
await page.waitForTimeout(3000);
await expect(cartPage.items).toContainText('Sauce Labs Backpack');
}); 