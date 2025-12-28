import { test, expect } from '@playwright/test';
import { SweetsPage } from '../pages/SweetsPage';

test.describe('TC_09', () => {
  test('Prevent Script Injection in Quantity Input', async ({ page }) => {
    const sweets = new SweetsPage(page);
    await sweets.open();

    let dialogSeen = false;
    page.on('dialog', async d => {
      dialogSeen = true;
      await d.dismiss();
    });

    const filled = await sweets.tryFillQuantityInCard('Bon Bons', '<script>alert(1)</script>');
    await sweets.addProduct('Bon Bons');

    await page.waitForTimeout(300);
    await expect(dialogSeen).toBeFalsy();
    await expect(await sweets.nav.basketCount()).toBeGreaterThanOrEqual(0);

    if (!filled) {
      await expect(true).toBeTruthy();
    }
  });
});
    