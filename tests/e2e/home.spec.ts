import { expect, test } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Home page core flows', () => {
  test('renders key SaaS sections without runtime page errors @smoke', async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (err) => pageErrors.push(err));

    const home = new HomePage(page);
    await home.goto();

    await expect(page).toHaveTitle('Software & Design Platform / Teqniqks');
    await expect(
      page.getByRole('heading', { name: /Production software and brand systems/i }),
    ).toBeVisible();
    await expect(page.getByRole('heading', { name: /Everything you need to ship/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Selected software & tooling/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Start a Project Inquiry' })).toBeVisible();

    await expect(home.mainContent).toContainText('Teqniqks');
    await expect(home.mainContent).not.toContainText('JP3N');
    await expect(home.mainContent).not.toContainText('IN-HOUSE SOFTWARE & DESIGN PLATFORM');

    expect(pageErrors).toEqual([]);
  });

  test('switches workspace tabs and segmented capability tracks @regression', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const slaTab = page.locator('[data-wb-tab="sla"]');
    await slaTab.click();
    await expect(slaTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-wb-panel="sla"]')).toBeVisible();

    const designTrackTab = page.locator('[data-cap-track="design"]');
    await designTrackTab.scrollIntoViewIfNeeded();
    await designTrackTab.click();
    await expect(designTrackTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-cap-track-panel="design"]')).toBeVisible();
  });

  test('switches production case studies in CaseStudySwitcher @regression', async ({ page }) => {
    const home = new HomePage(page);
    await home.goto();

    const contexaTab = page.locator('[data-case-tab="contexaforge"]');
    await contexaTab.scrollIntoViewIfNeeded();
    await contexaTab.click();
    await expect(contexaTab).toHaveAttribute('aria-selected', 'true');
    await expect(page.locator('[data-case-panel="contexaforge"]')).toBeVisible();
  });
});
