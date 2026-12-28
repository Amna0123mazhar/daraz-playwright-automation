const { expect } = require('@playwright/test');

class SearchResultsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productCards = page.locator('[data-qa-locator="product-item"], .Bm3ON');
    this.minPriceInput = page.locator('input[placeholder="Min"], input[placeholder*="Min"]').first();
    this.maxPriceInput = page.locator('input[placeholder="Max"], input[placeholder*="Max"]').first();
  }

  async verifyResultsPageDisplayed(keyword) {
    await expect(this.page).toHaveURL(new RegExp(keyword, 'i'));
    await this.productCards.first().waitFor({ state: 'visible', timeout: 25000 });
  }

  async applyFirstAvailableBrandFilter() {
    const brandCheckbox = this.page.locator('label.ant-checkbox-wrapper').first();

    if (await brandCheckbox.isVisible().catch(() => false)) {
      const brandText = (await brandCheckbox.innerText()).trim();
      await brandCheckbox.click();
      await this.page.waitForLoadState('domcontentloaded');
      await this.page.waitForTimeout(2000);
      return brandText;
    }
    return null;
  }

  async applyPriceFilter(minPrice, maxPrice) {
    await this.minPriceInput.scrollIntoViewIfNeeded();
    await this.minPriceInput.fill(String(minPrice));
    await this.maxPriceInput.fill(String(maxPrice));

    const priceApplyBtn = this.maxPriceInput.locator('xpath=following::button[1]');
    if (await priceApplyBtn.isVisible().catch(() => false)) {
      await priceApplyBtn.click();
    } else {
      await this.maxPriceInput.press('Enter');
    }

    await this.page.waitForLoadState('domcontentloaded');
    await this.page.waitForTimeout(2500);
  }

  async getProductCount() {
    await this.productCards.first().waitFor({ state: 'visible', timeout: 20000 }).catch(() => {});
    return await this.productCards.count();
  }

  async openFirstProduct() {
    const firstProductLink = this.productCards.first().locator('a').first();
    await firstProductLink.scrollIntoViewIfNeeded();

    const [newPage] = await Promise.all([
      this.page.context().waitForEvent('page', { timeout: 5000 }).catch(() => null),
      firstProductLink.click(),
    ]);

    const targetPage = newPage || this.page;
    await targetPage.waitForLoadState('domcontentloaded');
    return targetPage;
  }
}

module.exports = { SearchResultsPage };
