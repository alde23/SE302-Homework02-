import { Page, Locator } from '@playwright/test';
import { NavBar } from './NavBar';

export class BasketPage {
  readonly page: Page;
  readonly nav: NavBar;
  readonly heading: Locator;
  readonly total: Locator;
  readonly redeemButton: Locator;
  readonly promoMessage: Locator;
  readonly emptyBasketButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = new NavBar(page);
    // Two headings contain "Your Basket"; use the main page title
    this.heading = page.getByRole('heading', { name: /your basket/i }).first();
    this.total = page.locator('text=Total (GBP)').locator('..');
    this.redeemButton = page.getByRole('button', { name: /redeem/i });
    this.promoMessage = page.getByText(/valid promo code/i);
    // "Empty Basket" is rendered as a link with text, not a button
    this.emptyBasketButton = page.getByRole('link', { name: /empty basket/i });
  }

  async open() {
    await this.page.goto('/basket');
  }

  async clickRemoveOrDeleteIfExists() {
    const link = this.page.getByRole('link', { name: /delete item/i });
    if (await link.count()) {
      this.page.once('dialog', d => d.accept());
      await link.first().click();
      return true;
    }
    return false;
  }
}
