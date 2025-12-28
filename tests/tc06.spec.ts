import { test, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';

test.describe('TC_06', () => {
  test('Verify "Most Popular" Item Links', async ({ page }) => {
    const home = new HomePage(page);

    await home.open();
    await home.clickMostPopularItem('Sherbert Straws');

    await expect(page).not.toHaveURL(/404/);
    await expect(page.getByText(/sherbert straws/i)).toBeVisible();
  });
});
