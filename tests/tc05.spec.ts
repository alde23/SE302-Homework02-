import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { BasketPage } from '../pages/BasketPage';

test.describe('TC_05', () => {
  test('Verify Checkout Behavior with Empty Basket', async ({ page }) => {
    const home = new HomePage(page);
    const basket = new BasketPage(page);

    await home.open();
    await expect.poll(async () => home.nav.basketCount()).toBe(0);

    await basket.open();
    await expect(basket.heading).toBeVisible();
    await expect(page.getByText(/£0\.00/)).toBeVisible();

    await expect(page.getByRole('button', { name: /checkout/i })).toBeVisible();
  });
});
