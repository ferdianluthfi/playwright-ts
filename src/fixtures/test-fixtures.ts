import { test as base, expect } from '@playwright/test';
import { HomePage } from '../pages/HomePage';
import { SearchResultsPage } from '../pages/SearchResultsPage';

/**
 * Custom test fixtures extending Playwright's base test
 * Provides pre-configured page objects for all tests
 */

// Define custom fixture types
export type TestFixtures = {
  homePage: HomePage;
  searchResultsPage: SearchResultsPage;
};

// Extend base test with custom fixtures
export const test = base.extend<TestFixtures>({
  // HomePage fixture
  homePage: async ({ page }, use) => {
    const homePage = new HomePage(page);
    await homePage.goto();
    await use(homePage);
  },

  // SearchResultsPage fixture
  searchResultsPage: async ({ page }, use) => {
    const searchResultsPage = new SearchResultsPage(page);
    await use(searchResultsPage);
  },
});

// Re-export expect for convenience
export { expect };

// Custom test annotations
export const testWithAuth = test.extend({
  // Example: authenticated user fixture
  // authenticatedPage: async ({ page }, use) => {
  //   // Login logic here
  //   await use(page);
  // },
});

// Slow test configuration
export const slowTest = test.extend({
  // Override timeouts for slow tests
});
slowTest.use({ 
  actionTimeout: 30000,
  navigationTimeout: 60000,
});

// Mobile test configuration  
export const mobileTest = test.extend({
  // Mobile-specific setup
});
mobileTest.use({
  viewport: { width: 375, height: 667 },
  isMobile: true,
  hasTouch: true,
});
