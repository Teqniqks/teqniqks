import { describe, expect, test } from 'bun:test';
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildOrganizationSchema,
  buildServiceSchema,
  buildWebSiteSchema,
  escapeXml,
  formatPageTitle,
  safeJsonLd,
  toAbsoluteAssetUrl,
  toCanonicalUrl,
} from './seo';

describe('SEO utilities', () => {
  test('toCanonicalUrl normalizes trailing slashes for GitHub Pages directory URLs', () => {
    expect(toCanonicalUrl('/')).toBe('https://teqniqks.com/');
    expect(toCanonicalUrl('')).toBe('https://teqniqks.com/');
    expect(toCanonicalUrl('/contact')).toBe('https://teqniqks.com/contact/');
    expect(toCanonicalUrl('/contact/')).toBe('https://teqniqks.com/contact/');
    expect(toCanonicalUrl('process/saas-engineering')).toBe(
      'https://teqniqks.com/process/saas-engineering/',
    );
    expect(toCanonicalUrl('/sitemap.xml')).toBe('https://teqniqks.com/sitemap.xml');
  });

  test('toAbsoluteAssetUrl resolves relative assets and preserves absolute URLs', () => {
    expect(toAbsoluteAssetUrl('/og-image.png')).toBe('https://teqniqks.com/og-image.png');
    expect(toAbsoluteAssetUrl('https://teqniqks.com/custom.png')).toBe(
      'https://teqniqks.com/custom.png',
    );
  });

  test('formatPageTitle avoids duplicating the site name', () => {
    expect(formatPageTitle('Contact & Direct Engagement')).toBe(
      'Contact & Direct Engagement / Teqniqks',
    );
    expect(formatPageTitle('Teqniqks · Custom SaaS Platforms')).toBe(
      'Teqniqks · Custom SaaS Platforms',
    );
    expect(formatPageTitle('Custom Raw Title', 'Teqniqks', true)).toBe('Custom Raw Title');
  });

  test('escapeXml escapes all XML special characters', () => {
    expect(escapeXml(`A & B <C> "D" 'E'`)).toBe('A &amp; B &lt;C&gt; &quot;D&quot; &apos;E&apos;');
  });

  test('safeJsonLd prevents inline script tag breakout', () => {
    expect(safeJsonLd({ note: '</script><script>alert(1)</script>' })).not.toContain('</script>');
  });

  test('Organization and WebSite schemas expose brand alternateName variants and global scope', () => {
    const org = buildOrganizationSchema();
    const site = buildWebSiteSchema();

    expect(org['@type']).toBe('Organization');
    expect(org.areaServed).toBe('Worldwide');
    expect(org.alternateName).toEqual(
      expect.arrayContaining(['Teqniqs', 'Techniks', 'Techniques']),
    );
    expect(org.sameAs).toEqual([
      'https://www.linkedin.com/company/teqniqks',
      'https://www.instagram.com/teqniqks',
      'https://www.facebook.com/profile.php?id=61573570815241',
    ]);
    expect(site['@type']).toBe('WebSite');
    expect(site.alternateName).toEqual(
      expect.arrayContaining(['Teqniqs', 'Techniks', 'Techniques']),
    );
  });

  test('Breadcrumb, Article, and Service schemas build valid Schema.org nodes', () => {
    const crumbs = buildBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Engineering', path: '/process' },
    ]);
    expect(crumbs['@type']).toBe('BreadcrumbList');

    const article = buildArticleSchema({
      title: 'Zero-Cookie Systems',
      description: 'Privacy-first web engineering',
      canonicalPath: '/process/zero-cookie-architecture',
      publishedDate: new Date('2026-11-20T00:00:00.000Z'),
      tags: ['Privacy', 'Architecture'],
      type: 'doc',
      readingTimeMinutes: 4,
    });
    expect(article['@type']).toBe('TechArticle');
    expect(article.timeRequired).toBe('PT4M');

    const service = buildServiceSchema({
      name: 'SaaS & Web Engineering',
      serviceType: 'Custom SaaS Development',
      description: 'Custom SaaS platforms',
      canonicalPath: '/process',
    });
    expect(service['@type']).toBe('Service');
    expect(service.areaServed).toBe('Worldwide');
  });
});
