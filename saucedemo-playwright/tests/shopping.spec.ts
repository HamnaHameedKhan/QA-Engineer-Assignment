import { test, expect } from '../fixtures/test';
import data from '../test-data/data.json';
import { toAmount } from '../utils/price';

const [first, second] = data.products;

test.describe('Products and cart', () => {
  test.beforeEach(async ({ loggedIn }) => {});

  test('TC05 products can be sorted by price, low to high', async ({ inventoryPage }) => {
    await inventoryPage.sortBy('lohi');
    await expect(async () => {
      const prices = (await inventoryPage.prices.allTextContents()).map(toAmount);
      expect(prices.length).toBeGreaterThan(1);
      expect(prices).toEqual([...prices].sort((a, b) => a - b));
    }).toPass();
  });

  test('TC06 items can be added to and removed from the cart @smoke', async ({ inventoryPage, cartPage }) => {
    await inventoryPage.addToCart(first);
    await inventoryPage.addToCart(second);
    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.itemNames).toHaveText([first, second]);

    await cartPage.remove(first);
    await expect(cartPage.itemNames).toHaveText([second]);
    await expect(inventoryPage.cartBadge).toHaveText('1');
  });
});
