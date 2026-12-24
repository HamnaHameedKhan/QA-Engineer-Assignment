import { test, expect } from '../fixtures/test';
import data from '../test-data/data.json';
import { env } from '../utils/env';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('TC01 standard user can log in @smoke', async ({ loginPage, inventoryPage, page }) => {
    await loginPage.login(env('STANDARD_USER'), env('PASSWORD'));
    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
  });

  test('TC02 locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login(env('LOCKED_USER'), env('PASSWORD'));
    await expect(loginPage.error).toHaveText(data.errors.lockedOut);
  });

  test('TC03 wrong password is rejected', async ({ loginPage }) => {
    await loginPage.login(env('STANDARD_USER'), 'wrong_password');
    await expect(loginPage.error).toHaveText(data.errors.invalidLogin);
  });

  test('TC04 empty form shows a validation message', async ({ loginPage }) => {
    await loginPage.loginButton.click();
    await expect(loginPage.error).toHaveText(data.errors.usernameRequired);
  });
});
