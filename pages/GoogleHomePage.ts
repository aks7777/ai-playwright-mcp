import { Page, Locator, expect } from '@playwright/test';

export class GoogleHomePage {
  readonly page: Page;
  readonly searchBox: Locator;
  readonly acceptButton: Locator;

  constructor(page: Page) {
    this.page = page;
    this.searchBox = page.getByRole('combobox', { name: /search/i });
    this.acceptButton = page.locator('button', { hasText: /accept|agree|consent/i });
  }

  async goto() {
    await this.page.goto('https://www.google.com');
  }

  async acceptCookiesIfVisible() {
    if (await this.acceptButton.isVisible().catch(() => false)) {
      await this.acceptButton.click();
    }
  }

  async search(keyword: string) {
    await this.searchBox.fill(keyword);
    await this.searchBox.press('Enter');
  }

  async expectResultsContain(text: string) {
    const results = this.page.locator(`text=${text}`);
    await expect(results.first()).toBeVisible();
  }
}
