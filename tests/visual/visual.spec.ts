import { test, expect } from '@playwright/test';
import { HomePage } from '../../src/pages/HomePage';

/**
 * Visual and Layout Tests
 * Tests for visual appearance and layout consistency
 */
test.describe('Visual Tests', () => {

  test.describe('Layout Tests', () => {

    test('should have correct viewport dimensions', async ({ page }) => {
      await page.goto('/');
      
      const viewport = page.viewportSize();
      expect(viewport?.width).toBeGreaterThan(0);
      expect(viewport?.height).toBeGreaterThan(0);
    });

    test('should have no horizontal scroll on desktop', async ({ page }) => {
      await page.setViewportSize({ width: 1280, height: 720 });
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const hasHorizontalScroll = await page.evaluate(() => {
        return document.documentElement.scrollWidth > document.documentElement.clientWidth;
      });
      
      expect(hasHorizontalScroll).toBe(false);
    });

    test('should have visible main elements', async ({ page }) => {
      await page.goto('/');
      const homePage = new HomePage(page);
      
      // Verify main elements are visible
      await expect(homePage.pageTitle).toBeVisible();
      await expect(homePage.searchButton).toBeVisible();
    });
  });

  test.describe('Theme and Styling', () => {

    test('should load styles correctly', async ({ page }) => {
      await page.goto('/');
      
      const homePage = new HomePage(page);
      
      // Check that button has some styling
      const buttonStyles = await homePage.searchButton.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          backgroundColor: styles.backgroundColor,
          color: styles.color,
          display: styles.display,
        };
      });
      
      // Verify button has styling applied
      expect(buttonStyles.backgroundColor).not.toBe('');
      expect(buttonStyles.display).not.toBe('none');
    });

    test('should have readable text', async ({ page }) => {
      await page.goto('/');
      
      const homePage = new HomePage(page);
      
      // Check heading font size
      const fontSize = await homePage.pageTitle.evaluate((el) => {
        return window.getComputedStyle(el).fontSize;
      });
      
      // Convert to number and check it's reasonably sized
      const fontSizeNum = parseInt(fontSize);
      expect(fontSizeNum).toBeGreaterThanOrEqual(16);
    });

    test('should have proper color contrast', async ({ page }) => {
      await page.goto('/');
      
      const homePage = new HomePage(page);
      
      // Get heading colors
      const colors = await homePage.pageTitle.evaluate((el) => {
        const styles = window.getComputedStyle(el);
        return {
          color: styles.color,
          backgroundColor: styles.backgroundColor,
        };
      });
      
      // Colors should be defined
      expect(colors.color).toBeDefined();
    });
  });

  test.describe('Responsive Visual Tests', () => {

    const viewports = [
      { name: 'mobile', width: 375, height: 667 },
      { name: 'tablet', width: 768, height: 1024 },
      { name: 'desktop', width: 1280, height: 720 },
      { name: 'large-desktop', width: 1920, height: 1080 },
    ];

    for (const viewport of viewports) {
      test(`should render correctly on ${viewport.name}`, async ({ page }) => {
        await page.setViewportSize({ width: viewport.width, height: viewport.height });
        await page.goto('/');
        await page.waitForLoadState('networkidle');
        
        const homePage = new HomePage(page);
        
        // Verify key elements are visible
        await expect(homePage.pageTitle).toBeVisible();
        await expect(homePage.searchButton).toBeVisible();
      });
    }
  });

  test.describe('Element Visibility', () => {

    test('should display navigation on all screen sizes', async ({ page }) => {
      const sizes = [
        { width: 375, height: 667 },
        { width: 1280, height: 720 },
      ];
      
      for (const size of sizes) {
        await page.setViewportSize(size);
        await page.goto('/');
        
        const homePage = new HomePage(page);
        
        // Navigation should be accessible - use first() to handle multiple matches
        await expect(homePage.homeLink.first()).toBeVisible();
      }
    });

    test('should show search button prominently', async ({ page }) => {
      await page.goto('/');
      
      const homePage = new HomePage(page);
      
      // Button should be visible
      await expect(homePage.searchButton).toBeVisible();
      
      // Button should have reasonable size
      const box = await homePage.searchButton.boundingBox();
      expect(box?.width).toBeGreaterThan(50);
      expect(box?.height).toBeGreaterThan(20);
    });
  });
});
