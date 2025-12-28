import { Page, Locator } from '@playwright/test';
import { NavBar } from './NavBar';

export class SweetsPage {
  readonly page: Page;
  readonly nav: NavBar;
  readonly addButtons: Locator;
  readonly images: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nav = new NavBar(page);
    // "Add to Basket" controls are anchor tags, not buttons
    this.addButtons = page.locator('a.addItem');
    this.images = page.locator('.card img');
  }

  async open() {
    await this.page.goto('/sweets');
  }

  productCard(name: string) {
    // Scope to a single product card to avoid matching outer containers
    return this.page.locator('.card').filter({ hasText: name }).first();
  }

  async addProduct(name: string) {
    const card = this.productCard(name);
    await card.locator('a.addItem').first().click();
  }

  async tryFillQuantityInCard(name: string, value: string): Promise<boolean> {
    const card = this.productCard(name);
    const input = card.locator('input[type="number"], input[name*="quantity" i], input[aria-label*="quantity" i]');
    if ((await input.count()) === 0) return false;
    await input.first().fill(value);
    return true;
  }
}
