const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../pages/LoginPage');
const rawUsers = require('../test-data/users.json');

// Resolve ${SAUCE_PASSWORD} placeholder from environment variable
const SAUCE_PASSWORD = process.env.SAUCE_PASSWORD || 'secret_sauce';
const users = JSON.parse(
  JSON.stringify(rawUsers).replace(/\$\{SAUCE_PASSWORD\}/g, SAUCE_PASSWORD)
);

test.describe('Login', () => {
  let loginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
    await loginPage.navigate();
  });

  test('should login successfully with valid credentials', async () => {
    await loginPage.login(users.validUser.username, users.validUser.password);
    await expect(loginPage.page).toHaveURL(/inventory/);
  });

  test('should show error for locked out user', async () => {
    await loginPage.login(users.lockedUser.username, users.lockedUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('locked out');
  });

  test('should show error for invalid credentials', async () => {
    await loginPage.login(users.invalidUser.username, users.invalidUser.password);
    const error = await loginPage.getErrorMessage();
    expect(error).toContain('Username and password do not match');
  });
});
