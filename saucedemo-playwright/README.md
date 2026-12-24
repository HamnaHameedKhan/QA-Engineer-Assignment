# SauceDemo UI automation

Playwright + TypeScript tests for https://www.saucedemo.com.

## Requirements
- Node.js 20 or newer
- Google Chrome

## Setup
```bash
npm install
# Tests use your installed Google Chrome (BROWSER_CHANNEL=chrome in .env.example).
# To use Playwright's own Chromium instead, set BROWSER_CHANNEL= in .env and run:
# npx playwright install chromium
```

## Run
| Command | What it does |
|---|---|
| `npm test` | All tests, headless |
| `npm run test:headed` | All tests with the browser visible |
| `npm run test:demo` | Visible, one at a time, slowed down (for recording a demo) |
| `npm run test:smoke` | Only the `@smoke` tests |
| `npm run test:stable` | Everything except the known defects |
| `npm run test:ui` | Playwright UI mode |
| `npm run report` | Open the HTML report of the last run |
| `npm run typecheck` | Check TypeScript types |

The HTML report is written to `playwright-report/`, with a screenshot for each test and a trace and video for failures.

## Test cases
| ID | Area | Scenario |
|---|---|---|
| TC01 | Login | Standard user logs in |
| TC02 | Login | Locked out user is blocked |
| TC03 | Login | Wrong password is rejected |
| TC04 | Login | Empty form is validated |
| TC05 | Products | Sort by price, low to high |
| TC06 | Cart | Add and remove items |
| TC07 | Checkout | Complete an order and verify totals |
| TC08 | Checkout | Required field validation |
| TC09 | Known defect | `problem_user`: sort by name Z to A (expected to fail, BUG-01) |
| TC10 | Known defect | `problem_user`: enter last name at checkout (expected to fail, BUG-02) |

These cover the main buying journey and its most likely failures, kept small on purpose.

## Structure
```
pages/        Page objects: locators and actions
fixtures/     Page object and logged-in fixtures
tests/        Specs; assertions live here
test-data/    Products, customer and expected messages
utils/        Small helpers
playwright.config.ts
```

## Design decisions
- **Page Object Model** keeps selectors in one place.
- **`data-test` locators** (`getByTestId`) are stable against styling changes.
- **Web-first assertions** wait automatically, so there are no fixed sleeps.
- **Independent tests:** each starts in a fresh browser context, so they can run in parallel.
- **Configuration** comes from environment variables. Copy `.env.example` to `.env` to override.
- **One browser** (Chrome) by default; add projects in `playwright.config.ts` for other browsers.

## Known defects
TC09 and TC10 are tagged `@bug`. They fail on purpose, because they assert correct behaviour that the
site does not deliver for `problem_user`, so `npm test` is expected to finish with 2 failures.

| ID | Defect | Expected |
|---|---|---|
| BUG-01 | Choosing a sort option does not reorder the products | Products reorder |
| BUG-02 | Text typed in Last Name does not stay in that field | Last Name keeps the input |
