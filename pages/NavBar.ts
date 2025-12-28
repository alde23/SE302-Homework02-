import { Page, Locator } from '@playwright/test';

export class NavBar {
  readonly page: Page;
  readonly basketLink: Locator;
  readonly aboutLink: Locator;
  readonly sweetsLink: Locator;
  readonly loginLink: Locator;
  readonly brandLink: Locator;
  readonly toggler: Locator;

  constructor(page: Page) {
    this.page = page;
    const nav = page.locator('nav');
    this.basketLink = nav.getByRole('link', { name: /basket/i });
    this.aboutLink = nav.getByRole('link', { name: /about/i });
    this.sweetsLink = nav.getByRole('link', { name: /sweets/i });
    this.loginLink = nav.getByRole('link', { name: /login/i });
    this.brandLink = nav.locator('a.navbar-brand');
    this.toggler = page.locator('button.navbar-toggler');
  }

  async ensureExpanded() {
    if (await this.toggler.isVisible()) {
      await this.toggler.click();
    }
  }

  async openBasket() {
    await this.ensureExpanded();
    await this.basketLink.click();
  }

  async openAbout() {
    await this.ensureExpanded();
    await this.aboutLink.click();
  }

  async openSweets() {
    await this.ensureExpanded();
    await this.sweetsLink.click();
  }

  async basketCount(): Promise<number> {
    const t = (await this.basketLink.textContent())?.trim() ?? '';
    const m = t.match(/(\d+)/);
    return m ? parseInt(m[1], 10) : 0;
  }
}
