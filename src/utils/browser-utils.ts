import { Page, BrowserContext } from '@playwright/test';
import * as fs from 'fs';
import * as path from 'path';

/**
 * Browser and page utilities
 */

/**
 * Clear all cookies
 */
export const clearCookies = async (context: BrowserContext): Promise<void> => {
  await context.clearCookies();
};

/**
 * Clear local storage
 */
export const clearLocalStorage = async (page: Page): Promise<void> => {
  await page.evaluate(() => localStorage.clear());
};

/**
 * Clear session storage
 */
export const clearSessionStorage = async (page: Page): Promise<void> => {
  await page.evaluate(() => sessionStorage.clear());
};

/**
 * Clear all browser data
 */
export const clearAllBrowserData = async (
  page: Page,
  context: BrowserContext
): Promise<void> => {
  await clearCookies(context);
  await clearLocalStorage(page);
  await clearSessionStorage(page);
};

/**
 * Set local storage item
 */
export const setLocalStorageItem = async (
  page: Page,
  key: string,
  value: string
): Promise<void> => {
  await page.evaluate(
    ({ key, value }) => localStorage.setItem(key, value),
    { key, value }
  );
};

/**
 * Get local storage item
 */
export const getLocalStorageItem = async (
  page: Page,
  key: string
): Promise<string | null> => {
  return await page.evaluate((key) => localStorage.getItem(key), key);
};

/**
 * Save storage state to file
 */
export const saveStorageState = async (
  context: BrowserContext,
  filePath: string
): Promise<void> => {
  await context.storageState({ path: filePath });
};

/**
 * Intercept and mock API response
 */
export const mockApiResponse = async (
  page: Page,
  urlPattern: string | RegExp,
  response: object,
  status: number = 200
): Promise<void> => {
  await page.route(urlPattern, (route) => {
    route.fulfill({
      status,
      contentType: 'application/json',
      body: JSON.stringify(response),
    });
  });
};

/**
 * Disable images for faster loading
 */
export const disableImages = async (page: Page): Promise<void> => {
  await page.route('**/*.{png,jpg,jpeg,gif,webp,svg}', (route) => route.abort());
};

/**
 * Disable CSS for faster loading (use with caution)
 */
export const disableCSS = async (page: Page): Promise<void> => {
  await page.route('**/*.css', (route) => route.abort());
};

/**
 * Take full page screenshot
 */
export const takeFullPageScreenshot = async (
  page: Page,
  fileName: string
): Promise<string> => {
  const screenshotPath = path.join('test-results', 'screenshots', `${fileName}.png`);
  
  // Ensure directory exists
  const dir = path.dirname(screenshotPath);
  if (!fs.existsSync(dir)) {
    fs.mkdirSync(dir, { recursive: true });
  }
  
  await page.screenshot({ path: screenshotPath, fullPage: true });
  return screenshotPath;
};

/**
 * Scroll to bottom of page
 */
export const scrollToBottom = async (page: Page): Promise<void> => {
  await page.evaluate(() => {
    window.scrollTo(0, document.body.scrollHeight);
  });
};

/**
 * Scroll to top of page
 */
export const scrollToTop = async (page: Page): Promise<void> => {
  await page.evaluate(() => {
    window.scrollTo(0, 0);
  });
};

/**
 * Get page console logs
 */
export const captureConsoleLogs = (page: Page): string[] => {
  const logs: string[] = [];
  
  page.on('console', (msg) => {
    logs.push(`[${msg.type()}] ${msg.text()}`);
  });
  
  return logs;
};

/**
 * Check if page has console errors
 */
export const getConsoleErrors = async (page: Page): Promise<string[]> => {
  const errors: string[] = [];
  
  page.on('console', (msg) => {
    if (msg.type() === 'error') {
      errors.push(msg.text());
    }
  });
  
  return errors;
};
