import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  private readonly title: Locator;
  private readonly inventoryItems: Locator;
  private readonly cartBadge: Locator;

  constructor(private readonly page: Page) {
    this.title = page.locator('[data-test="title"]');
    this.inventoryItems = page.locator('[data-test="inventory-item"]');
    this.cartBadge = page.locator('[data-test="shopping-cart-badge"]');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }

  async expectProductCount(count: number): Promise<void> {
    await expect(this.inventoryItems).toHaveCount(count);
  }

  async addFirstProductToCart(): Promise<void> {
    await this.inventoryItems
      .first()
      .getByRole('button', { name: 'Add to cart' })
      .click();
    await expect(this.cartBadge).toHaveText('1');
  }

  async sortByPriceLowToHigh(): Promise<void> {
    await this.page
      .locator('[data-test="product-sort-container"]')
      .selectOption('lohi');
  }

  async productPrices(): Promise<number[]> {
    const prices = await this.page
      .locator('[data-test="inventory-item-price"]')
      .allTextContents();
    return prices.map((price) => Number(price.replace('$', '')));
  }
}
