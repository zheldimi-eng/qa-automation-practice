# qa-automation-practice

A Playwright-based QA automation practice project following the **Page Object Model (POM)** pattern.

## Project Structure

```
qa-automation-practice/
│
├── tests/              # Test specs
│   ├── login.spec.js
│   └── inventory.spec.js
│
├── pages/              # Page Object classes
│   ├── LoginPage.js
│   └── InventoryPage.js
│
├── test-data/          # Test fixtures and data
│   └── users.json
│
├── playwright.config.js
├── package.json
└── README.md
```

## Prerequisites

- [Node.js](https://nodejs.org/) v20+
- npm v8+

## Setup

```bash
# Install dependencies
npm install

# Install Playwright browsers
npx playwright install
```

## Environment Variables

| Variable        | Description                            | Default         |
|-----------------|----------------------------------------|-----------------|
| `SAUCE_PASSWORD` | Password for Sauce Demo test accounts | `secret_sauce`  |

Set it before running tests:

```bash
export SAUCE_PASSWORD=secret_sauce
```

## Running Tests

```bash
# Run all tests (headless)
npm test

# Run tests in headed mode (visible browser)
npm run test:headed

# Open the HTML report after a test run
npm run test:report
```

## Stack

- **Test Runner**: [Playwright](https://playwright.dev/)
- **Pattern**: Page Object Model (POM)
- **Target App**: [Sauce Demo](https://www.saucedemo.com)