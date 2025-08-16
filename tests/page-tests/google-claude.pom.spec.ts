import { test } from '@playwright/test';
import { GoogleHomePage } from '../../pages/GoogleHomePage';

test('Google search for Claude shows results (POM)', async ({ page }) => {
  const google = new GoogleHomePage(page);
  await google.goto();
  await google.acceptCookiesIfVisible();
  await google.search('Claude');
  await google.expectResultsContain('Claude');
});
