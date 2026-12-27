import { expect, test } from '@playwright/test';
import { HomePage } from './pages/HomePage';

test.describe('Home page core flows', () => {
  test('renders key SaaS sections without runtime page errors @smoke', async ({ page }) => {
    const pageErrors: Error[] = [];
    page.on('pageerror', (err) => pageErrors.push(err));

    const home = new HomePage(page);
    await home.goto();

    await expect(page).toHaveTitle('Teqniqks · Custom SaaS Platforms & High-Speed Web Engineering');
    await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
      'href',
      'https://teqniqks.com/',
    );
    await expect(page.locator('meta[property="og:image"]')).toHaveAttribute(
      'content',
      'https://teqniqks.com/og-image.png',
    );
    const jsonLdRaw = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLdRaw).toBeTruthy();
    const parsedLd = JSON.parse(jsonLdRaw!);
    const orgNode = parsedLd['@graph']?.find(
      (node: Record<string, unknown>) => node['@type'] === 'Organization',
    );
    expect(orgNode?.areaServed).toBe('Worldwide');
    expect(orgNode?.alternateName).toEqual(
      expect.arrayContaining(['Teqniqs', 'Techniks', 'Techniques']),
    );
    await expect(page.getByRole('heading', { name: /SaaS platforms and websites/i })).toBeVisible();
    await expect(page.getByRole('heading', { name: /Start a Project/i })).toBeVisible();

    await expect(home.mainContent).toContainText('Sub-second');
    await expect(home.mainContent).toContainText('Privacy-first');
    await expect(home.mainContent).not.toContainText('JP3N');
    await expect(home.mainContent).not.toContainText('IN-HOUSE SOFTWARE & DESIGN PLATFORM');

    expect(pageErrors).toEqual([]);
  });
});
