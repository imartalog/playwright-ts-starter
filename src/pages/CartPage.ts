import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

export class CartPage extends BasePage {
  readonly cartItems: Locator;
  readonly checkoutButton: Locator;
  readonly continueShoppingButton: Locator;

  constructor(page: Page) {
    super(page);
    this.cartItems = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
    this.continueShoppingButton = page.getByTestId('continue-shopping');
  }

  async expectLoaded() {
    await expect(this.page).toHaveURL(/cart\.html/);
    await this.expectTitle('Your Cart');
  }

  async expectItems(productNames: string[]) {
    await expect(this.cartItems.getByTestId('inventory-item-name')).toHaveText(productNames);
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}
