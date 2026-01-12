# LuthFlight Playwright Automation Framework

A comprehensive Playwright test automation framework for the LuthFlight flight booking application.

## 🚀 Features

- **Page Object Model (POM)**: Clean separation of test logic and page interactions
- **Parallel Execution**: Tests run in parallel for faster execution
- **Multi-Browser Support**: Chrome, Firefox, Safari, and mobile browsers
- **HTML Reports**: Beautiful built-in HTML reports with screenshots and traces
- **Data-Driven Testing**: JSON-based test data for flexible test scenarios
- **Custom Fixtures**: Reusable test setup and teardown
- **Performance Testing**: Core Web Vitals and performance metrics
- **Visual Testing**: Screenshot comparison tests
- **API Mocking**: Network interception and API mocking capabilities

## 📁 Project Structure

```
├── playwright.config.ts     # Playwright configuration
├── tsconfig.json           # TypeScript configuration
├── package.json            # Dependencies and scripts
├── .env                    # Environment variables
│
├── src/
│   ├── pages/              # Page Object Models
│   │   ├── BasePage.ts     # Base page with common methods
│   │   ├── HomePage.ts     # Home page interactions
│   │   └── SearchResultsPage.ts
│   │
│   ├── fixtures/           # Custom test fixtures
│   │   └── test-fixtures.ts
│   │
│   ├── data/               # Test data files
│   │   ├── flight-search-data.json
│   │   └── user-data.json
│   │
│   └── utils/              # Utility functions
│       ├── date-utils.ts
│       ├── wait-utils.ts
│       ├── string-utils.ts
│       └── browser-utils.ts
│
├── tests/
│   ├── smoke/              # Smoke tests (quick sanity checks)
│   ├── home/               # Home page tests
│   ├── search/             # Flight search tests
│   ├── e2e/                # End-to-end user journey tests
│   ├── visual/             # Visual regression tests
│   ├── api/                # API and network tests
│   └── performance/        # Performance tests
│
├── playwright-report/      # HTML test reports
└── test-results/           # Test artifacts (screenshots, videos, traces)
```

## 🛠️ Setup

### Prerequisites

- Node.js 18+ 
- npm or yarn

### Installation

1. Clone the repository:
```bash
git clone <repository-url>
cd playwirght-ts
```

2. Install dependencies:
```bash
npm install
```

3. Install Playwright browsers:
```bash
npm run install:browsers
```

4. (Optional) Install system dependencies:
```bash
npm run install:deps
```

## 🏃 Running Tests

### Basic Commands

```bash
# Run all tests
npm test

# Run tests with UI mode (interactive)
npm run test:ui

# Run tests in headed mode (see browser)
npm run test:headed

# Run tests in debug mode
npm run test:debug
```

### Run Specific Test Suites

```bash
# Smoke tests (quick sanity checks)
npm run test:smoke

# End-to-end tests
npm run test:e2e

# Home page tests
npm run test:home

# Flight search tests
npm run test:search

# Visual tests
npm run test:visual

# API tests
npm run test:api

# Performance tests
npm run test:performance
```

### Run by Browser

```bash
# Chromium only
npm run test:chromium

# Firefox only
npm run test:firefox

# WebKit (Safari) only
npm run test:webkit

# Mobile browsers
npm run test:mobile
```

### Parallel Execution

```bash
# Run with 6 parallel workers
npm run test:parallel

# Run tests serially (one at a time)
npm run test:serial
```

### Run by Tags

```bash
# Run smoke tagged tests
npm run test:tag:smoke

# Run critical tagged tests
npm run test:tag:critical
```

## 📊 Reports

### View HTML Report

```bash
npm run report
```

This opens the HTML report in your default browser with:
- Test results summary
- Screenshots on failure
- Video recordings on failure
- Trace viewer for debugging

### Report Locations

- **HTML Report**: `playwright-report/`
- **JSON Results**: `test-results/results.json`
- **JUnit XML**: `test-results/junit.xml`
- **Screenshots**: `test-results/screenshots/`

## 🔧 Configuration

### Environment Variables

Create a `.env` file (copy from `.env.example`):

```env
BASE_URL=https://luthflight.luthfiferdian.com
HEADLESS=true
SLOW_MO=0
CI=false
```

### Playwright Configuration

Key settings in `playwright.config.ts`:

| Setting | Description |
|---------|-------------|
| `fullyParallel: true` | Enable parallel test execution |
| `workers: 6` | Number of parallel workers |
| `retries: 1` | Retry failed tests once locally |
| `reporter: ['html', 'list', 'json', 'junit']` | Multiple report formats |
| `screenshot: 'only-on-failure'` | Capture screenshots on failure |
| `video: 'retain-on-failure'` | Record video on failure |
| `trace: 'retain-on-failure'` | Collect trace on failure |

## 🧪 Writing Tests

### Using Page Objects

```typescript
import { test, expect } from '../src/fixtures';

test('search for flights', async ({ homePage }) => {
  await homePage.enterOrigin('Jakarta');
  await homePage.enterDestination('Bali');
  await homePage.enterDate('2026-02-15');
  await homePage.clickSearch();
});
```

### Using Test Data

```typescript
import { getValidSearches } from '../src/data';

test('data-driven search', async ({ homePage }) => {
  const searches = getValidSearches();
  
  for (const search of searches) {
    await homePage.searchFlights(
      search.origin,
      search.destination,
      search.date
    );
  }
});
```

### Adding Tags

```typescript
test('critical functionality @smoke @critical', async ({ page }) => {
  // Test implementation
});
```

## 🛠️ Development Tools

### Code Generation

Record tests using Playwright's codegen:

```bash
npm run codegen
```

### Trace Viewer

View detailed trace files:

```bash
npm run trace
```

### Clean Up

```bash
# Remove all reports and results
npm run clean

# Remove screenshots only
npm run clean:screenshots
```

### Update Visual Snapshots

```bash
npm run update:snapshots
```

## 📋 Best Practices Implemented

1. **Page Object Model**: All page interactions encapsulated in page classes
2. **Custom Fixtures**: Reusable test setup with pre-configured page objects
3. **Data-Driven Tests**: External JSON files for test data
4. **Parallel Execution**: Tests run concurrently for faster feedback
5. **Multiple Reporters**: HTML, JSON, JUnit for different use cases
6. **Retry Logic**: Automatic retry for flaky tests
7. **Screenshot/Video on Failure**: Easy debugging of failed tests
8. **Trace Collection**: Detailed execution traces for debugging
9. **Cross-Browser Testing**: Chrome, Firefox, Safari, and mobile
10. **Environment Configuration**: Separate config for different environments

## 🔗 Useful Links

- [Playwright Documentation](https://playwright.dev/docs/intro)
- [Playwright API Reference](https://playwright.dev/docs/api/class-playwright)
- [Best Practices](https://playwright.dev/docs/best-practices)

## 📝 License

ISC
