import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { escapeXml, toCanonicalUrl } from '../utils/seo';

interface SitemapEntry {
  loc: string;
  lastmod?: string;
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
  { path: '/themes', changefreq: 'monthly', priority: '0.8' },
  { path: '/motion', changefreq: 'monthly', priority: '0.8' },
  { path: '/journey', changefreq: 'monthly', priority: '0.8' },
  { path: '/journal', changefreq: 'weekly', priority: '0.8' },
  { path: '/contact', changefreq: 'monthly', priority: '0.8' },
  { path: '/privacy', changefreq: 'yearly', priority: '0.4' },
];

export const GET: APIRoute = async () => {
  const journalEntries = await getCollection('journal');
  journalEntries.sort((a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime());

  const latestJournalDate = journalEntries[0]?.data.publishedDate.toISOString().split('T')[0];

  const entries: SitemapEntry[] = [
    ...STATIC_ROUTES.map((route) => ({
      loc: toCanonicalUrl(route.path),
      lastmod: route.path === '/journal' ? latestJournalDate : undefined,
      changefreq: route.changefreq,
      priority: route.priority,
    })),
    ...journalEntries.map((entry) => ({
      loc: toCanonicalUrl(`/journal/${entry.id}`),
      lastmod: entry.data.publishedDate.toISOString().split('T')[0],
      changefreq: 'monthly' as const,
      priority: '0.7',
    })),
  ];

  const urlsXml = entries
    .map((entry) => {
      const lines = [`  <url>`, `    <loc>${escapeXml(entry.loc)}</loc>`];
      if (entry.lastmod) {
        lines.push(`    <lastmod>${entry.lastmod}</lastmod>`);
      }
      lines.push(`    <changefreq>${entry.changefreq}</changefreq>`);
      lines.push(`    <priority>${entry.priority}</priority>`);
      lines.push(`  </url>`);
      return lines.join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/xml; charset=utf-8',
    },
  });
};
