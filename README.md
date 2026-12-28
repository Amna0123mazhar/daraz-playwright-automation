# Playwright Automation Project – Daraz.pk

## Intern & Program Details
- **Name:** Amna Mazhar
- **Program:** 10Pearls Shine Internship — SQA (Manual + Automation)
- **Target Application:** [Daraz.pk](https://www.daraz.pk/)
- **Framework & Pattern:** Playwright + JavaScript + Page Object Model (POM)

---

## Project Overview
This repository contains an end-to-end UI automation suite for **Daraz.pk** built using **Playwright** and the **Page Object Model (POM)** design pattern. The automated test validates the complete user journey: homepage navigation, product search, brand filtering, price range filtering (`500–5000 PKR`), product count validation, opening product details, and checking Free Shipping availability.

---

## Project Structure
```text
daraz-playwright-automation/
├── pages/
│   ├── HomePage.js              # Homepage navigation and search actions
│   ├── SearchResultsPage.js     # Brand/price filters, product count, open product
│   └── ProductDetailsPage.js    # Product details & Free Shipping verification
├── tests/
│   └── daraz.spec.js            # End-to-end automated test suite
├── playwright.config.js         # Playwright test runner configuration
├── package.json                 # Project dependencies and npm scripts
└── README.md                    # Setup and execution documentation
