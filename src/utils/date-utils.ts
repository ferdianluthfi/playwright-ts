import { Page } from '@playwright/test';

/**
 * Date utility functions for test automation
 */

/**
 * Format date to YYYY-MM-DD
 */
export const formatDate = (date: Date): string => {
  return date.toISOString().split('T')[0];
};

/**
 * Get today's date formatted
 */
export const getToday = (): string => {
  return formatDate(new Date());
};

/**
 * Get date N days from now
 */
export const getFutureDate = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() + days);
  return formatDate(date);
};

/**
 * Get date N days ago
 */
export const getPastDate = (days: number): string => {
  const date = new Date();
  date.setDate(date.getDate() - days);
  return formatDate(date);
};

/**
 * Get the first day of next month
 */
export const getFirstDayOfNextMonth = (): string => {
  const date = new Date();
  date.setMonth(date.getMonth() + 1);
  date.setDate(1);
  return formatDate(date);
};

/**
 * Get random date between two dates
 */
export const getRandomDateBetween = (startDate: Date, endDate: Date): string => {
  const start = startDate.getTime();
  const end = endDate.getTime();
  const randomTime = start + Math.random() * (end - start);
  return formatDate(new Date(randomTime));
};

/**
 * Check if date is in the future
 */
export const isFutureDate = (dateStr: string): boolean => {
  const date = new Date(dateStr);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return date >= today;
};

/**
 * Format date for display (e.g., "January 15, 2026")
 */
export const formatDateForDisplay = (dateStr: string): string => {
  const date = new Date(dateStr);
  return date.toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });
};
