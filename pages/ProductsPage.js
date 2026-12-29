exports.ProductsPage=
class ProductsPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.productsLink = page.getByRole('link', { name: 'Products' });
    this.searchInput = page.locator('#search_product');
    this.searchButton = page.locator('#submit_search');
    this.searchedProductsTitle = page.getByRole('heading', { name: 'Searched Products' });
    this.productCards = page.locator('.productinfo.text-center');
    this.continueShoppingBtn = page.getByRole('button', { name: 'Continue Shopping' });
    this.viewCartLink = page.getByRole('link', { name: 'View Cart' });
  }

  async gotoProductsPage() {
    await this.page.goto('/products');
  }

  async searchProduct(productName) {
    await this.searchInput.fill(productName);
    await this.searchButton.click();
  }

  async addFirstProductToCart() {
    // Hover over first product and click Add to cart
    const firstProduct = this.page.locator('.single-products').first();
    await firstProduct.hover();
    await firstProduct.locator('.product-overlay .add-to-cart').click();
  }
}


