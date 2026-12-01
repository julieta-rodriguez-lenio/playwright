# Playwright Login Tests

End-to-end login tests for the OrangeHRM demo app, written with [Playwright Test](https://playwright.dev/docs/intro) in TypeScript and organized with the Page Object Model (POM).

Target page: https://opensource-demo.orangehrmlive.com/web/index.php/auth/login

## Project structure

```
.
├── pages/
│   ├── LoginPage.ts       # Login page object: locators, goto(), login()
│   └── DashboardPage.ts   # Dashboard page object: post-login assertions
├── tests/
│   └── login.spec.ts      # Login test cases
├── playwright.config.ts   # Base URL, reporters, browser projects
├── package.json
└── .gitignore
```

- **Page objects** (`pages/`) hold selectors and page actions. Tests call methods on them and do not touch selectors directly.
- **Tests** (`tests/`) contain the scenarios and assertions.
- **Config** (`playwright.config.ts`) sets the base URL, retries, reporters, and the browser projects.

## Prerequisites

- Node.js 18 or later
- npm

## Setup

```bash
npm install
npx playwright install chromium
```

## Running the tests

Run the whole suite:

```bash
npx playwright test
```

Run a single file or a test by name:

```bash
npx playwright test tests/login.spec.ts
npx playwright test -g "invalid password"
```

Run in headed mode (opens a visible browser window):

```bash
npx playwright test --headed
```

Open the HTML report from the last run:

```bash
npx playwright show-report
```

## Test cases

| Test | What it checks |
| --- | --- |
| `valid credentials open the dashboard` | Logging in with valid credentials lands on `/web/index.php/dashboard` and shows the "Dashboard" heading. |
| `invalid password shows an error and stays on the login page` | A wrong password shows the "Invalid credentials" alert and keeps the user on the login page. |

Each test starts from the login page (`beforeEach` calls `LoginPage.goto()`).

## Credentials

The login credentials are set directly in `tests/login.spec.ts`. They are not read from environment variables or a `.env` file. Use the values in that file when you run or review the tests.

## Troubleshooting

- **Browser not found:** run `npx playwright install chromium`.
- **Tests time out on `getByPlaceholder('Username')`:** the page did not load the login form. Check that the target URL is reachable and that `LOGIN_URL` in `pages/LoginPage.ts` is correct.
- **Failures:** Playwright writes a screenshot and trace for failed tests to `test-results/`. Open the trace with `npx playwright show-trace <path-to-trace.zip>`.
