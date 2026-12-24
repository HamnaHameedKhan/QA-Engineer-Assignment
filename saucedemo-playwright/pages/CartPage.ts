import type { Locator, Page } from '@playwright/test';

export class CartPage {
  readonly itemNames: Locator;

  constructor(private readonly page: Page) {
    this.itemNames = page.getByTestId('inventory-item-name');
  }

  async remove(productName: string) {
    await this.page
      .getByTestId('inventory-item')
      .filter({ hasText: productName })
      .getByRole('button', { name: 'Remove' })
      .click();
  }

  async checkout() {
    await this.page.getByTestId('checkout').click();
  }
}
