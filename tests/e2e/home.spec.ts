import { expect, test } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Home page core flows', () => {
  test('renders key SaaS sections without runtime page errors @smoke', async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (err) => pageErrors.push(err));

    const home = new HomePage(page);
    await home.goto();

    await expect(page).toHaveTitle('Teqniqks · SaaS & Web Platform / Teqniqks');
    await expect(page.getByRole('heading', { name: /SaaS platforms and websites/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Start a Project/i })).toBeVisible();

    await expect(home.mainContent).toContainText('Sub-second');
    await expect(home.mainContent).toContainText('Privacy-first');
    await expect(home.mainContent).not.toContainText('JP3N');
    await expect(home.mainContent).not.toContainText('IN-HOUSE SOFTWARE & DESIGN PLATFORM');

    expect(pageErrors).toEqual([]);
  });
});
