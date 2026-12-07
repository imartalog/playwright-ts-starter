import { test, expect } from '../../src/fixtures/test';
import { products } from '../../src/data/products';

test.describe('Inventory & cart', () => {
  test('add and remove items updates the cart badge @smoke', async ({ loggedIn }) => {
    await loggedIn.expectCartCount(0);

    await loggedIn.addToCart(products.backpack.name);
    await loggedIn.addToCart(products.bikeLight.name);
    await loggedIn.expectCartCount(2);

    await loggedIn.removeFromCart(products.backpack.name);
    await loggedIn.expectCartCount(1);
  });

  test('sort by price low to high', async ({ loggedIn }) => {
    await loggedIn.sortBy('lohi');
    const prices = await loggedIn.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
  });

  test('sort by price high to low', async ({ loggedIn }) => {
    await loggedIn.sortBy('hilo');
    const prices = await loggedIn.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
  });

  test('sort by name Z to A', async ({ loggedIn }) => {
    await loggedIn.sortBy('za');
    const names = await loggedIn.getNames();
    expect(names).toEqual([...names].sort().reverse());
  });

  test('sort by name A to Z', async ({ loggedIn }) => {
    await loggedIn.sortBy('az');
    const names = await loggedIn.getNames();
    expect(names).toEqual([...names].sort());
  });

  test('cart keeps items after page reload', async ({ loggedIn, page }) => {
    await loggedIn.addToCart(products.onesie.name);
    await page.reload();
    await loggedIn.expectCartCount(1);
  });
});
