import { test, expect } from '../../src/fixtures';
import { HomePage } from '../../src/pages/HomePage';

/**
 * End-to-End Test Suite
 * Complete user journey tests
 */
test.describe('E2E Tests - Complete User Journeys', () => {

  test.describe('Page Navigation Journey', () => {

    test('should load homepage successfully', async ({ homePage, page }) => {
      // Verify we're on the homepage
      await expect(homePage.pageTitle).toBeVisible();
      await expect(homePage.searchButton).toBeVisible();
      expect(page.url()).toContain('luthflight');
    });

    test('should navigate through all available pages', async ({ homePage, page }) => {
      // Start at home
      await expect(homePage.pageTitle).toBeVisible();
      
      // Navigate to Search
      await homePage.searchLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // Navigate to Active
      await homePage.activeLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // Navigate to History  
      await homePage.historyLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // Return to Home
      await homePage.homeLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // Verify we're back at home
      await expect(homePage.pageTitle).toBeVisible();
    });
  });

  test.describe('Browser Actions', () => {

    test('should handle page refresh', async ({ homePage, page }) => {
      // Verify initial state
      await expect(homePage.pageTitle).toBeVisible();
      
      // Refresh page
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      // Verify page is still functional
      await expect(homePage.pageTitle).toBeVisible();
      await expect(homePage.searchButton).toBeVisible();
    });

    test('should handle back and forward navigation', async ({ homePage, page }) => {
      // Navigate to search
      await homePage.searchLink.click({ force: true });
      await page.waitForLoadState('networkidle');
      
      // Go back
      await page.goBack();
      await page.waitForLoadState('networkidle');
      
      // Verify we're back at home
      await expect(page).toHaveURL(/\/?$/);
      
      // Go forward
      await page.goForward();
      await page.waitForLoadState('networkidle');
    });
  });

  test.describe('Error Recovery', () => {

    test('should recover from network interruption', async ({ page }) => {
      // Go online first
      await page.context().setOffline(false);
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const homePage = new HomePage(page);
      await expect(homePage.pageTitle).toBeVisible();
      
      // Go offline briefly
      await page.context().setOffline(true);
      await page.waitForTimeout(500);
      
      // Go back online
      await page.context().setOffline(false);
      
      // Reload and verify recovery
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      await expect(homePage.pageTitle).toBeVisible();
    });
  });

  test.describe('Responsive Journey', () => {

    test('should work on desktop viewport', async ({ page }) => {
      await page.setViewportSize({ width: 1920, height: 1080 });
      await page.goto('/');
      
      const homePage = new HomePage(page);
      await expect(homePage.pageTitle).toBeVisible();
      await expect(homePage.searchButton).toBeVisible();
    });

    test('should work on tablet viewport', async ({ page }) => {
      await page.setViewportSize({ width: 768, height: 1024 });
      await page.goto('/');
      
      const homePage = new HomePage(page);
      await expect(homePage.pageTitle).toBeVisible();
      await expect(homePage.searchButton).toBeVisible();
    });

    test('should work on mobile viewport', async ({ page }) => {
      await page.setViewportSize({ width: 375, height: 667 });
      await page.goto('/');
      
      const homePage = new HomePage(page);
      await expect(homePage.pageTitle).toBeVisible();
      await expect(homePage.searchButton).toBeVisible();
    });
  });

  test.describe('Performance Journey', () => {

    test('should load page quickly', async ({ page }) => {
      const startTime = Date.now();
      
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
      
      const loadTime = Date.now() - startTime;
      
      // Page should load within 10 seconds
      expect(loadTime).toBeLessThan(10000);
    });

    test('should handle multiple rapid navigations', async ({ homePage, page }) => {
      // Rapid navigation between pages
      for (let i = 0; i < 3; i++) {
        await homePage.searchLink.click({ force: true });
        await page.waitForTimeout(200);
        await homePage.homeLink.click({ force: true });
        await page.waitForTimeout(200);
      }
      
      // Page should still be functional
      await page.goto('/');
      await expect(homePage.pageTitle).toBeVisible();
    });
  });
});
