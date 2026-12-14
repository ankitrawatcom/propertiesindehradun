import { siteConfig } from '../data/siteConfig';

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export function buildOrganizationAndWebsiteSchema(): Record<string, unknown>[] {
  const org: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
    areaServed: {
      '@type': 'City',
      name: 'Dehradun',
      containedInPlace: {
        '@type': 'State',
        name: 'Uttarakhand',
      },
    },
  };

  if (siteConfig.socialProfiles.length > 0) {
    org.sameAs = siteConfig.socialProfiles;
  }

  const website: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    name: siteConfig.brandName,
    url: siteConfig.siteUrl,
  };

  return [org, website];
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, idx) => ({
      '@type': 'ListItem',
      position: idx + 1,
      name: item.name,
      item: `${siteConfig.siteUrl}${item.url}`,
    })),
  };
}

export function buildFaqSchema(
  faqs: Array<{ question: string; answer: string }>
): Record<string, unknown> | null {
  if (faqs.length === 0) return null;
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(params: {
  headline: string;
  description: string;
  url: string;
  author: string;
  datePublished: string;
  dateModified: string;
  inLanguage: string;
}): Record<string, unknown> {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: params.headline,
    description: params.description,
    inLanguage: params.inLanguage,
    mainEntityOfPage: `${siteConfig.siteUrl}${params.url}`,
    author: {
      '@type': 'Person',
      name: params.author,
    },
    publisher: {
      '@type': 'Organization',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
    datePublished: params.datePublished,
    dateModified: params.dateModified,
  };
}

export function buildPropertySchema(params: {
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  localityName: string;
  priceInr: number;
  status: string;
  imageUrls: string[];
}): Record<string, unknown> {
  const availability =
    params.status === 'sold' || params.status === 'rented'
      ? 'https://schema.org/SoldOut'
      : params.status === 'under_offer'
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock';

  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: params.name,
    description: params.description,
    url: `${siteConfig.siteUrl}${params.url}`,
    inLanguage: params.inLanguage,
    image: params.imageUrls,
    about: {
      '@type': 'Place',
      address: {
        '@type': 'PostalAddress',
        addressLocality: params.localityName,
        addressRegion: 'Uttarakhand',
        addressCountry: 'IN',
      },
    },
    offers: {
      '@type': 'Offer',
      price: params.priceInr,
      priceCurrency: 'INR',
      availability,
      url: `${siteConfig.siteUrl}${params.url}`,
    },
  };
}
