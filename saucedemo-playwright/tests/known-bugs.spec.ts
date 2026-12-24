import { test, expect } from '../fixtures/test';
import data from '../test-data/data.json';
import { env } from '../utils/env';

// These tests assert the correct behaviour. They FAIL for problem_user because the site is defective.
test.describe('Known defects (problem_user)', { tag: '@bug' }, () => {
  test.beforeEach(async ({ loginPage, page }) => {
    await loginPage.goto();
    await loginPage.login(env('PROBLEM_USER'), env('PASSWORD'));
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('TC09 products can be sorted by name, Z to A', async ({ inventoryPage }) => {
    await expect(inventoryPage.names.first()).toBeVisible();
    const expected = (await inventoryPage.names.allTextContents()).sort().reverse();

    await inventoryPage.sortBy('za');

    await expect(inventoryPage.names, 'BUG-01: sorting does not reorder products').toHaveText(expected);
  });

  test('TC10 last name can be entered at checkout', async ({ inventoryPage, cartPage, checkoutPage }) => {
    await inventoryPage.openCart();
    await cartPage.checkout();

    await checkoutPage.fillCustomer(data.customer);

    await expect(checkoutPage.lastName, 'BUG-02: Last Name field does not keep input').toHaveValue(
      data.customer.lastName,
    );
  });
});
