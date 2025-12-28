import { test, expect } from '@playwright/test';
import { SweetsPage } from '../pages/SweetsPage';
import { BasketPage } from '../pages/BasketPage';

test.describe('TC_04', () => {
  test('Verify Subtotal Calculation for Multiple Items', async ({ page }) => {
    const sweets = new SweetsPage(page);
    const basket = new BasketPage(page);

    await sweets.open();
    await sweets.addProduct('Sherbert Discs');
    await sweets.addProduct('Chocolate Cups');

    await basket.open();
    await expect(page.getByText(/£1\.95/)).toBeVisible();
  });
});
