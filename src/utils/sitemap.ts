import { getCollection } from 'astro:content';
import { siteConfig, type Locale } from '../data/siteConfig';
import { STATIC_ROUTES, getLocalityRoute, getPropertyRoute } from './routes';
import {
  getAllProperties,
  getPublishedPropertiesForLocale,
  isLocalityIndexable,
} from './catalog';

export async function renderLocaleSitemapXml(locale: Locale): Promise<string> {
  const urls = new Set<string>();

  if (locale === 'en') {
    urls.add(`${siteConfig.siteUrl}/`);
  }

  for (const routeMap of Object.values(STATIC_ROUTES)) {
    urls.add(`${siteConfig.siteUrl}${routeMap[locale]}`);
  }

  const allProps = await getAllProperties();
  const localities = (await getCollection('localities')).filter(
    (l) => l.data.locale === locale
  );

  for (const loc of localities) {
    if (isLocalityIndexable(loc, allProps, locale)) {
      urls.add(`${siteConfig.siteUrl}${getLocalityRoute(loc.data.slug_key, locale)}`);
    }
  }

  const publishedProps = getPublishedPropertiesForLocale(allProps, locale).filter(
    (p) => !p.data.is_synthetic_demo && p.data.keep_indexed
  );
  for (const prop of publishedProps) {
    const tr = prop.data.translations[locale];
    if (tr) {
      urls.add(`${siteConfig.siteUrl}${getPropertyRoute(tr.slug, locale)}`);
    }
  }

  const body = Array.from(urls)
    .map((loc) => `  <url>\n    <loc>${loc}</loc>\n  </url>`)
    .join('\n');

  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${body}\n</urlset>\n`;
}
