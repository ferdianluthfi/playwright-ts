import { Page, Locator, expect } from '@playwright/test';
import { BasePage } from './BasePage';

/**
 * HomePage - Page Object for the Flight Search Home Page
 * Contains all locators and actions for the home page
 */
export class HomePage extends BasePage {
  // Locators
  readonly pageTitle: Locator;
  readonly pageSubtitle: Locator;
  readonly originInput: Locator;
  readonly destinationInput: Locator;
  readonly dateInput: Locator;
  readonly searchButton: Locator;
  readonly homeLink: Locator;
  readonly searchLink: Locator;
  readonly activeLink: Locator;
  readonly historyLink: Locator;
  readonly originDropdown: Locator;
  readonly destinationDropdown: Locator;
  readonly originOptions: Locator;
  readonly destinationOptions: Locator;

  constructor(page: Page) {
    super(page);

    // Page elements - Using text-based selectors for better stability
    this.pageTitle = page.getByRole('heading', { name: /find your next flight/i });
    this.pageSubtitle = page.getByText(/search hundreds of routes/i);
    
    // Form elements - Using label text or surrounding text
    // The website appears to use custom dropdown components, not standard inputs
    this.originInput = page.getByText('Origin').locator('..').locator('input').or(
      page.locator('input').first()
    ).or(page.getByRole('combobox').first());
    
    this.destinationInput = page.getByText('Destination').locator('..').locator('input').or(
      page.locator('input').nth(1)
    ).or(page.getByRole('combobox').nth(1));
    
    this.dateInput = page.getByText('Date').locator('..').locator('input').or(
      page.locator('input[type="date"]')
    ).or(page.getByRole('textbox').last());
    
    this.searchButton = page.getByRole('button', { name: /search flights/i });

    // Navigation links - using exact text matching and forcing click to handle overlays
    this.homeLink = page.getByRole('link', { name: 'Home' });
    this.searchLink = page.getByRole('link', { name: 'Search' });
    this.activeLink = page.getByRole('link', { name: 'Active' });
    this.historyLink = page.getByRole('link', { name: 'History' });

    // Dropdown elements for autocomplete
    this.originDropdown = page.locator('[data-testid="origin-dropdown"]').or(page.locator('.origin-dropdown'));
    this.destinationDropdown = page.locator('[data-testid="destination-dropdown"]').or(page.locator('.destination-dropdown'));
    this.originOptions = page.locator('[data-testid="origin-option"]').or(page.locator('.origin-option'));
    this.destinationOptions = page.locator('[data-testid="destination-option"]').or(page.locator('.destination-option'));
  }

  /**
   * Navigate to home page
   */
  async goto(): Promise<void> {
    await this.navigate('/');
    await this.waitForPageLoad();
  }

  /**
   * Verify home page is loaded
   */
  async verifyPageLoaded(): Promise<void> {
    await expect(this.pageTitle).toBeVisible();
    await expect(this.searchButton).toBeVisible();
  }

  /**
   * Enter origin location
   */
  async enterOrigin(origin: string): Promise<void> {
    await this.originInput.click();
    await this.originInput.fill(origin);
    // Wait for potential autocomplete
    await this.page.waitForTimeout(500);
  }

  /**
   * Enter destination location
   */
  async enterDestination(destination: string): Promise<void> {
    await this.destinationInput.click();
    await this.destinationInput.fill(destination);
    // Wait for potential autocomplete
    await this.page.waitForTimeout(500);
  }

  /**
   * Enter flight date
   */
  async enterDate(date: string): Promise<void> {
    await this.dateInput.click();
    await this.dateInput.fill(date);
  }

  /**
   * Click search button
   */
  async clickSearch(): Promise<void> {
    await this.searchButton.click();
  }

  /**
   * Perform complete flight search
   */
  async searchFlights(origin: string, destination: string, date: string): Promise<void> {
    await this.enterOrigin(origin);
    await this.enterDestination(destination);
    await this.enterDate(date);
    await this.clickSearch();
  }

  /**
   * Select origin from dropdown
   */
  async selectOriginFromDropdown(originText: string): Promise<void> {
    await this.originInput.click();
    await this.page.getByText(originText, { exact: false }).first().click();
  }

  /**
   * Select destination from dropdown
   */
  async selectDestinationFromDropdown(destinationText: string): Promise<void> {
    await this.destinationInput.click();
    await this.page.getByText(destinationText, { exact: false }).first().click();
  }

  /**
   * Get origin input value
   */
  async getOriginValue(): Promise<string> {
    return await this.originInput.inputValue();
  }

  /**
   * Get destination input value
   */
  async getDestinationValue(): Promise<string> {
    return await this.destinationInput.inputValue();
  }

  /**
   * Get date input value
   */
  async getDateValue(): Promise<string> {
    return await this.dateInput.inputValue();
  }

  /**
   * Verify search button is enabled
   */
  async verifySearchButtonEnabled(): Promise<void> {
    await expect(this.searchButton).toBeEnabled();
  }

  /**
   * Verify search button is disabled
   */
  async verifySearchButtonDisabled(): Promise<void> {
    await expect(this.searchButton).toBeDisabled();
  }

  /**
   * Navigate to Search page
   */
  async goToSearchPage(): Promise<void> {
    await this.searchLink.click();
    await this.waitForPageLoad();
  }

  /**
   * Navigate to Active page
   */
  async goToActivePage(): Promise<void> {
    await this.activeLink.click();
    await this.waitForPageLoad();
  }

  /**
   * Navigate to History page
   */
  async goToHistoryPage(): Promise<void> {
    await this.historyLink.click();
    await this.waitForPageLoad();
  }

  /**
   * Verify all navigation links are visible
   */
  async verifyNavigationLinksVisible(): Promise<void> {
    await expect(this.homeLink).toBeVisible();
    await expect(this.searchLink).toBeVisible();
    await expect(this.activeLink).toBeVisible();
    await expect(this.historyLink).toBeVisible();
  }

  /**
   * Clear all search fields
   */
  async clearAllFields(): Promise<void> {
    await this.originInput.clear();
    await this.destinationInput.clear();
    await this.dateInput.clear();
  }

  /**
   * Verify form validation error
   */
  async verifyValidationError(expectedError: string): Promise<void> {
    const errorMessage = this.page.getByText(expectedError);
    await expect(errorMessage).toBeVisible();
  }

  /**
   * Get page heading text
   */
  async getPageHeadingText(): Promise<string | null> {
    return await this.pageTitle.textContent();
  }

  /**
   * Verify page subtitle
   */
  async verifyPageSubtitle(): Promise<void> {
    await expect(this.pageSubtitle).toBeVisible();
  }
}
