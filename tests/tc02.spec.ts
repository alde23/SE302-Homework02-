import { test, expect } from '@playwright/test';
import { SweetsPage } from '../pages/SweetsPage';

test.describe('TC_02', () => {
  test('Validate Boundary Limits for Product Quantity', async ({ page }) => {
    const sweets = new SweetsPage(page);
    await sweets.open();

    const before = await sweets.nav.basketCount();

    const hasQty = await sweets.tryFillQuantityInCard('Bon Bons', '-5');
    await sweets.addProduct('Bon Bons');

    const after = await sweets.nav.basketCount();

    if (hasQty) {
      await expect(after).toBe(before);
    } else {
      await expect(after).toBeGreaterThanOrEqual(before);
    }
    await expect(after).toBeGreaterThanOrEqual(0);
  });
});
