exports.LoginPage=
class LoginPage {
  constructor(page) {
    this.page = page;
    // Locators
    this.signupLoginLink = page.getByRole('link', { name: 'Signup / Login' });
    this.loginEmailInput = page.locator('form').filter({ hasText: 'Login' }).getByPlaceholder('Email Address');
    this.loginPasswordInput = page.getByPlaceholder('Password');
    this.loginButton = page.getByRole('button', { name: 'Login' });
    this.loggedInUserText = page.locator('a', { hasText: 'Logged in as' });
    this.logoutLink = page.getByRole('link', { name: 'Logout' });
  }

  async gotoLoginPage() {
    await this.page.goto('/login');
  }

  async login(email, password) {
    await this.loginEmailInput.fill(email);
    await this.loginPasswordInput.fill(password);
    await this.loginButton.click();
  }
}


