import type { APIRoute } from 'astro';
import { renderLocaleSitemapXml } from '../utils/sitemap';

export const GET: APIRoute = async () => {
  const xml = await renderLocaleSitemapXml('hinglish');
  return new Response(xml, {
    headers: { 'Content-Type': 'application/xml; charset=utf-8' },
  });
};
