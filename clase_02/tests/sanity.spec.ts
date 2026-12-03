import { test, expect } from '@playwright/test';

test('sanity: la página de Playwright carga', async ({ page }) => {
  await page.goto('https://playwright.dev/');
  await expect(page).toHaveTitle(/Playwright/);
});
