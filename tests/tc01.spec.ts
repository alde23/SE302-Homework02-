import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('TC_01', () => {
  test('Verify Basket Persistence on Page Refresh', async ({ page }) => {
    const home = new HomePage(page);
    await home.open();
    await home.addToBasketByProductName('Sherbert Discs');
    await expect.poll(async () => home.nav.basketCount()).toBe(1);
    await page.reload();
    await expect.poll(async () => home.nav.basketCount()).toBe(1);
  });
});

