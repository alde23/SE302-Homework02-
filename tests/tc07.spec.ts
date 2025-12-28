import { test, expect } from '@playwright/test';
import { AboutPage } from '../pages/AboutPage';

test.describe('TC_07', () => {
  test('Verify Brand Logo Redirection', async ({ page }) => {
    const about = new AboutPage(page);

    await about.open();
    await expect(page).toHaveURL(/\/about/);

    await about.nav.brandLink.click();
    await expect(page).toHaveURL(/\/$/);
  });
});
