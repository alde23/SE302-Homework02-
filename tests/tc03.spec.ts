import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('TC_03', () => {
  test('Verify "Sale now on" Banner Responsiveness', async ({ page }) => {
    const home = new HomePage(page);
    await page.setViewportSize({ width: 375, height: 667 });
    await home.open();

    await home.nav.ensureExpanded();
    await expect(home.saleBanner).toBeVisible();
    await expect(home.nav.basketLink).toBeVisible();

    await home.nav.openBasket();
    await expect(page).toHaveURL(/\/basket/);
  });
});
