import { Page } from '@playwright/test';

export class AmazonHomePage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://www.amazon.in/');
  }

  async acceptCookiesIfPresent() {
    try {
      await this.page.locator('text=Accept Cookies').click({ timeout: 3000 });
    } catch {}
    try {
      await this.page.locator('text=Dismiss').click({ timeout: 3000 });
    } catch {}
  }

  async searchFor(query: string) {
    await this.page.locator('input[name="field-keywords"]').fill(query);
    await this.page.locator('input#nav-search-submit-button').click();
  }
}

export class AmazonSearchResultsPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async clickFirstResult() {
    await this.page.waitForSelector('div.s-main-slot div[data-component-type="s-search-result"]');
    const firstResult = this.page.locator('div.s-main-slot div[data-component-type="s-search-result"] h2 a').first();
    await firstResult.click();
  }
}

export class AmazonProductPage {
  readonly page: Page;

  constructor(page: Page) {
    this.page = page;
  }

  async addToCart() {
    await this.page.waitForSelector('#add-to-cart-button', { timeout: 10000 });
    await this.page.locator('#add-to-cart-button').click();
  }

  async getCartCount() {
    await this.page.waitForSelector('#nav-cart-count', { timeout: 10000 });
    const cartCount = await this.page.locator('#nav-cart-count').innerText();
    return Number(cartCount);
  }
}
