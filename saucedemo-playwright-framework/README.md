# SauceDemo Playwright Automation

A maintainable UI automation framework using **Playwright + TypeScript** for
[ SauceDemo ](https://www.saucedemo.com/). It covers login validation, a complete
single-item purchase flow, Chromium/Chrome and Firefox, and parallel execution.

## Prerequisites

- Node.js 20+
- npm
- Playwright browser binaries for Chromium and Firefox

## Setup

```bash
npm install
npx playwright install chromium firefox
```

Optionally copy `.env.example` to `.env` and adjust `BASE_URL` or `HEADED`.

## Run tests

```bash
npm test                       # all scenarios, Chromium + Firefox, parallel
npm run test:chromium          # Chromium only
npm run test:firefox           # Firefox only
npm run test:login             # login scenarios on both browsers
npm run test:checkout          # end-to-end order on both browsers
npm run test:headed            # headed execution
```

The config enables `fullyParallel` and uses 4 workers locally (2 in CI).
Each test creates an isolated browser context, so scenarios can safely run in
parallel. Set `CI=true` in CI environments to enable retries and CI worker
settings.

## Scenarios covered

### Login
- Valid `standard_user`
- Invalid username/password
- Incorrect password
- Empty username and password
- Missing username
- Missing password
- Locked `locked_out_user`
- Authentication for `problem_user`, `performance_glitch_user`, `error_user`,
  and `visual_user`

### Purchase
- Authenticate as `standard_user`
- Add exactly one **Sauce Labs Backpack**
- Verify cart contents and quantity
- Enter checkout information
- Verify order overview
- Finish order and assert confirmation

SauceDemo test accounts are public demo credentials and are maintained in
`src/test-data/users.ts`. The checkout identity is sample test data in
`src/test-data/order.ts`; replace it if required by your test environment.

## Project structure

```text
.
├── playwright.config.ts
├── src/
│   ├── pages/                 # Page Object Model
│   └── test-data/             # Credentials and checkout data
├── tests/
│   ├── login.spec.ts
│   └── checkout.spec.ts
├── .env.example
├── package.json
└── tsconfig.json
```

## Reports and debugging

- HTML report: `npx playwright show-report`
- Allure results: generated in `allure-results`
- Allure report: `npm run report`
- Traces, screenshots and videos are retained on failure under `test-results`.

## Design notes

- Locators use SauceDemo's `data-test` attributes through Playwright's
  `getByTestId` API where available.
- Page Objects keep UI interaction separate from scenario assertions.
- Test data is centralized; no test depends on another test's execution order.
- Browser projects run the same test suite against Chromium and Firefox.
