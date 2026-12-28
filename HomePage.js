const { expect } = require('@playwright/test');

class HomePage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.searchInput = page.locator('#q, input[placeholder*="Search in Daraz"]').first();
    this.searchButton = page.locator('.search-box__button--1oH7, button:has-text("SEARCH")').first();
  }

  async navigate() {
    await this.page.goto('/', { waitUntil: 'domcontentloaded' });
    await this.page.waitForLoadState('networkidle').catch(() => {});
  }

  async verifyHomePageLoaded() {
    await expect(this.page).toHaveURL(/daraz\.pk/i);
    await expect(this.searchInput).toBeVisible();
  }

  async searchProduct(keyword) {
    await this.searchInput.click();
    await this.searchInput.fill(keyword);
    await this.searchInput.press('Enter');
    await this.page.waitForLoadState('domcontentloaded');
  }
}

module.exports = { HomePage };
