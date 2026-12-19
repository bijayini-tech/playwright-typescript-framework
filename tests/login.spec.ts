import { test, expect } from '../fixtures/test';
import { users } from '../data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard.username, users.standard.password);
    await inventoryPage.expectLoaded();
  });

  test('locked out user sees a clear error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut.username, users.lockedOut.password);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('invalid password is rejected', async ({ loginPage }) => {
    await loginPage.login(users.invalid.username, users.invalid.password);
    await loginPage.expectError(
      'Username and password do not match any user in this service',
    );
  });

  test('empty username is validated', async ({ loginPage }) => {
    await loginPage.login('', users.standard.password);
    await loginPage.expectError('Username is required');
  });
});

test('login page has the expected title', async ({ page, loginPage }) => {
  await loginPage.goto();
  await expect(page).toHaveTitle(/Swag Labs/);
});
