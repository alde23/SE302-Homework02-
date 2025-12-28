import { Page } from '@playwright/test';
import { NavBar } from './NavBar';

export class AboutPage {
  readonly page: Page;
  readonly nav: NavBar;

  constructor(page: Page) {
    this.page = page;
    this.nav = new NavBar(page);
  }

  async open() {
    await this.page.goto('/about');
  }
}
