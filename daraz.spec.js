// @ts-check
const { test, expect } = require('@playwright/test');
const { HomePage } = require('../pages/HomePage');
const { SearchResultsPage } = require('../pages/SearchResultsPage');
const { ProductDetailsPage } = require('../pages/ProductDetailsPage');

test.describe('Daraz.pk E-Commerce UI Automation (POM)', () => {
  test('End-to-End: Search Electronics, Apply Brand & Price Filters, Open Product, Check Free Shipping', async ({ page }) => {
    const homePage = new HomePage(page);
    const searchResultsPage = new SearchResultsPage(page);

    // 1. Navigate to Daraz.pk homepage
    await homePage.navigate();
    await homePage.verifyHomePageLoaded();

    // 2. Search for "electronics"
    await homePage.searchProduct('electronics');
    await searchResultsPage.verifyResultsPageDisplayed('electronics');

    // 3. Apply a Brand filter
    const selectedBrand = await searchResultsPage.applyFirstAvailableBrandFilter();
    if (selectedBrand) {
      console.log(`Applied brand filter: ${selectedBrand}`);
    }

    // 4. Apply Price filter (500 - 5000 PKR)
    await searchResultsPage.applyPriceFilter(500, 5000);

    // 5. Validate product count > 0
    const productCount = await searchResultsPage.getProductCount();
    console.log(`Displayed product count after filters: ${productCount}`);
    expect(productCount).toBeGreaterThan(0);

    // 6. Open first Product Details Page
    const productPage = await searchResultsPage.openFirstProduct();
    const productDetailsPage = new ProductDetailsPage(productPage);
    await productDetailsPage.verifyProductDetailsLoaded();

    // 7. Verify Free Shipping availability
    const hasFreeShipping = await productDetailsPage.checkFreeShippingAvailability();
    expect(typeof hasFreeShipping).toBe('boolean');
  });
});
