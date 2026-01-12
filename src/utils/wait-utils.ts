import { Page, expect, Locator } from '@playwright/test';

/**
 * Wait utilities for test automation
 */

/**
 * Wait for element to be visible and stable
 */
export const waitForElementStable = async (
  locator: Locator,
  timeout: number = 10000
): Promise<void> => {
  await locator.waitFor({ state: 'visible', timeout });
  // Additional stability check
  await expect(locator).toBeVisible();
};

/**
 * Wait for network requests to complete
 */
export const waitForNetworkIdle = async (
  page: Page,
  timeout: number = 30000
): Promise<void> => {
  await page.waitForLoadState('networkidle', { timeout });
};

/**
 * Wait for specific API response
 */
export const waitForApiResponse = async (
  page: Page,
  urlPattern: string | RegExp,
  timeout: number = 30000
): Promise<void> => {
  await page.waitForResponse(
    (response) => {
      const url = response.url();
      if (typeof urlPattern === 'string') {
        return url.includes(urlPattern);
      }
      return urlPattern.test(url);
    },
    { timeout }
  );
};

/**
 * Wait for element to disappear
 */
export const waitForElementToDisappear = async (
  locator: Locator,
  timeout: number = 10000
): Promise<void> => {
  await locator.waitFor({ state: 'hidden', timeout });
};

/**
 * Wait for text to appear on page
 */
export const waitForText = async (
  page: Page,
  text: string,
  timeout: number = 10000
): Promise<void> => {
  await page.getByText(text).waitFor({ state: 'visible', timeout });
};

/**
 * Wait for URL to change
 */
export const waitForURLChange = async (
  page: Page,
  currentUrl: string,
  timeout: number = 10000
): Promise<void> => {
  await page.waitForFunction(
    (url) => window.location.href !== url,
    currentUrl,
    { timeout }
  );
};

/**
 * Retry action with exponential backoff
 */
export const retryWithBackoff = async <T>(
  action: () => Promise<T>,
  maxRetries: number = 3,
  initialDelay: number = 1000
): Promise<T> => {
  let lastError: Error | undefined;
  
  for (let i = 0; i < maxRetries; i++) {
    try {
      return await action();
    } catch (error) {
      lastError = error as Error;
      if (i < maxRetries - 1) {
        const delay = initialDelay * Math.pow(2, i);
        await new Promise(resolve => setTimeout(resolve, delay));
      }
    }
  }
  
  throw lastError;
};
