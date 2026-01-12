import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';
import path from 'path';

// Load environment variables
dotenv.config({ path: path.resolve(__dirname, '.env') });

/**
 * Playwright Configuration with Best Practices
 * - Parallelism enabled for faster test execution
 * - HTML reporting for detailed test results
 * - Screenshot and video capture on failure
 * - Trace collection for debugging
 * - Cross-browser testing support
 */
export default defineConfig({
  // Test directory
  testDir: './tests',

  // Global timeout for each test
  timeout: 30000,

  // Expect timeout for assertions
  expect: {
    timeout: 5000,
  },

  // Run tests in files in parallel - PARALLELISM
  fullyParallel: true,

  // Fail the build on CI if you accidentally left test.only in the source code
  forbidOnly: !!process.env.CI,

  // Retry failed tests
  retries: process.env.CI ? 2 : 1,

  // Number of parallel workers - adjust based on your machine's capabilities
  workers: process.env.CI ? 4 : 6,

  // Reporter configuration - HTML REPORT + other reporters
  reporter: [
    ['html', { 
      open: 'never',
      outputFolder: 'playwright-report',
    }],
    ['list'], // Console output
    ['json', { outputFile: 'test-results/results.json' }],
    ['junit', { outputFile: 'test-results/junit.xml' }],
  ],

  // Output directory for test artifacts
  outputDir: 'test-results',

  // Shared settings for all projects
  use: {
    // Base URL for the application under test
    baseURL: process.env.BASE_URL || 'https://luthflight.luthfiferdian.com',

    // Browser context options
    viewport: { width: 1280, height: 720 },
    ignoreHTTPSErrors: true,

    // Capture screenshot on failure
    screenshot: 'only-on-failure',

    // Record video on failure
    video: 'retain-on-failure',

    // Collect trace on failure for debugging
    trace: 'retain-on-failure',

    // Action timeout
    actionTimeout: 10000,

    // Navigation timeout
    navigationTimeout: 30000,

    // Locale
    locale: 'en-US',

    // Timezone
    timezoneId: 'Asia/Jakarta',
  },

  // Configure projects for major browsers
  projects: [
    // Desktop browsers
    {
      name: 'chromium',
      use: { 
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: ['--disable-web-security'],
        },
      },
    },
    {
      name: 'firefox',
      use: { ...devices['Desktop Firefox'] },
    },
    {
      name: 'webkit',
      use: { ...devices['Desktop Safari'] },
    },

    // Mobile browsers
    {
      name: 'mobile-chrome',
      use: { ...devices['Pixel 5'] },
    },
    {
      name: 'mobile-safari',
      use: { ...devices['iPhone 12'] },
    },

    // Tablet
    {
      name: 'tablet',
      use: { ...devices['iPad Pro 11'] },
    },
  ],

  // Global setup and teardown
  globalSetup: undefined, // Can add './global-setup.ts' if needed
  globalTeardown: undefined, // Can add './global-teardown.ts' if needed

  // Web server configuration (if running local server)
  // webServer: {
  //   command: 'npm run start',
  //   url: 'http://localhost:3000',
  //   reuseExistingServer: !process.env.CI,
  // },
});
