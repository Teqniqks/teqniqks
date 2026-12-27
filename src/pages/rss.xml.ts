import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { siteConfig } from '../config/site';
import { escapeXml, toCanonicalUrl } from '../utils/seo';

export const GET: APIRoute = async () => {
  const journalEntries = await getCollection('journal');
  journalEntries.sort((a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime());

  const channelLink = toCanonicalUrl('/journal');
  const feedUrl = `${siteConfig.url.replace(/\/+$/, '')}/rss.xml`;
  const lastBuildDate = (journalEntries[0]?.data.publishedDate ?? new Date()).toUTCString();

  const itemsXml = journalEntries
    .map((entry) => {
      const itemLink = toCanonicalUrl(`/journal/${entry.id}`);
      const categoriesXml = entry.data.tags
        .map((tag) => `      <category>${escapeXml(tag)}</category>`)
        .join('\n');

      return [
        '    <item>',
        `      <title>${escapeXml(entry.data.title)}</title>`,
        `      <link>${escapeXml(itemLink)}</link>`,
        `      <guid isPermaLink="true">${escapeXml(itemLink)}</guid>`,
        `      <pubDate>${entry.data.publishedDate.toUTCString()}</pubDate>`,
        `      <description>${escapeXml(entry.data.description)}</description>`,
        categoriesXml,
        '    </item>',
      ]
        .filter(Boolean)
        .join('\n');
    })
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(`${siteConfig.name} Journal`)}</title>
    <description>${escapeXml('Engineering reflections, architectural docs, and craft essays by Teqniqks.')}</description>
    <link>${escapeXml(channelLink)}</link>
    <atom:link href="${escapeXml(feedUrl)}" rel="self" type="application/rss+xml" />
    <language>en-us</language>
    <lastBuildDate>${lastBuildDate}</lastBuildDate>
${itemsXml}
  </channel>
</rss>
`;

  return new Response(xml, {
    headers: {
      'Content-Type': 'application/rss+xml; charset=utf-8',
    },
  });
};
