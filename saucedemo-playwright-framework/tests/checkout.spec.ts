import { test } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';
import { InventoryPage } from '../src/pages/inventory.page';
import { CartPage } from '../src/pages/cart.page';
import { CheckoutPage } from '../src/pages/checkout.page';
import { SAUCE_USERS } from '../src/test-data/users';
import { ORDER } from '../src/test-data/order';

test.describe('SauceDemo end-to-end product order', () => {
  test('adds one product to cart, checks out and finishes the order', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);
    const cart = new CartPage(page);
    const checkout = new CheckoutPage(page);

    await login.goto();
    await login.login(SAUCE_USERS.standard.username, SAUCE_USERS.standard.password);
    await inventory.expectLoaded();

    await inventory.addProductToCart(ORDER.productName);
    await inventory.openCart();
    await cart.expectProduct(ORDER.productName);
    await cart.proceedToCheckout();

    await checkout.enterInformation(ORDER.firstName, ORDER.lastName, ORDER.postalCode);
    await checkout.expectOverview(ORDER.productName);
    await checkout.finishOrder();
    await checkout.expectOrderComplete();
  });
});