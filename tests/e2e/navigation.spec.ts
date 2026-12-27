import { expect, test } from '@playwright/test';
import { HomePage } from './pages/HomePage';

const ROUTES: Array<{ path: string; expectedTitle: string; expectedCanonical: string }> = [
  {
    path: '/',
    expectedTitle: 'Teqniqks · Custom SaaS Platforms & High-Speed Web Engineering',
    expectedCanonical: 'https://teqniqks.com/',
  },
  {
    path: '/process',
    expectedTitle: 'SaaS & Web Engineering / Teqniqks',
    expectedCanonical: 'https://teqniqks.com/process/',
  },
  {
    path: '/themes',
    expectedTitle: 'Brand & Design Systems / Teqniqks',
    expectedCanonical: 'https://teqniqks.com/themes/',
  },
  {
    path: '/motion',
    expectedTitle: 'Product Motion & Launch Reels / Teqniqks',
    expectedCanonical: 'https://teqniqks.com/motion/',
  },
  {
    path: '/journal',
    expectedTitle: 'Journal & Technical Docs / Teqniqks',
    expectedCanonical: 'https://teqniqks.com/journal/',
  },
  {
    path: '/journey',
    expectedTitle: 'About Us / Teqniqks',
    expectedCanonical: 'https://teqniqks.com/journey/',
  },
  {
    path: '/contact',
    expectedTitle: 'Contact & Direct Engagement / Teqniqks',
    expectedCanonical: 'https://teqniqks.com/contact/',
  },
  {
    path: '/privacy',
    expectedTitle: 'Privacy & Data Architecture / Teqniqks',
    expectedCanonical: 'https://teqniqks.com/privacy/',
  },
];

test.describe('Site navigation and route integrity', () => {
  test('serves all primary routes cleanly with expected titles and SEO tags @smoke', async ({
    page,
  }) => {
    for (const route of ROUTES) {
      const response = await page.goto(route.path);
      expect(response?.status(), `Unexpected status for ${route.path}`).toBeLessThan(400);
      await expect(page.locator('#teqniqksScreenLoader')).toBeHidden();
      await expect(page).toHaveTitle(route.expectedTitle);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute(
        'href',
        route.expectedCanonical,
      );
      await expect(page.locator('script[type="application/ld+json"]')).toHaveCount(1);
      await expect(page.locator('#main-content')).toBeVisible();
    }
  });

  test('serves robots.txt, sitemap.xml, rss.xml, and noindex 404 page @smoke', async ({
    page,
    request,
  }) => {
    const robots = await request.get('/robots.txt');
    expect(robots.status()).toBe(200);
    expect(await robots.text()).toContain('Sitemap: https://teqniqks.com/sitemap.xml');

    const sitemap = await request.get('/sitemap.xml');
    expect(sitemap.status()).toBe(200);
    const sitemapXml = await sitemap.text();
    expect(sitemapXml).toContain('<loc>https://teqniqks.com/</loc>');
    expect(sitemapXml).toContain('<loc>https://teqniqks.com/journal/why-flat-colors-win/</loc>');

    const rss = await request.get('/rss.xml');
    expect(rss.status()).toBe(200);
    expect(await rss.text()).toContain('<rss version="2.0"');

    await page.goto('/404');
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute('content', 'noindex, follow');
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(0);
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
