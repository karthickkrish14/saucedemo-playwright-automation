import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/login.page';
import { InventoryPage } from '../src/pages/inventory.page';
import { SAUCE_USERS, INVALID_CREDENTIALS } from '../src/test-data/users';

test.describe('SauceDemo login scenarios', () => {
  test('logs in successfully with standard_user', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.login(SAUCE_USERS.standard.username, SAUCE_USERS.standard.password);
    await inventory.expectLoaded();
  });

  test('shows an error for an unknown username and password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(INVALID_CREDENTIALS.username, INVALID_CREDENTIALS.password);
    await login.expectError('Username and password do not match');
  });

  test('shows an error when username is missing', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.passwordInput.fill(SAUCE_USERS.standard.password);
    await login.submitEmptyCredentials();
    await login.expectError('Username is required');
  });

  test('shows an error when password is missing', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.usernameInput.fill(SAUCE_USERS.standard.username);
    await login.submitEmptyCredentials();
    await login.expectError('Password is required');
  });

  test('shows an error when both fields are empty', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.submitEmptyCredentials();
    await login.expectError('Username is required');
  });

  test('prevents login for locked_out_user', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(SAUCE_USERS.lockedOut.username, SAUCE_USERS.lockedOut.password);
    await login.expectError('Sorry, this user has been locked out');
  });

  for (const [persona, credentials] of Object.entries({
    problem_user: SAUCE_USERS.problem,
    performance_glitch_user: SAUCE_USERS.performanceGlitch,
    error_user: SAUCE_USERS.error,
    visual_user: SAUCE_USERS.visual
  })) {
    test(`allows ${persona} to authenticate`, async ({ page }) => {
      const login = new LoginPage(page);
      const inventory = new InventoryPage(page);
      await login.goto();
      await login.login(credentials.username, credentials.password);
      await inventory.expectLoaded();
    });
  }

  test('shows a clear error for an incorrect password', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.login(SAUCE_USERS.standard.username, 'wrong_password');
    await login.expectError('Username and password do not match');
  });
});