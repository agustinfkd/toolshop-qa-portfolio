import { test, expect } from '@playwright/test';

test('catalog loads with visible product cards', async ({ page }) => {
await page.goto('/');
await expect(page.getByRole('heading', { name: /search/i })).toBeVisible();

const productCards = page.locator('a[href*="#/product/"], a[href*="/product/"], .card');
await expect(productCards.first()).toBeVisible({ timeout: 15000 });
expect(await productCards.count()).toBeGreaterThan(0);
});
