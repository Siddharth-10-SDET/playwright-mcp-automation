# SauceDemo Playwright E2E Tests

## Setup

```bash
npm install
npx playwright install
```

## Run Tests

```bash
npm test                  # all browsers
npm run test:chromium     # Chromium only
npm run test:firefox      # Firefox only
npm run test:webkit       # WebKit only
npm run test:headed       # Chromium headed (visible browser)
```

## Reports

```bash
npm run report:html       # Open Playwright HTML report
npm run report:allure     # Generate + open Allure report (requires allure CLI)
```

> Install Allure CLI: https://allurereport.org/docs/install/

## Project Structure

```
project-root/
├── tests/                  # Spec files
│   └── login.spec.ts
├── pages/                  # POM classes
│   ├── BasePage.ts         # Shared navigation & utilities
│   └── LoginPage.ts        # Login actions & assertions
├── locators/               # Selectors only
│   └── login.locators.ts
├── env/                    # Environment config
│   └── config.properties   # BASE_URL, timeouts
├── utils/                  # Helpers
│   ├── envLoader.ts        # Reads config.properties
│   └── testData.ts         # Static test inputs
├── reports/                # Generated reports (gitignored)
├── playwright.config.ts    # Central Playwright config
├── tsconfig.json
└── package.json
```

## Test Coverage — Login (18 test cases)

| Group | TCs |
|---|---|
| Successful Login | TC-01 |
| Failed Login — Invalid Credentials | TC-06 to TC-09 |
| Empty Field Validation | TC-10 to TC-12 |
| Error Handling & UI | TC-13, TC-17 |
| Session & Logout | TC-23 to TC-25 |
| UI & Accessibility | TC-26 to TC-30 |
