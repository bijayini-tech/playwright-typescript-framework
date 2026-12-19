# Playwright TypeScript Framework

A small, finished Playwright + TypeScript framework showcase by **Bijayini Dash**, Senior SDET.

It tests the public [SauceDemo](https://www.saucedemo.com) site — no employer code, credentials or internal systems are used.

## What this shows

- Page Object Model (`pages/`)
- Custom Playwright fixtures, including a logged-in fixture (`fixtures/test.ts`)
- Centralised test data (`data/users.ts`)
- User-facing locators (`getByRole`, `getByPlaceholder`) plus stable `data-test` hooks
- Web-first assertions with auto-waiting
- Parallel execution, retries in CI, trace/screenshot/video on failure
- HTML reporting and a GitHub Actions quality gate

## Tests

- Login: success, locked-out user, invalid password, empty username, page title
- Inventory: product count, add to cart, price sorting low to high

## Run locally

```bash
npm install
npx playwright install chromium
npx playwright test
```

Useful commands:

```bash
npm run test:headed   # watch the browser
npm run test:ui       # Playwright UI mode
npm run report        # open the HTML report
```

Set a different environment with `BASE_URL`:

```bash
BASE_URL=https://www.saucedemo.com npx playwright test
```

## Folder map

```text
.
├── .github/workflows/playwright.yml
├── data/users.ts
├── fixtures/test.ts
├── pages/
│   ├── InventoryPage.ts
│   └── LoginPage.ts
├── tests/
│   ├── inventory.spec.ts
│   └── login.spec.ts
├── package.json
└── playwright.config.ts
```

## Framework choices

- **Fixtures over repeated setup:** tests ask for `loggedInInventoryPage` instead of repeating login steps.
- **Page objects own locators:** tests describe behaviour, not selectors.
- **Test data is named:** `standard`, `lockedOut` and `invalid` users are clearer than inline strings.
- **Failure evidence by default:** trace on first retry, screenshot and video retained on failure.
- **CI is a gate:** GitHub Actions runs the suite on push and pull request, then uploads the report.

## About

Senior SDET with 11+ years in test automation across fintech, banking and payments. Playwright, Cypress, Appium, mobile automation, framework strategy, TypeScript, Java, Dart and CI/CD.

LinkedIn: https://www.linkedin.com/in/bijayinidash1
