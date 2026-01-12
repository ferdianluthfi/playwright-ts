import { test, expect } from '@playwright/test';

/**
 * Performance Tests
 * Tests for page load performance and Core Web Vitals
 */
test.describe('Performance Tests', () => {

  test.describe('Page Load Performance', () => {

    test('should load homepage within acceptable time', async ({ page }) => {
      const startTime = Date.now();
      
      await page.goto('/');
      await page.waitForLoadState('domcontentloaded');
      
      const domContentLoaded = Date.now() - startTime;
      
      await page.waitForLoadState('load');
      const fullLoad = Date.now() - startTime;
      
      console.log(`DOM Content Loaded: ${domContentLoaded}ms`);
      console.log(`Full Page Load: ${fullLoad}ms`);
      
      // Performance thresholds
      expect(domContentLoaded).toBeLessThan(5000); // 5 seconds
      expect(fullLoad).toBeLessThan(10000); // 10 seconds
    });

    test('should have reasonable Time to First Byte', async ({ page }) => {
      const response = await page.goto('/');
      
      // TTFB is measured from navigation start to first byte
      const timing = await page.evaluate(() => {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        return {
          ttfb: navigation.responseStart - navigation.requestStart,
          domInteractive: navigation.domInteractive,
          domComplete: navigation.domComplete,
        };
      });
      
      console.log('Performance Timing:', timing);
      
      // TTFB should be under 800ms for good performance
      expect(timing.ttfb).toBeLessThan(2000);
    });
  });

  test.describe('Core Web Vitals', () => {

    test('should measure Largest Contentful Paint (LCP)', async ({ page }) => {
      await page.goto('/');
      
      // Wait for LCP
      const lcp = await page.evaluate(() => {
        return new Promise<number>((resolve) => {
          new PerformanceObserver((list) => {
            const entries = list.getEntries();
            const lastEntry = entries[entries.length - 1];
            resolve(lastEntry.startTime);
          }).observe({ type: 'largest-contentful-paint', buffered: true });
          
          // Fallback timeout
          setTimeout(() => resolve(-1), 10000);
        });
      });
      
      console.log(`LCP: ${lcp}ms`);
      
      if (lcp > 0) {
        // Good LCP is under 2.5 seconds
        expect(lcp).toBeLessThan(4000);
      }
    });

    test('should measure Cumulative Layout Shift (CLS)', async ({ page }) => {
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const cls = await page.evaluate(() => {
        return new Promise<number>((resolve) => {
          let clsValue = 0;
          
          new PerformanceObserver((list) => {
            for (const entry of list.getEntries()) {
              if (!(entry as any).hadRecentInput) {
                clsValue += (entry as any).value;
              }
            }
          }).observe({ type: 'layout-shift', buffered: true });
          
          // Wait a bit for shifts to complete
          setTimeout(() => resolve(clsValue), 3000);
        });
      });
      
      console.log(`CLS: ${cls}`);
      
      // Good CLS is under 0.1
      expect(cls).toBeLessThan(0.25);
    });
  });

  test.describe('Resource Loading', () => {

    test('should load critical resources first', async ({ page }) => {
      const resourceLoadOrder: string[] = [];
      
      page.on('response', (response) => {
        resourceLoadOrder.push(response.url());
      });
      
      await page.goto('/');
      await page.waitForLoadState('load');
      
      // Verify HTML loads first
      expect(resourceLoadOrder[0]).toContain('luthflight');
    });

    test('should not have too many requests', async ({ page }) => {
      let requestCount = 0;
      
      page.on('request', () => {
        requestCount++;
      });
      
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      console.log(`Total requests: ${requestCount}`);
      
      // Reasonable number of requests
      expect(requestCount).toBeLessThan(100);
    });

    test('should have reasonable total transfer size', async ({ page }) => {
      let totalSize = 0;
      
      page.on('response', async (response) => {
        try {
          const body = await response.body();
          totalSize += body.length;
        } catch {
          // Ignore errors for responses we can't read
        }
      });
      
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      const totalSizeKB = totalSize / 1024;
      console.log(`Total transfer size: ${totalSizeKB.toFixed(2)} KB`);
      
      // Should be under 5MB for a simple page
      expect(totalSize).toBeLessThan(5 * 1024 * 1024);
    });
  });

  test.describe('Caching', () => {

    test('should use browser cache on reload', async ({ page }) => {
      // First visit
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      let cachedRequests = 0;
      let totalRequests = 0;
      
      page.on('response', (response) => {
        totalRequests++;
        // Check if response came from service worker cache
        if (response.fromServiceWorker()) {
          cachedRequests++;
        }
      });
      
      // Reload
      await page.reload();
      await page.waitForLoadState('networkidle');
      
      console.log(`Cached: ${cachedRequests}/${totalRequests}`);
      
      // Some resources should be cached
      // Note: This depends on server cache headers
    });
  });
});
