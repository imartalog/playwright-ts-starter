import { test, expect } from '../../src/fixtures/test';
import { users } from '../../src/data/users';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.goto();
  });

  test('standard user can log in @smoke', async ({ loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);
    await inventoryPage.expectLoaded();
    await expect(inventoryPage.items).toHaveCount(6);
  });

  test('locked out user sees an error', async ({ loginPage }) => {
    await loginPage.login(users.lockedOut);
    await loginPage.expectError('Sorry, this user has been locked out.');
  });

  test('invalid credentials show an error', async ({ loginPage }) => {
    await loginPage.login(users.invalid);
    await loginPage.expectError('Username and password do not match');
  });

  // Data-driven: one test per row
  const requiredFields = [
    { case: 'empty username', user: { username: '', password: 'secret_sauce' }, error: 'Username is required' },
    { case: 'empty password', user: { username: 'standard_user', password: '' }, error: 'Password is required' },
  ];
  for (const { case: name, user, error } of requiredFields) {
    test(`validation: ${name}`, async ({ loginPage }) => {
      await loginPage.login(user);
      await loginPage.expectError(error);
    });
  }

  test('cannot open inventory without logging in', async ({ page, loginPage }) => {
    await page.goto('/inventory.html');
    await loginPage.expectError("You can only access '/inventory.html' when you are logged in.");
  });
  
  test('user can log out', async ({ loggedIn, loginPage }) => {
    await loggedIn.logout();
    await expect(loginPage.loginButton).toBeVisible();
  });

});
