import { test, expect } from '../fixtures/test';

test.describe('Inventory', () => {
  test('shows six products after login', async ({ loggedInInventoryPage }) => {
    await loggedInInventoryPage.expectProductCount(6);
  });

  test('adds a product to the cart', async ({ loggedInInventoryPage }) => {
    await loggedInInventoryPage.addFirstProductToCart();
  });

  test('sorts products by price from low to high', async ({
    loggedInInventoryPage,
  }) => {
    await loggedInInventoryPage.sortByPriceLowToHigh();
    const prices = await loggedInInventoryPage.productPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });
});
