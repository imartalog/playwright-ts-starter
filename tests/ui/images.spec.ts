import { test, expect } from '../../src/fixtures/test';
import { users } from '../../src/data/users';

test.describe('Product images', () => {
  const cases = [
    { name: 'standard user', user: users.standard, knownBug: false },
    { name: 'problem user', user: users.problem, knownBug: true },
  ];

  for (const { name, user, knownBug } of cases) {
    test(`each product has its own image (${name})`, async ({ page, loginPage }) => {
      // Known bug: problem_user sees the same image for every product (BUG-101)
      test.fail(knownBug, 'BUG-101: all product images are identical');

      await loginPage.goto();
      await loginPage.login(user);

      const images = page.locator('.inventory_item img');
      const srcs = await images.evaluateAll(imgs => imgs.map(img => img.getAttribute('src')));

      expect(new Set(srcs).size).toBe(srcs.length);
    });
  }
});