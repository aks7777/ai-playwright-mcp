import { test, expect } from '@playwright/test';
import { AmazonHomePage, AmazonSearchResultsPage, AmazonProductPage } from '../../pages/AmazonPageObjects';

test('Amazon.in search for oven and add first result to cart (POM)', async ({ page, context }) => {
  const home = new AmazonHomePage(page);
  await home.goto();
  await home.acceptCookiesIfPresent();
  await home.searchFor('oven');

  const results = new AmazonSearchResultsPage(page);
  // Click first result and handle possible new tab
  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    results.clickFirstResult()
  ]).catch(() => [page]);
  const productPage = newPage || page;
  const product = new AmazonProductPage(productPage);
  await product.addToCart();
  const cartCount = await product.getCartCount();
  expect(cartCount).toBeGreaterThan(0);
});
