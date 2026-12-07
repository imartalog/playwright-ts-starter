import { test, expect } from '../../src/fixtures/test';
import { products, customer } from '../../src/data/products';

test.describe('Checkout', () => {
  test('complete purchase end to end @smoke', async ({ loggedIn, cartPage, checkoutPage }) => {
    const items = [products.backpack, products.boltTShirt];

    for (const item of items) await loggedIn.addToCart(item.name);
    await loggedIn.openCart();

    await cartPage.expectLoaded();
    await cartPage.expectItems(items.map((i) => i.name));
    await cartPage.checkout();

    await checkoutPage.fillInformation(customer);

    // Price validation: subtotal = sum of item prices, total = subtotal + tax
    const { subtotal, tax, total } = await checkoutPage.getTotals();
    const expectedSubtotal = items.reduce((sum, i) => sum + i.price, 0);
    expect(subtotal).toBeCloseTo(expectedSubtotal, 2);
    expect(total).toBeCloseTo(subtotal + tax, 2);

    await checkoutPage.finish();
    await checkoutPage.expectOrderComplete();
    await checkoutPage.expectCartCount(0);
  });

  test('postal code is required', async ({ loggedIn, cartPage, checkoutPage }) => {
    await loggedIn.addToCart(products.onesie.name);
    await loggedIn.openCart();
    await cartPage.checkout();

    await checkoutPage.fillInformation({ ...customer, postalCode: '' });
    await expect(checkoutPage.error).toContainText('Postal Code is required');
  });
});
