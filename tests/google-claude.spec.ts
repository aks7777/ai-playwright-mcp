import { test, expect } from '@playwright/test';

// Happy path test: Open Google, search for "Claude", and verify results

test('Google search for Claude shows results', async ({ page }) => {
  // Go to Google
  await page.goto('https://www.google.com');

  // Accept cookies if the dialog appears (optional, depends on region)
  const acceptButton = page.locator('button', { hasText: /accept|agree|consent/i });
  if (await acceptButton.isVisible().catch(() => false)) {
    await acceptButton.click();
  }

  // Type "Claude" in the search box and press Enter
  await page.getByRole('combobox', { name: /search/i }).fill('Claude');
  await page.getByRole('combobox', { name: /search/i }).press('Enter');

  // Wait for results to load
  await expect(page).toHaveURL(/search\?.*Claude/);

  // Assert that at least one result contains "Claude"
  const results = page.locator('text=Claude');
  await expect(results.first()).toBeVisible();
});
