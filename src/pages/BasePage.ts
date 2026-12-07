import { Page, Locator, expect } from '@playwright/test';

/** Shared helpers every page object inherits. */
export abstract class BasePage {
  readonly page: Page;
  readonly title: Locator;
  readonly cartLink: Locator;
  readonly cartBadge: Locator;
  readonly menuButton: Locator;   // NEW
  readonly logoutLink: Locator;   // NEW

  constructor(page: Page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.cartLink = page.getByTestId('shopping-cart-link');
    this.cartBadge = page.getByTestId('shopping-cart-badge');
    this.menuButton = page.getByRole('button', { name: 'Open Menu' });   // NEW
    this.logoutLink = page.getByTestId('logout-sidebar-link');           // NEW
  }

  async expectTitle(text: string) {
    await expect(this.title).toHaveText(text);
  }

  async expectCartCount(count: number) {
    if (count === 0) {
      await expect(this.cartBadge).toBeHidden();
    } else {
      await expect(this.cartBadge).toHaveText(String(count));
    }
  }

  async openCart() {
    await this.cartLink.click();
  }

  // NEW: opens the ☰ menu and clicks Logout
  async logout() {
    await this.menuButton.click();
    await this.logoutLink.click();
  }

  /** Turns "Sauce Labs Backpack" into the "sauce-labs-backpack" id Sauce Demo uses. */
  protected slug(productName: string) {
    return productName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '');
  }
}