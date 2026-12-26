import { expect, test } from '@playwright/test';
import { HomePage } from './pages/HomePage';

const ROUTES: Array<{ path: string; expectedTitle: string }> = [
  { path: '/', expectedTitle: 'Teqniqks · SaaS & Web Platform / Teqniqks' },
  { path: '/process', expectedTitle: 'SaaS & Web Engineering / Teqniqks' },
  { path: '/themes', expectedTitle: 'Brand & Design Systems / Teqniqks' },
  { path: '/motion', expectedTitle: 'Product Motion & Launch Reels / Teqniqks' },
  { path: '/journal', expectedTitle: 'Journal & Technical Docs / Teqniqks' },
  { path: '/journey', expectedTitle: 'About Teqniqks / Teqniqks' },
  { path: '/contact', expectedTitle: 'Contact & Direct Engagement / Teqniqks' },
  { path: '/privacy', expectedTitle: 'Privacy & Data Architecture / Teqniqks' },
];

test.describe('Site navigation and route integrity', () => {
  test('serves all primary routes cleanly with expected titles @smoke', async ({ page }) => {
    for (const route of ROUTES) {
      const response = await page.goto(route.path);
      expect(response?.status(), `Unexpected status for ${route.path}`).toBeLessThan(400);
      await expect(page.locator('#teqniqksScreenLoader')).toBeHidden();
      await expect(page).toHaveTitle(route.expectedTitle);
      await expect(page.locator('#main-content')).toBeVisible();
    }
  });

  test('toggles mobile navigation drawer on mobile viewports @regression', async ({
    page,
    isMobile,
  }) => {
    test.skip(!isMobile, 'Mobile drawer toggle is only visible on mobile viewports');

    const home = new HomePage(page);
    await home.goto();

    await home.openMobileMenu();
    await expect(
      home.mobileDrawer.getByRole('link', { name: 'Solutions', exact: true }),
    ).toBeVisible();
    await home.closeMobileMenu();
  });
});
