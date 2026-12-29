const { test, expect } = require('@playwright/test');

test.describe('API Testing - Products & Brands', () => {
  
  test('GET All Products List API @api', async ({ request }) => {
    const response = await request.get('/api/productsList');
    
    // 1. Verify HTTP Status is 200
    expect(response.status()).toBe(200);
    
    // 2. Parse JSON response and validate structure
    const responseBody = await response.json();
    expect(responseBody.responseCode).toBe(200);
    expect(responseBody.products.length).toBeGreaterThan(0);
    console.log('Total Products fetched via API:', responseBody.products.length);
  });

});
