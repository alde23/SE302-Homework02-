import { Page, Locator } from '@playwright/test';
import { NavBar } from './NavBar';

export class HomePage {
  readonly page: Page;
  readonly nav: NavBar;
  readonly saleBanner: Locator;
  readonly mostPopularSection: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = new NavBar(page);
    this.saleBanner = page.getByRole('img', { name: /sale now on/i });
    this.mostPopularSection = page.getByRole('heading', { name: /most popular/i });
  }

  async open() {
    await this.page.goto('/');
  }

  async addToBasketByProductName(name: string) {
    // Limit to a single product card to avoid strict mode violations
    const card = this.page.locator('.card').filter({ hasText: name }).first();
    await card.locator('a.addItem').first().click();
  }

  async clickMostPopularItem(name: string) {
    const region = this.page.locator('section, main, div').filter({ has: this.mostPopularSection }).first();
    const target = region.getByText(name, { exact: false }).first();
    await target.click();
  }
}
