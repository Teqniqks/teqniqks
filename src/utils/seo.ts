import { siteConfig } from '../config/site';

export interface BreadcrumbItem {
  name: string;
  path: string;
}

export interface ArticleSchemaInput {
  title: string;
  description: string;
  canonicalPath: string;
  publishedDate: Date;
  modifiedDate?: Date;
  tags: string[];
  type: 'essay' | 'doc';
  readingTimeMinutes?: number;
}

export interface ServiceSchemaInput {
  name: string;
  description: string;
  canonicalPath: string;
  serviceType: string;
}

const DEFAULT_SITE_URL = siteConfig.url.replace(/\/+$/, '');

/**
 * Normalize a site-relative path into an absolute canonical URL with a
 * trailing slash so canonicals, Open Graph URLs, JSON-LD IDs, and sitemap
 * entries match GitHub Pages' served directory URLs.
 */
export function toCanonicalUrl(path: string, siteUrl: string = DEFAULT_SITE_URL): string {
  const base = siteUrl.replace(/\/+$/, '');
  const trimmed = path.trim();
  if (!trimmed || trimmed === '/') {
    return `${base}/`;
  }

  const normalizedPath = trimmed.startsWith('/') ? trimmed : `/${trimmed}`;
  const url = new URL(normalizedPath, `${base}/`);
  if (!url.pathname.endsWith('/') && !/\.[a-z0-9]+$/i.test(url.pathname)) {
    url.pathname = `${url.pathname}/`;
  }
  return url.toString();
}

/**
 * Resolve an asset path (such as /og-image.png) into an absolute URL.
 */
export function toAbsoluteAssetUrl(path: string, siteUrl: string = DEFAULT_SITE_URL): string {
  if (/^https?:\/\//i.test(path)) {
    return path;
  }
  const base = siteUrl.replace(/\/+$/, '');
  const normalized = path.startsWith('/') ? path : `/${path}`;
  return new URL(normalized, `${base}/`).toString();
}

/**
 * Format document <title> without duplicating the brand name when the title
 * already includes it or when `rawTitle` is explicitly set.
 */
export function formatPageTitle(
  title: string,
  siteName: string = siteConfig.name,
  rawTitle = false,
): string {
  const cleanTitle = title.trim();
  if (rawTitle) {
    return cleanTitle;
  }
  if (cleanTitle.toLowerCase().includes(siteName.toLowerCase())) {
    return cleanTitle;
  }
  return `${cleanTitle} / ${siteName}`;
}

/**
 * Escape text safely for XML documents (sitemap.xml, rss.xml).
 */
export function escapeXml(value: string): string {
  return value
    .replaceAll('&', '&amp;')
    .replaceAll('<', '&lt;')
    .replaceAll('>', '&gt;')
    .replaceAll('"', '&quot;')
    .replaceAll("'", '&apos;');
}

/**
 * Serialize JSON-LD safely for inline <script type="application/ld+json"> tags.
 */
export function safeJsonLd(data: unknown): string {
  return JSON.stringify(data).replaceAll('<', '\\u003c');
}

export function buildOrganizationSchema(): Record<string, unknown> {
  const sameAs = [
    siteConfig.contact.github,
    siteConfig.contact.linkedin,
    siteConfig.contact.instagram,
    siteConfig.contact.facebook,
  ].filter((entry): entry is string => Boolean(entry && entry.trim()));

  return {
    '@type': 'Organization',
    '@id': `${DEFAULT_SITE_URL}/#organization`,
    name: siteConfig.name,
    alternateName: siteConfig.seo.alternateNames,
    url: toCanonicalUrl('/'),
    description: siteConfig.seo.defaultDescription,
    logo: {
      '@type': 'ImageObject',
      url: toAbsoluteAssetUrl(siteConfig.seo.logoPng),
      width: 512,
      height: 512,
    },
    image: toAbsoluteAssetUrl(siteConfig.seo.ogImage),
    email: siteConfig.contact.email,
    telephone: siteConfig.contact.phone.replace(/\s+/g, '').replace(/^\+940/, '+94'),
    areaServed: siteConfig.seo.areaServed,
    knowsAbout: siteConfig.seo.knowsAbout,
    contactPoint: [
      {
        '@type': 'ContactPoint',
        contactType: 'sales',
        email: siteConfig.contact.email,
        telephone: siteConfig.contact.phone.replace(/\s+/g, '').replace(/^\+940/, '+94'),
        areaServed: siteConfig.seo.areaServed,
        availableLanguage: ['English'],
      },
    ],
    ...(sameAs.length > 0 ? { sameAs } : {}),
  };
}

export function buildWebSiteSchema(): Record<string, unknown> {
  return {
    '@type': 'WebSite',
    '@id': `${DEFAULT_SITE_URL}/#website`,
    url: toCanonicalUrl('/'),
    name: siteConfig.name,
    alternateName: siteConfig.seo.alternateNames,
    description: siteConfig.seo.defaultDescription,
    inLanguage: 'en',
    publisher: {
      '@id': `${DEFAULT_SITE_URL}/#organization`,
    },
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: toCanonicalUrl(item.path),
    })),
  };
}

export function buildArticleSchema(input: ArticleSchemaInput): Record<string, unknown> {
  const url = toCanonicalUrl(input.canonicalPath);
  return {
    '@type': input.type === 'doc' ? 'TechArticle' : 'BlogPosting',
    '@id': `${url}#article`,
    mainEntityOfPage: {
      '@type': 'WebPage',
      '@id': url,
    },
    headline: input.title,
    description: input.description,
    image: toAbsoluteAssetUrl(siteConfig.seo.ogImage),
    datePublished: input.publishedDate.toISOString(),
    dateModified: (input.modifiedDate ?? input.publishedDate).toISOString(),
    inLanguage: 'en',
    keywords: input.tags.join(', '),
    author: {
      '@id': `${DEFAULT_SITE_URL}/#organization`,
    },
    publisher: {
      '@id': `${DEFAULT_SITE_URL}/#organization`,
    },
    ...(input.readingTimeMinutes ? { timeRequired: `PT${input.readingTimeMinutes}M` } : {}),
  };
}

export function buildServiceSchema(input: ServiceSchemaInput): Record<string, unknown> {
  const url = toCanonicalUrl(input.canonicalPath);
  return {
    '@type': 'Service',
    '@id': `${url}#service`,
    name: input.name,
    serviceType: input.serviceType,
    description: input.description,
    url,
    areaServed: siteConfig.seo.areaServed,
    provider: {
      '@id': `${DEFAULT_SITE_URL}/#organization`,
    },
  };
}
