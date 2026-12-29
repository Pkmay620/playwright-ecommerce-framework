# 🎯 Playwright + JavaScript Interview & Project Notes

## 1. Resume Project Summary (Copy-Paste Ready)
**E-Commerce End-to-End Test Automation Framework | Playwright, JavaScript, GitHub Actions**  
**GitHub Repository:** `https://github.com`

* Architected a scalable **UI + API Hybrid Test Automation Framework** using **Playwright with JavaScript** following the **Page Object Model (POM)** design pattern.
* Automated critical e-commerce user journeys including authentication, dynamic product search, cart validation, and REST API endpoint verification.
* Implemented **APIRequestContext** in test hooks (`beforeAll` / `afterAll`) for dynamic test user provisioning and cleanup, cutting UI execution time by ~40%.
* Externalized test data using JSON (`test-data/users.json`) and secured environment configurations via `dotenv` (`.env`).
* Configured **GitHub Actions CI/CD** pipelines for automated headless test execution with HTML reporting, screenshots, and Playwright Trace Viewer debugging.

---

## 2. How Real-Time Companies Test Complex Sites (like redBus / Amazon)
If an interviewer asks *"How do you handle dynamic CSS classes or complex booking workflows in real projects?"*, explain these 5 real-time practices:
1. **`data-testid` Attributes:** QA teams collaborate with developers to add stable attributes (`data-testid="from-city-input"`) and use `page.getByTestId()`, avoiding brittle dynamic CSS hashes (`listHeader___90a8b7`).
2. **Semantic / Accessibility Locators:** Prefer user-facing locators (`getByRole`, `getByLabel`, `getByPlaceholder`) over XPath.
3. **API Mocking (`page.route`):** Intercept backend APIs and inject mock JSON responses to test edge cases (e.g., "No buses found") without relying on unstable live data.
4. **Staging / QA Environments:** Testing is done in dedicated QA environments where CAPTCHA, Cloudflare, and OTPs are disabled or bypassed.
5. **Authentication State Reuse (`storageState`):** Log in once, save cookies/tokens to a JSON file (`storageState`), and reuse the session across tests instead of logging in repeatedly via UI.

---

## 3. Must-Know Playwright + JS Interview Checklist

### A. JavaScript Essentials
* **`async` / `await` & Promises:** Every Playwright action returns a Promise. Missing `await` causes race conditions where the next line executes before the browser action finishes.
* **Array Methods:** `.map()`, `.filter()`, `.includes()`, `.slice()` (used for validating lists and dynamic dropdown items).

### B. Playwright Core & Locators
* **Auto-Waiting & Actionability:** Playwright automatically checks if an element is visible, stable, receives events, and is enabled before performing actions like `.click()` or `.fill()`. Never use hard sleeps (`page.waitForTimeout()`).
* **Locator Priority:** `getByRole` > `getByLabel` > `getByPlaceholder` > `getByText` > `getByTestId` > CSS/XPath.
* **Handling Special Elements:**
  * **iFrames:** `page.frameLocator('#frame-id')`
  * **Multiple Tabs / Popups:** `const [newPage] = await Promise.all([context.waitForEvent('page'), link.click()])`
  * **Dialogs / Alerts:** `page.on('dialog', dialog => dialog.accept())`
  * **File Upload / Download:** `locator.setInputFiles('file.pdf')` & `page.waitForEvent('download')`

### C. Assertions & Debugging
* **Web-First Assertions (Auto-Retrying):** Always use `await expect(locator).toBeVisible()` instead of non-retrying assertions like `expect(await locator.isVisible()).toBeTruthy()`.
* **Debugging Flaky Tests:** Use `retries: 1` in `playwright.config.js`, inspect failure screenshots/videos, and analyze step-by-step DOM snapshots & network logs using **Playwright Trace Viewer** (`npx playwright show-trace trace.zip`).

### D. Architecture & CI/CD
* **Page Object Model (POM):** Keep locators and reusable action methods inside `pages/*.js`, and keep `expect()` assertions strictly inside `tests/*.spec.js`.
* **Hooks & Annotations:** `beforeAll`, `afterAll`, `beforeEach`, `afterEach`, and tags (`@e2e`, `@api`) with `--grep`.
* **CI/CD Integration:** Run headless tests automatically on every `git push` using `.github/workflows/playwright.yml` and upload HTML reports as artifacts.
