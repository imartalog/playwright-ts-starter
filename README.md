# Playwright + TypeScript Test Automation Framework

[![Playwright Tests](https://github.com/imartalog/playwright-ts-starter/actions/workflows/playwright.yml/badge.svg)](https://github.com/imartalog/playwright-ts-starter/actions/workflows/playwright.yml)

End-to-end and API test automation framework built with [Playwright](https://playwright.dev) and TypeScript, using the **Page Object Model**, custom fixtures, data-driven tests and CI on GitHub Actions.

**Highlights**
- 50+ automated tests across Chromium, Firefox, WebKit and mobile Chrome
- E-commerce flows: login, cart, sorting, checkout with price validation (subtotal + tax = total)
- REST API tests: GET / POST / PATCH / DELETE, status codes, schema checks
- Smoke tagging (`@smoke`), retries, screenshots, video and trace on failure
- Runs automatically on every push via GitHub Actions

**Author:** Irina Martalog — Senior QA Engineer

- **UI tests** → [Sauce Demo](https://www.saucedemo.com) (an e-commerce practice site: login, cart, checkout)
- **API tests** → [JSONPlaceholder](https://jsonplaceholder.typicode.com) (a free fake REST API)

## 1. Prerequisites

- [Node.js](https://nodejs.org) **18 or newer** (LTS recommended) — check with `node -v`
- [VS Code](https://code.visualstudio.com) + the **Playwright Test for VSCode** extension (by Microsoft)

## 2. Setup

```bash
cd playwright-ts-starter
npm install                    # installs Playwright + TypeScript
npx playwright install         # downloads Chromium, Firefox and WebKit
```

## 3. Run tests

| Command | What it does |
|---|---|
| `npm test` | Runs everything (all browsers + API) |
| `npm run test:chrome` | UI tests in Chrome only (fastest to start with) |
| `npm run test:api` | API tests only |
| `npm run test:smoke` | Only tests tagged `@smoke` |
| `npm run test:headed` | Chrome with the browser visible |
| `npm run ui-mode` | Playwright UI mode — watch, pick and debug tests visually |
| `npm run test:debug` | Step through a test with the inspector |
| `npm run report` | Opens the HTML report from the last run |
| `npm run codegen` | Records your clicks and writes test code for you |
| `npm run typecheck` | TypeScript compile check |

Run one file or one test:

```bash
npx playwright test tests/ui/login.spec.ts
npx playwright test -g "complete purchase"
```

## 4. Project structure

```
playwright-ts-starter/
├── playwright.config.ts      # browsers, base URLs, retries, reports, screenshots
├── src/
│   ├── pages/                # Page Objects: locators + actions for each page
│   │   ├── BasePage.ts       #   shared header/cart helpers
│   │   ├── LoginPage.ts
│   │   ├── InventoryPage.ts
│   │   ├── CartPage.ts
│   │   └── CheckoutPage.ts
│   ├── fixtures/test.ts      # custom fixtures: page objects + `loggedIn`
│   └── data/                 # test users, products, customer info
├── tests/
│   ├── ui/                   # login, inventory/cart, checkout specs
│   └── api/                  # REST API specs (GET/POST/PATCH/DELETE)
└── .github/workflows/        # CI: runs tests on every push / PR
```

## 5. How it fits together

**Page Objects** keep locators in one place. If the UI changes, you fix one file, not every test:

```ts
await loginPage.login(users.standard);
await inventoryPage.addToCart('Sauce Labs Backpack');
```

**Fixtures** give each test what it needs. `loggedIn` logs in first, so tests start on the Products page:

```ts
test('add to cart', async ({ loggedIn }) => {
  await loggedIn.addToCart(products.backpack.name);
  await loggedIn.expectCartCount(1);
});
```

**Locators** use `getByTestId()`, which reads the site's `data-test="..."` attributes (set in the config with `testIdAttribute`). Prefer, in order: `getByRole` → `getByLabel` → `getByTestId` → CSS.

**Tags**: add `@smoke` to a test title, then run `npm run test:smoke`.

## 6. Debugging failures

On failure Playwright saves a **screenshot**, **video**, and (on retry) a **trace** in `test-results/`. Open the trace to see every step, network call and DOM snapshot:

```bash
npx playwright show-trace test-results/<test-folder>/trace.zip
```

## 7. CI (GitHub Actions)

Push this project to GitHub and `.github/workflows/playwright.yml` runs automatically on every push and pull request. The HTML report is attached to each run under **Artifacts**.

## 8. Point it at your own app

1. Set the URL: `BASE_URL=https://your-app.com npx playwright test` (or change the default in `playwright.config.ts`).
2. Use `npm run codegen` on your app to discover locators.
3. Add a page object in `src/pages/`, register it in `src/fixtures/test.ts`, and write specs in `tests/ui/`.

## Practice ideas

- [ ] Add a test for the `problem_user` (broken images on the inventory page)
- [ ] Verify each product's price on the inventory page matches the cart
- [ ] Test the burger menu → **Logout** and **Reset App State**
- [ ] Add an API test for `/comments?postId=1` and validate every item's `postId`
- [ ] Save the login state with `storageState` so tests skip the login screen
- [ ] Add a visual comparison test with `await expect(page).toHaveScreenshot()`
