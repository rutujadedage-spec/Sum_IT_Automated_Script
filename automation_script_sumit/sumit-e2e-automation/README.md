# Sum-IT E2E Automation

Standalone Playwright + TypeScript E2E automation suite targeting `https://stg.sum-it.eu/welcome`.

## Folder Structure Standard

```text
sumit-e2e-automation/
├── .auth/                    # Saved Playwright storageState files (gitignored)
├── src/
│   ├── components/           # Reusable UI components shared across pages (header, modals, etc.)
│   ├── config/               # Environment & route/API constants (env.ts, routes.ts)
│   ├── data/                 # Static test data & fixtures (authData.ts, etc.)
│   ├── fixtures/             # Custom Playwright test fixtures (testFixtures.ts)
│   ├── pages/                # Page Object Models extending BasePage
│   ├── types/                # Shared TypeScript interfaces and types
│   └── utils/                # Helper utilities (API helpers, formatters, generators)
├── tests/
│   ├── auth/                 # Authentication specs (login, logout, password reset)
│   └── smoke/                # Fast critical-path smoke specs
├── .env                      # Local environment variables (gitignored)
├── .env.example              # Template for required environment variables
├── playwright.config.ts      # Playwright runner configuration
└── tsconfig.json             # TypeScript compiler configuration
```

## Setup

```bash
cd sumit-e2e-automation
npm install
npx playwright install chromium
cp .env.example .env
```

Fill in `TEST_USER_EMAIL` and `TEST_USER_PASSWORD` inside `.env`.

## Run Tests

```bash
# Typecheck
npm run typecheck

# Run login suite (headless)
npm run test:login

# Run with visible browser
npm run test:headed

# Open Playwright UI mode
npm run test:ui

# View HTML report
npm run report
```
