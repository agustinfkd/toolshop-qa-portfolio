import { test, expect } from '@playwright/test';

test('login page renders form controls and validates empty submit', async ({ page }) => {
await page.goto('/');
await page.getByRole('link', { name: /sign in/i }).click();

await expect(page.getByRole('heading', { name: /login/i })).toBeVisible();
await expect(page.getByRole('textbox', { name: /e-mail/i })).toBeVisible();
await expect(page.getByRole('textbox', { name: /password/i })).toBeVisible();

await page.getByRole('button', { name: /^login$/i }).click();

await expect(
page.locator('[data-test="email-error"], .alert, .help-block, .invalid-feedback, [role="alert"]').first()
).toBeVisible();
});
