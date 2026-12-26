import { test, expect } from '@playwright/test';

test('search filters catalog results', async ({ page }) => {
await page.goto('/');
const searchInput = page.locator('[data-test="search-query"], input[type="search"], input[placeholder*="Search" i]').first();
await searchInput.fill('hammer');

const submitBtn = page.locator('[data-test="search-submit"], button[type="submit"]').first();
if (await submitBtn.isVisible()) {
await submitBtn.click();
} else {
await searchInput.press('Enter');
}

await expect(page.locator('body')).toContainText(/hammer/i);
});
