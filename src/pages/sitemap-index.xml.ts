import type { APIRoute } from 'astro';
import { siteConfig } from '../data/siteConfig';

export const GET: APIRoute = () => {
  const sitemaps = ['sitemap-en.xml', 'sitemap-hi.xml', 'sitemap-hinglish.xml'];
  const entries = sitemaps
    .map((file) => `  <sitemap>\n    <loc>${siteConfig.siteUrl}/${file}</loc>\n  </sitemap>`)
    .join('\n');

  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</sitemapindex>\n`;

  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
