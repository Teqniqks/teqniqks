import type { APIRoute } from 'astro';
import { escapeXml, toCanonicalUrl } from '../utils/seo';

interface SitemapEntry {
  loc: string;
  changefreq: 'weekly' | 'monthly' | 'yearly';
  priority: string;
}

const STATIC_ROUTES: Array<{
  path: string;
  changefreq: SitemapEntry['changefreq'];
  priority: string;
}> = [
  { path: '/', changefreq: 'weekly', priority: '1.0' },
  { path: '/process', changefreq: 'monthly', priority: '0.9' },
  { path: '/journey', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.4' },
];

export const GET: APIRoute = async () => {
  const entries: SitemapEntry[] = STATIC_ROUTES.map((route) => ({
    loc: toCanonicalUrl(route.path),
    changefreq: route.changefreq,
    priority: route.priority,
  }));

  const urlsXml = entries
    .map(
      (entry) =>
        `  <url>\n    <loc>${escapeXml(entry.loc)}</loc>\n    <changefreq>${entry.changefreq}</changefreq>\n    <priority>${entry.priority}</priority>\n  </url>`,
    )
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
