import { test, expect } from '@playwright/test';
import { SweetsPage } from '../pages/SweetsPage';

test.describe('TC_08', () => {
  test('Verify Product Image Loading', async ({ page }) => {
    const sweets = new SweetsPage(page);
    await sweets.open();

    const count = await sweets.images.count();
    await expect(count).toBeGreaterThan(0);

    for (let i = 0; i < count; i++) {
      const img = sweets.images.nth(i);
      await expect(img).toBeVisible();
      await expect(img).toHaveJSProperty('complete', true);
    }
  });
});
