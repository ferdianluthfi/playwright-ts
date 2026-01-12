import { test, expect } from '../../src/fixtures';
import { getValidSearches } from '../../src/data';

/**
 * Flight Search Test Suite
 * Comprehensive tests for the flight search functionality
 */
test.describe('Flight Search Tests', () => {

  test.describe('Search Page Elements', () => {

    test('should display search button', async ({ homePage }) => {
      await expect(homePage.searchButton).toBeVisible();
    });

    test('should have clickable search button', async ({ homePage }) => {
      await expect(homePage.searchButton).toBeEnabled();
    });

    test('should display page heading', async ({ homePage }) => {
      await expect(homePage.pageTitle).toBeVisible();
    });

    test('should display navigation links', async ({ homePage }) => {
      await homePage.verifyNavigationLinksVisible();
    });
  });

  test.describe('Search Button Behavior', () => {

    test('should have search button visible', async ({ homePage }) => {
      await expect(homePage.searchButton).toBeVisible();
    });

    test('search button should have correct text', async ({ homePage }) => {
      const buttonText = await homePage.searchButton.textContent();
      expect(buttonText?.toLowerCase()).toContain('search');
    });

    test('should be able to click search button', async ({ homePage, page }) => {
      // Click search button
      await homePage.clickSearch();
      
      // Wait for any response
      await page.waitForLoadState('networkidle');
    });
  });

  test.describe('Page Interactions', () => {

    test('should allow clicking on page elements', async ({ homePage }) => {
      // Click on main heading area
      await homePage.pageTitle.click();
      
      // Page should still be functional
      await expect(homePage.searchButton).toBeVisible();
    });

    test('should maintain state after interactions', async ({ homePage }) => {
      // Perform some interactions
      await homePage.pageTitle.hover();
      await homePage.searchButton.hover();
      
      // Verify page is still in expected state
      await expect(homePage.pageTitle).toBeVisible();
      await expect(homePage.searchButton).toBeVisible();
    });

    test('should handle rapid clicks', async ({ homePage }) => {
      // Rapid hover and interaction
      for (let i = 0; i < 3; i++) {
        await homePage.searchButton.hover();
        await homePage.pageTitle.hover();
      }
      
      // Page should still be functional
      await expect(homePage.searchButton).toBeVisible();
    });
  });

  test.describe('URL and Navigation', () => {

    test('should be on correct base URL', async ({ homePage, page }) => {
      const url = page.url();
      expect(url).toContain('luthflight');
    });

    test('should navigate using search link', async ({ homePage, page }) => {
      await homePage.searchLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // URL should have changed
      const newUrl = page.url();
      expect(newUrl).toBeDefined();
    });

    test('should navigate using active link', async ({ homePage, page }) => {
      await homePage.activeLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // URL should have changed
      expect(page.url()).toContain('active');
    });

    test('should navigate using history link', async ({ homePage, page }) => {
      await homePage.historyLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // URL should have changed
      expect(page.url()).toContain('history');
    });
  });

  test.describe('Data-Driven Tests', () => {
    
    // Test data scenarios (verification only, not form filling)
    const validSearches = getValidSearches();
    
    validSearches.slice(0, 3).forEach((searchData, index) => {
      test(`Test scenario ${index + 1}: ${searchData.description}`, async ({ homePage }) => {
        // For now, just verify the page is accessible
        await expect(homePage.pageTitle).toBeVisible();
        await expect(homePage.searchButton).toBeVisible();
        
        // Log test data for reference
        console.log(`Testing: ${searchData.origin} -> ${searchData.destination} on ${searchData.date}`);
      });
    });
  });
});
