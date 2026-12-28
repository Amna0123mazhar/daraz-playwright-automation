const { expect } = require('@playwright/test');

class ProductDetailsPage {
  /**
   * @param {import('@playwright/test').Page} page
   */
  constructor(page) {
    this.page = page;
    this.productTitle = page.locator('h1.pdp-mod-product-badge-title, h1').first();
    this.productPrice = page.locator('.pdp-price_type_normal, .pdp-product-price').first();
    this.freeShippingLabel = page.locator(':text-matches("Free Shipping|Free Delivery", "i")').first();
  }

  async verifyProductDetailsLoaded() {
    await expect(this.page).toHaveURL(/daraz\.pk\/products\//i);
    await expect(this.productTitle).toBeVisible({ timeout: 20000 });
    await expect(this.productPrice).toBeVisible({ timeout: 20000 });
  }

  async checkFreeShippingAvailability() {
    const isFreeShippingVisible = await this.freeShippingLabel.isVisible().catch(() => false);
    if (isFreeShippingVisible) {
      await expect(this.freeShippingLabel).toBeVisible();
      const labelText = (await this.freeShippingLabel.innerText()).trim();
      console.log(`Free Shipping indicator found: "${labelText}"`);
      return true;
    } else {
      console.log('Free Shipping label is not available for this specific product.');
      return false;
    }
  }
}

module.exports = { ProductDetailsPage };
