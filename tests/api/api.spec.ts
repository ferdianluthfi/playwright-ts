import { test, expect } from '@playwright/test';

/**
 * API and Network Tests
 * Tests for API responses and network behavior
 */
test.describe('API Tests', () => {

  test.describe('Network Requests', () => {

    test('should load page resources successfully', async ({ page }) => {
      const failedRequests: string[] = [];
      
      page.on('requestfailed', (request) => {
        failedRequests.push(`${request.url()} - ${request.failure()?.errorText}`);
      });
      
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      // Log failed requests for debugging
      if (failedRequests.length > 0) {
        console.log('Failed requests:', failedRequests);
      }
      
      // Allow some failures (external resources might fail)
      expect(failedRequests.length).toBeLessThan(5);
    });

    test('should receive valid response status', async ({ page }) => {
      const response = await page.goto('/');
      
      expect(response).not.toBeNull();
      expect(response?.status()).toBeLessThan(400);
    });

    test('should have correct content type', async ({ page }) => {
      const response = await page.goto('/');
      
      const contentType = response?.headers()['content-type'];
      expect(contentType).toContain('text/html');
    });
  });

  test.describe('API Mocking', () => {

    test('should handle mocked flight search response', async ({ page }) => {
      // Mock flight search API
      await page.route('**/api/flights**', (route) => {
        route.fulfill({
          status: 200,
          contentType: 'application/json',
          body: JSON.stringify({
            flights: [
              {
                id: '1',
                origin: 'Jakarta',
                destination: 'Bali',
                price: 1500000,
                duration: '2h 30m',
              },
              {
                id: '2',
                origin: 'Jakarta',
                destination: 'Bali',
                price: 1200000,
                duration: '2h 45m',
              },
            ],
          }),
        });
      });
      
      await page.goto('/');
      // Perform actions that would trigger API call
    });

    test('should handle API error gracefully', async ({ page }) => {
      // Mock API error
      await page.route('**/api/flights**', (route) => {
        route.fulfill({
          status: 500,
          contentType: 'application/json',
          body: JSON.stringify({
            error: 'Internal server error',
          }),
        });
      });
      
      await page.goto('/');
      // Verify error handling
    });

    test('should handle slow network', async ({ page }) => {
      // Simulate slow network
      await page.route('**/*', async (route) => {
        await new Promise(resolve => setTimeout(resolve, 1000));
        await route.continue();
      });
      
      const startTime = Date.now();
      await page.goto('/', { timeout: 60000 });
      const loadTime = Date.now() - startTime;
      
      // Page should still load despite slow network
      expect(loadTime).toBeGreaterThan(1000);
    });
  });

  test.describe('Request Interception', () => {

    test('should capture all network requests', async ({ page }) => {
      const requests: string[] = [];
      
      page.on('request', (request) => {
        requests.push(request.url());
      });
      
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      // Verify some requests were made
      expect(requests.length).toBeGreaterThan(0);
      expect(requests.some(url => url.includes('luthflight'))).toBe(true);
    });

    test('should track response times', async ({ page }) => {
      const responseTimes: { url: string; time: number }[] = [];
      const requestStartTimes = new Map<string, number>();
      
      page.on('request', (request) => {
        requestStartTimes.set(request.url(), Date.now());
      });
      
      page.on('response', (response) => {
        const startTime = requestStartTimes.get(response.url());
        if (startTime) {
          responseTimes.push({
            url: response.url(),
            time: Date.now() - startTime,
          });
        }
      });
      
      await page.goto('/');
      await page.waitForLoadState('networkidle');
      
      // Verify response times are reasonable
      const avgTime = responseTimes.reduce((sum, r) => sum + r.time, 0) / responseTimes.length;
      expect(avgTime).toBeLessThan(10000); // Average response under 10 seconds
    });
  });
});
