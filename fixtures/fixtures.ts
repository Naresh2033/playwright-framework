import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CartPage } from '../pages/CartPage';
import { users } from '../utils/testData';

type MyFixtures ={
loginPage: LoginPage;
inventoryPage: InventoryPage;
cartPage: CartPage;
loggedInInventory: InventoryPage;
};

export const test = base.extend<MyFixtures>({
loginPage: async({page}, use) => {
await use(new LoginPage(page));
},

inventoryPage: async ({page},use) => {
await use(new InventoryPage(page));
},

cartPage: async ({page},use) => {
await use(new CartPage(page));
},

// Opens the site, logs in, then hands the InventoryPage to the test
loggedInInventory: async ({ page, loginPage, inventoryPage}, use) => {
await loginPage.open();
await loginPage.login('standard_user','secret_sauce');
await use(inventoryPage);
},
});

export{ expect }; 