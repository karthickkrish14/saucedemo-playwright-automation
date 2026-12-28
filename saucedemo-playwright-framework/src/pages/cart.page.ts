import { expect, type Page } from '@playwright/test';

export class CartPage {
  constructor(private readonly page: Page) {}

  async expectProduct(productName: string): Promise<void> {
    await expect(this.page).toHaveURL(/cart\.html/);
    await expect(this.page.getByTestId('inventory-item-name')).toHaveText(productName);
    await expect(this.page.getByTestId('cart-quantity')).toHaveText('1');
  }

  async proceedToCheckout(): Promise<void> {
    await this.page.getByTestId('checkout').click();
  }
}