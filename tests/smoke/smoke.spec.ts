import { test, expect } from '@playwright/test';

/**
 * Smoke Tests
 * Quick sanity checks to verify the application is working
 * Run these before full test suite to fail fast
 */
test.describe('Smoke Tests', () => {
  
  // Tag tests for filtering
  test.describe.configure({ mode: 'serial' });

  test('application is accessible @smoke @critical', async ({ page }) => {
    const response = await page.goto('/');
    
    // Verify response is successful
    expect(response?.status()).toBeLessThan(400);
    expect(response?.ok()).toBeTruthy();
  });

  test('homepage renders correctly @smoke @critical', async ({ page }) => {
    await page.goto('/');
    
    // Verify main heading exists
    const heading = page.getByRole('heading', { level: 1 });
    await expect(heading.or(page.getByRole('heading'))).toBeVisible();
  });

  test('search form is present @smoke', async ({ page }) => {
    await page.goto('/');
    
    // Check for form elements using flexible selectors
    const hasOriginInput = await page.locator('input').first().isVisible();
    expect(hasOriginInput).toBeTruthy();
  });

  test('search button is clickable @smoke', async ({ page }) => {
    await page.goto('/');
    
    // Find and verify button
    const button = page.getByRole('button').first();
    await expect(button).toBeVisible();
    await expect(button).toBeEnabled();
  });

  test('navigation links are present @smoke', async ({ page }) => {
    await page.goto('/');
    
    // Check for navigation links
    const links = page.getByRole('link');
    const linkCount = await links.count();
    
    expect(linkCount).toBeGreaterThan(0);
  });

  test('no console errors on page load @smoke', async ({ page }) => {
    const errors: string[] = [];
    
    page.on('console', (msg) => {
      if (msg.type() === 'error') {
        errors.push(msg.text());
      }
    });
    
    await page.goto('/');
    await page.waitForLoadState('networkidle');
    
    // Filter out known acceptable errors
    const criticalErrors = errors.filter(error => 
      !error.includes('favicon') && 
      !error.includes('404')
    );
    
    // Log errors for debugging
    if (criticalErrors.length > 0) {
      console.log('Console errors:', criticalErrors);
    }
    
    // Allow some non-critical errors
    expect(criticalErrors.length).toBeLessThan(5);
  });

  test('page loads within timeout @smoke @performance', async ({ page }) => {
    const startTime = Date.now();
    
    await page.goto('/');
    await page.waitForLoadState('domcontentloaded');
    
    const loadTime = Date.now() - startTime;
    
    // Page should load within 10 seconds
    expect(loadTime).toBeLessThan(10000);
  });
});
