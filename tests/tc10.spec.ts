import { test, expect } from '@playwright/test';
import { SweetsPage } from '../pages/SweetsPage';
import { BasketPage } from '../pages/BasketPage';

test.describe('TC_10', () => {
  test('Verify Removal of Items from Basket', async ({ page }) => {
    const sweets = new SweetsPage(page);
    const basket = new BasketPage(page);

    await sweets.open();
    await sweets.addProduct('Bon Bons');

    await expect.poll(async () => sweets.nav.basketCount()).toBeGreaterThan(0);

    await basket.open();

    const removed = await basket.clickRemoveOrDeleteIfExists();
    if (!removed) {
      page.once('dialog', d => d.accept());
      await basket.emptyBasketButton.click();
    }

    await expect.poll(async () => basket.nav.basketCount()).toBe(0);
  });
});
