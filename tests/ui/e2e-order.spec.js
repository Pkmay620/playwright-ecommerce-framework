const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/LoginPage');
const { ProductsPage } = require('../../pages/ProductsPage');
const { CartPage } = require('../../pages/CartPage');
const testData = require('../../test-data/users.json');

// Generate unique email for every test run
const dynamicEmail = `arjun_${Date.now()}@testmail.com`;
const password = process.env.TEST_USER_PASSWORD;

test.describe('E2E E-Commerce Flow (UI + API Hybrid)', () => {

  // 1. Pre-condition: Create User via API (Fast & Reliable)
  test.beforeAll(async ({ request }) => {
    const createRes = await request.post('/api/createAccount', {
      form: {
        name: testData.userDetails.firstname,
        email: dynamicEmail,
        password: password,
        ...testData.userDetails
      }
    });
    const resJson = await createRes.json();
    expect(resJson.responseCode).toBe(201);
  });

  // 2. Main UI Test using Page Object Model
  test('Login, Search Product, Add to Cart and Verify @e2e', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const productsPage = new ProductsPage(page);
    const cartPage = new CartPage(page);

    // Step A: Login via UI
    await loginPage.gotoLoginPage();
    await loginPage.login(dynamicEmail, password);
    await expect(loginPage.loggedInUserText).toContainText(testData.userDetails.firstname);

    // Step B: Search Product from JSON Data
    await productsPage.gotoProductsPage();
    await productsPage.searchProduct(testData.searchProduct);
    await expect(productsPage.searchedProductsTitle).toBeVisible();

    // Step C: Add to Cart & Verify in Cart Page
    await productsPage.addFirstProductToCart();
    await productsPage.viewCartLink.click();
    await expect(cartPage.cartTableRows).toHaveCount(1);
    await expect(cartPage.cartTableRows.first()).toContainText(testData.searchProduct);
  });

  // 3. Post-condition: Delete Test User via API (Data Cleanup)
  test.afterAll(async ({ request }) => {
    const deleteRes = await request.delete('/api/deleteAccount', {
      form: {
        email: dynamicEmail,
        password: password
      }
    });
    const resJson = await deleteRes.json();
    expect(resJson.responseCode).toBe(200);
  });

});
