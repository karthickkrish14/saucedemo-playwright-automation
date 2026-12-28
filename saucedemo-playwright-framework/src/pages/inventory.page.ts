import { expect, type Locator, type Page } from '@playwright/test';

export class InventoryPage {
  readonly title: Locator;
  readonly cartLink: Locator;

  constructor(private readonly page: Page) {
    this.title = page.getByTestId('title');
    this.cartLink = page.getByTestId('shopping-cart-link');
  }

  async expectLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }

  async addProductToCart(productName: string): Promise<void> {
    const product = this.page.locator('.inventory_item').filter({
      has: this.page.getByText(productName, { exact: true })
    });
    await expect(product).toHaveCount(1);
    await product.getByRole('button', { name: 'Add to cart' }).click();
    await expect(product.getByRole('button', { name: 'Remove' })).toBeVisible();
    await expect(this.page.getByTestId('shopping-cart-badge')).toHaveText('1');
  }

  async openCart(): Promise<void> {
    await this.cartLink.click();
  }
}