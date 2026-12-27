# SauceDemo - Playwright Automation Testing

## Overview
This project contains an end-to-end automation test using Playwright for the SauceDemo website.

Website: https://www.saucedemo.com/

## Test Scenario
The automation covers the following scenarios:

1. Login using valid credentials.
2. Add Sauce Labs Backpack to the shopping cart.
3. Open the shopping cart and verify the page.
4. Verify product name, quantity, and price.
5. Proceed to Checkout and verify the checkout page.

## Tools & Technologies
- Node.js
- Playwright Test
- JavaScript
- Chromium

## Test Credentials
- Username: standard_user
- Password: secret_sauce

## How to Run

Install dependencies:

```bash
npm install
```

Install Chromium:

```bash
npx playwright install chromium
```

Run the test:

```bash
npx playwright test
```

Run the test with browser visible:

```bash
npx playwright test --headed
```

## Test Result
The end-to-end automation test passed successfully.

- Test cases: 1
- Passed: 1
- Failed: 0