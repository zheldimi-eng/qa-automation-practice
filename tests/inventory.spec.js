const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const { InventoryPage } = require('../pages/InventoryPage');
const rawUsers = require('../test-data/users.json');

const SAUCE_PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';
const users = JSON.parse(
  JSON.stringify(rawUsers).replace(/\$\{SAUCE_PASSWORD\}/g, SAUCE_PASSWORD)
);

test.describe('Inventory', () => {
  let inventoryPage;

  test.beforeEach(async ({ page }) => {
    const loginPage = new LoginPage(page);
    await loginPage.navigate();
    await loginPage.login(users.validUser.username, users.validUser.password);
    inventoryPage = new InventoryPage(page);
  });

  test('should display inventory items', async () => {
    const count = await inventoryPage.getItemCount();
    expect(count).toBeGreaterThan(0);
  });

  test('should add item to cart', async () => {
    await inventoryPage.addItemToCartByName('Sauce Labs Backpack');
    const cartCount = await inventoryPage.getCartCount();
    expect(cartCount).toBe(1);
  });
});
