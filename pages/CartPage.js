exports.CartPage=
class CartPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.cartTableRows = page.locator('#cart_info_table tbody tr');
    this.proceedToCheckoutBtn = page.locator('.check_out');
    this.deleteProductBtn = page.locator('.cart_quantity_delete');
    this.emptyCartText = page.locator('#empty_cart');
  }

  async removeProductFromCart() {
    await this.deleteProductBtn.first().click();
  }
}



