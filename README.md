# Playwright Automation Project – Daraz.pk

## Intern & Program Details
- **Name:** Amna Mazhar
- **Program:** 10Pearls Shine Internship — SQA (Manual + Automation)
- **Target Application:** [Daraz.pk](https://www.daraz.pk/)
- **Framework & Pattern:** Playwright + JavaScript + Page Object Model (POM)

## Project Structure
- `pages/HomePage.js` — Homepage navigation and search actions
- `pages/SearchResultsPage.js` — Brand/price filters, product count, open product
- `pages/ProductDetailsPage.js` — Product details & Free Shipping verification
- `tests/daraz.spec.js` — End-to-end automated test suite
- `playwright.config.js` — Playwright test runner configuration
- `package.json` — Project dependencies and npm scripts

## How to Run the Tests
1. Install dependencies: `npm install`
2. Install browser: `npx playwright install chromium`
3. Run tests: `npm test`
4. View HTML report: `npm run report`
