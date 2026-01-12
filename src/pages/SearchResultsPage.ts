import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * SearchResultsPage - Page Object for Flight Search Results
 */
export class SearchResultsPage extends BasePage {
  // Locators
  readonly searchResultsContainer: Locator;
  readonly flightCards: Locator;
  readonly flightOrigin: Locator;
  readonly flightDestination: Locator;
  readonly flightDate: Locator;
  readonly flightPrice: Locator;
  readonly flightDuration: Locator;
  readonly selectFlightButton: Locator;
  readonly noResultsMessage: Locator;
  readonly loadingSpinner: Locator;
  readonly filterSection: Locator;
  readonly sortDropdown: Locator;
  readonly priceFilter: Locator;
  readonly backButton: Locator;
  readonly modifySearchButton: Locator;

  constructor(page: Page) {
    super(page);

    // Search results elements
    this.searchResultsContainer = page.locator('[data-testid="search-results"]').or(page.locator('.search-results'));
    this.flightCards = page.locator('[data-testid="flight-card"]').or(page.locator('.flight-card'));
    this.flightOrigin = page.locator('[data-testid="flight-origin"]').or(page.locator('.flight-origin'));
    this.flightDestination = page.locator('[data-testid="flight-destination"]').or(page.locator('.flight-destination'));
    this.flightDate = page.locator('[data-testid="flight-date"]').or(page.locator('.flight-date'));
    this.flightPrice = page.locator('[data-testid="flight-price"]').or(page.locator('.flight-price'));
    this.flightDuration = page.locator('[data-testid="flight-duration"]').or(page.locator('.flight-duration'));
    this.selectFlightButton = page.getByRole('button', { name: /select|book|choose/i });
    this.noResultsMessage = page.getByText(/no flights found|no results/i);
    this.loadingSpinner = page.locator('[data-testid="loading"]').or(page.locator('.loading'));

    // Filter and sort elements
    this.filterSection = page.locator('[data-testid="filters"]').or(page.locator('.filters'));
    this.sortDropdown = page.locator('[data-testid="sort-dropdown"]').or(page.locator('select[name="sort"]'));
    this.priceFilter = page.locator('[data-testid="price-filter"]').or(page.locator('.price-filter'));

    // Navigation elements
    this.backButton = page.getByRole('button', { name: /back/i }).or(page.locator('[data-testid="back-button"]'));
    this.modifySearchButton = page.getByRole('button', { name: /modify search/i });
  }

  /**
   * Wait for search results to load
   */
  async waitForResults(): Promise<void> {
    // Wait for loading to complete
    await this.page.waitForLoadState('networkidle');
    await this.page.waitForTimeout(1000); // Additional wait for dynamic content
  }

  /**
   * Verify search results are displayed
   */
  async verifyResultsDisplayed(): Promise<void> {
    await expect(this.searchResultsContainer.or(this.flightCards.first())).toBeVisible();
  }

  /**
   * Get number of flight results
   */
  async getResultCount(): Promise<number> {
    return await this.flightCards.count();
  }

  /**
   * Select flight by index (0-based)
   */
  async selectFlightByIndex(index: number): Promise<void> {
    const flightCard = this.flightCards.nth(index);
    await flightCard.locator(this.selectFlightButton).click();
  }

  /**
   * Get flight details by index
   */
  async getFlightDetails(index: number): Promise<{
    origin: string | null;
    destination: string | null;
    date: string | null;
    price: string | null;
    duration: string | null;
  }> {
    const flightCard = this.flightCards.nth(index);
    
    return {
      origin: await flightCard.locator(this.flightOrigin).textContent(),
      destination: await flightCard.locator(this.flightDestination).textContent(),
      date: await flightCard.locator(this.flightDate).textContent(),
      price: await flightCard.locator(this.flightPrice).textContent(),
      duration: await flightCard.locator(this.flightDuration).textContent(),
    };
  }

  /**
   * Verify no results message
   */
  async verifyNoResults(): Promise<void> {
    await expect(this.noResultsMessage).toBeVisible();
  }

  /**
   * Sort results by option
   */
  async sortResultsBy(option: string): Promise<void> {
    await this.sortDropdown.selectOption(option);
    await this.waitForResults();
  }

  /**
   * Apply price filter
   */
  async applyPriceFilter(minPrice: number, maxPrice: number): Promise<void> {
    // Implementation depends on the actual filter UI
    await this.priceFilter.click();
    // Add specific filter interactions based on UI
    await this.waitForResults();
  }

  /**
   * Click back button
   */
  async goBack(): Promise<void> {
    await this.backButton.click();
    await this.waitForPageLoad();
  }

  /**
   * Click modify search
   */
  async modifySearch(): Promise<void> {
    await this.modifySearchButton.click();
    await this.waitForPageLoad();
  }

  /**
   * Get all flight prices
   */
  async getAllPrices(): Promise<string[]> {
    return await this.flightPrice.allTextContents();
  }

  /**
   * Verify flights are sorted by price (ascending)
   */
  async verifyPriceSortedAscending(): Promise<boolean> {
    const prices = await this.getAllPrices();
    const numericPrices = prices.map(p => parseFloat(p.replace(/[^0-9.]/g, '')));
    
    for (let i = 1; i < numericPrices.length; i++) {
      if (numericPrices[i] < numericPrices[i - 1]) {
        return false;
      }
    }
    return true;
  }

  /**
   * Select cheapest flight
   */
  async selectCheapestFlight(): Promise<void> {
    await this.sortResultsBy('price-asc');
    await this.selectFlightByIndex(0);
  }

  /**
   * Get first available flight and select it
   */
  async selectFirstAvailableFlight(): Promise<void> {
    await this.selectFlightByIndex(0);
  }
}
