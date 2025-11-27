import { test, expect } from '@playwright/test';

test('should navigate to the dashboard page', async ({ page }) => {
  // Start from the index page (the baseURL is set in the playwright.config.ts)
  await page.goto('/');
  // The page should contain an h1 with "Projets"
  await expect(page.locator('h1')).toContainText('Projets');
});
