import { test, expect } from '../fixtures/test';
import data from '../test-data/data.json';
import { toAmount } from '../utils/price';

test.describe('Checkout', () => {
  test.beforeEach(async ({ loggedIn, inventoryPage, cartPage }) => {
    for (const product of data.products) await inventoryPage.addToCart(product);
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('TC07 order can be completed with correct totals @smoke', async ({ checkoutPage }) => {
    await checkoutPage.fillCustomer(data.customer);
    await checkoutPage.continue();

    await expect(checkoutPage.itemPrices).toHaveCount(data.products.length);
    const itemSum = (await checkoutPage.itemPrices.allTextContents())
      .map(toAmount)
      .reduce((sum, price) => sum + price, 0);
    const subtotal = toAmount(await checkoutPage.subtotal.innerText());
    const tax = toAmount(await checkoutPage.tax.innerText());
    const total = toAmount(await checkoutPage.total.innerText());

    expect(subtotal).toBeCloseTo(itemSum, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish();
    await expect(checkoutPage.completeHeader).toHaveText('Thank you for your order!');
  });

  test('TC08 first name is required at checkout', async ({ checkoutPage }) => {
    await checkoutPage.continue();
    await expect(checkoutPage.error).toHaveText(data.errors.firstNameRequired);
  });
});
