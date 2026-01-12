import { Page } from '@playwright/test';

/**
 * String and data manipulation utilities
 */

/**
 * Generate random string
 */
export const generateRandomString = (length: number = 10): string => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';
  let result = '';
  for (let i = 0; i < length; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
  }
  return result;
};

/**
 * Generate random email
 */
export const generateRandomEmail = (): string => {
  return `test_${generateRandomString(8)}@example.com`;
};

/**
 * Generate random phone number
 */
export const generateRandomPhone = (): string => {
  return `+62${Math.floor(Math.random() * 9000000000 + 1000000000)}`;
};

/**
 * Extract numbers from string
 */
export const extractNumbers = (str: string): number => {
  const numbers = str.replace(/[^0-9.]/g, '');
  return parseFloat(numbers) || 0;
};

/**
 * Convert price string to number
 */
export const priceToNumber = (priceStr: string): number => {
  return extractNumbers(priceStr);
};

/**
 * Format currency
 */
export const formatCurrency = (
  amount: number,
  currency: string = 'IDR',
  locale: string = 'id-ID'
): string => {
  return new Intl.NumberFormat(locale, {
    style: 'currency',
    currency: currency,
  }).format(amount);
};

/**
 * Capitalize first letter
 */
export const capitalizeFirst = (str: string): string => {
  return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
};

/**
 * Slugify string
 */
export const slugify = (str: string): string => {
  return str
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/(^-|-$)/g, '');
};

/**
 * Truncate string
 */
export const truncate = (str: string, maxLength: number): string => {
  if (str.length <= maxLength) return str;
  return str.substring(0, maxLength - 3) + '...';
};

/**
 * Parse JSON safely
 */
export const safeJsonParse = <T>(jsonString: string, defaultValue: T): T => {
  try {
    return JSON.parse(jsonString) as T;
  } catch {
    return defaultValue;
  }
};

/**
 * Deep clone object
 */
export const deepClone = <T>(obj: T): T => {
  return JSON.parse(JSON.stringify(obj));
};
