
const { test, expect } = require('@playwright/test');

test('SauceDemo - Login and Add to Cart Test', async ({ page }) => {

    // 1. Open SauceDemo website
    await page.goto('https://www.saucedemo.com/');

    // 2. Enter username
    await page.locator('[data-test="username"]').fill('standard_user');

    // 3. Enter password
    await page.locator('[data-test="password"]').fill('secret_sauce');

    // 4. Click login button
    await page.locator('[data-test="login-button"]').click();

    // 5. Verify successful login
    await expect(page).toHaveURL(/inventory.html/);
    await expect(page.locator('.title')).toHaveText('Products');

    // 6. Add Sauce Labs Backpack to cart
    await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();

    // 7. Verify product is added to cart
    await expect(page.locator('.shopping_cart_badge')).toHaveText('1');

    // 8. Open shopping cart
    await page.locator('.shopping_cart_link').click();

    // 9. Verify cart page
    await expect(page).toHaveURL(/cart.html/);
    await expect(page.locator('.title')).toHaveText('Your Cart');

});
