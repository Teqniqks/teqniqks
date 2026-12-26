import { expect, type Locator, type Page } from '@playwright/test';

export class HomePage {
  readonly page: Page;
  readonly screenLoader: Locator;
  readonly mainContent: Locator;
  readonly skipLink: Locator;
  readonly mobileToggle: Locator;
  readonly mobileDrawer: Locator;
  readonly copyEmailBtn: Locator;
  readonly copyFeedback: Locator;

  constructor(page: Page) {
    this.page = page;
    this.screenLoader = page.locator('#teqniqksScreenLoader');
    this.mainContent = page.locator('#main-content');
    this.skipLink = page.getByRole('link', { name: 'Skip to main content' });
    this.mobileToggle = page.getByRole('button', { name: 'Toggle navigation menu' });
    this.mobileDrawer = page.locator('#mobileDrawer');
    this.copyEmailBtn = page.locator('#copyEmailTrigger');
    this.copyFeedback = page.locator('#copyFeedback');
  }

  async goto(): Promise<void> {
    await this.page.goto('/');
    await expect(this.screenLoader).toBeHidden();
    await expect(this.mainContent).toBeVisible();
  }

  async openMobileMenu(): Promise<void> {
    await expect(this.mobileToggle).toBeVisible();
    await this.mobileToggle.click();
    await expect(this.mobileToggle).toHaveAttribute('aria-expanded', 'true');
    await expect(this.mobileDrawer).toBeVisible();
  }

  async closeMobileMenu(): Promise<void> {
    await this.mobileToggle.click();
    await expect(this.mobileToggle).toHaveAttribute('aria-expanded', 'false');
    await expect(this.mobileDrawer).toBeHidden();
  }
}
