import { Page, Locator } from '@playwright/test';

export class InventoryPage {
readonly items: Locator;
readonly cargBag: Locator;
readonly cartLink: Locator;

constructor(private page: Page) {
this.items=page.locator('.inventory_item');
this.cartBadge=page.locator('.shopping_cart_badge');
this.cartLink=page.locator('.shopping_cart_link');
}

async addToCart(productId: string) {
await this.page.locator(`[data-test="add-to-cart-${productId}"]`).click();
}

async openCart() {
await this.cartLink.click();
}
}


