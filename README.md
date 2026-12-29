# 🛒 E-Commerce End-to-End Test Automation Framework (Playwright + JavaScript)

A scalable, real-time **UI + API Hybrid Test Automation Framework** built with **Playwright** and **JavaScript** following the **Page Object Model (POM)** design pattern. Automated against [AutomationExercise](https://automationexercise.com).

---

## 🚀 Key Framework Features
* **Page Object Model (POM):** Clean separation of locators/page actions (`pages/`) and test assertions (`tests/`).
* **UI + API Hybrid Testing:** Uses Playwright's `APIRequestContext` in `beforeAll` and `afterAll` hooks to dynamically create and clean up test users, reducing UI execution time.
* **Data-Driven Testing:** Externalized test data in JSON format (`test-data/users.json`).
* **Environment Management:** Secure handling of base URLs and credentials using `dotenv` (`.env`).
* **Debugging & Reporting:** Configured auto-retries, screenshots on failure, video recording, Playwright Trace Viewer, and HTML reports.
* **CI/CD Integration:** Automated headless test execution on every push/pull request via **GitHub Actions**.

---

## 📂 Project Structure

```text
playwright-ecommerce-framework/
├── .github/workflows/       # GitHub Actions CI/CD pipeline
│   └── playwright.yml
├── pages/                   # Page Object Model classes
│   ├── LoginPage.js
│   ├── ProductsPage.js
│   └── CartPage.js
├── tests/                   # Test specifications
│   ├── api/
│   │   └── user-api.spec.js
│   └── ui/
│       └── e2e-order.spec.js
├── test-data/               # External JSON test data
│   └── users.json
├── .env                     # Environment variables (ignored in Git)
├── .gitignore
├── package.json
└── playwright.config.js     # Playwright configuration
```

---

## 🛠️ Tech Stack
* **Automation Tool:** Playwright
* **Language:** JavaScript (Node.js)
* **Design Pattern:** Page Object Model (POM)
* **CI/CD:** GitHub Actions
* **Reporting:** Playwright HTML Reporter & Trace Viewer

---

## ⚙️ Setup & Execution

### 1. Clone the Repository
```bash
git clone https://github.com<Pkmay620>/playwright-ecommerce-framework.git
cd playwright-ecommerce-framework
```

### 2. Install Dependencies
```bash
npm install
npx playwright install
```

### 3. Configure Environment Variables
Create a `.env` file in the root directory and add:
```env
BASE_URL=https://automationexercise.com
TEST_USER_EMAIL=playwright_fresher_demo@test.com
TEST_USER_PASSWORD=Password@123
TEST_USER_NAME=Arjun Kumar
```

### 4. Run Tests
* **Run all tests (Headless):**
  ```bash
  npx playwright test
  ```
* **Run tests in Headed mode:**
  ```bash
  npx playwright test --headed
  ```
* **Run only UI or API tests:**
  ```bash
  npx playwright test --grep @e2e
  npx playwright test --grep @api
  ```
* **View HTML Report:**
  ```bash
  npx playwright show-report
  ```
