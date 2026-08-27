class InventoryPage {
  constructor(page) {
    this.page = page;
    this.inventoryItems = page.locator('.inventory_item');
    this.cartIcon = page.locator('.shopping_cart_link');
    this.cartBadge = page.locator('.shopping_cart_badge');
    this.sortDropdown = page.locator('[data-test="product_sort_container"]');
  }

  async getItemCount() {
    return this.inventoryItems.count();
  }

  async addItemToCartByName(name) {
    const item = this.inventoryItems.filter({ hasText: name });
    await item.locator('button').click();
  }

  async getCartCount() {
    const badge = this.cartBadge;
    if (await badge.isVisible()) {
      return parseInt(await badge.textContent(), 10);
    }
    return 0;
  }

  async sortBy(option) {
    await this.sortDropdown.selectOption(option);
  }
}

module.exports = { InventoryPage };
