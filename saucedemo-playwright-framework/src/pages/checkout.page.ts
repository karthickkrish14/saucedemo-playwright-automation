import { expect, type Page } from '@playwright/test';

export class CheckoutPage {
  constructor(private readonly page: Page) {}

  async enterInformation(firstName: string, lastName: string, postalCode: string): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-one\.html/);
    await this.page.getByTestId('firstName').fill(firstName);
    await this.page.getByTestId('lastName').fill(lastName);
    await this.page.getByTestId('postalCode').fill(postalCode);
    await this.page.getByTestId('continue').click();
  }

  async expectOverview(productName: string): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-step-two\.html/);
    await expect(this.page.getByTestId('inventory-item-name')).toHaveText(productName);
    await expect(this.page.getByTestId('cart-quantity')).toHaveText('1');
    await expect(this.page.getByTestId('finish')).toBeVisible();
  }

  async finishOrder(): Promise<void> {
    await this.page.getByTestId('finish').click();
  }

  async expectOrderComplete(): Promise<void> {
    await expect(this.page).toHaveURL(/checkout-complete\.html/);
    await expect(this.page.getByTestId('complete-header')).toHaveText('Thank you for your order!');
    await expect(this.page.getByTestId('complete-text')).toContainText('Your order has been dispatched');
  }
}