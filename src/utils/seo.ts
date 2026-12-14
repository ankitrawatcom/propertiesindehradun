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

export interface PropertyImageSchemaInput {
  url: string;
  caption?: string;
  representativeOfPage?: boolean;
}

export interface PropertyVideoSchemaInput {
  name: string;
  description: string;
  thumbnailUrl: string;
  contentUrl: string;
  uploadDate: string;
  durationIso?: string;
}

export function buildPropertyWebPageSchema(params: {
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  datePublished?: string;
  dateModified?: string;
}): Record<string, unknown> {
  const webPage: Record<string, unknown> = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    name: params.name,
    description: params.description,
    url: `${siteConfig.siteUrl}${params.url}`,
    inLanguage: params.inLanguage,
    isPartOf: {
      '@type': 'WebSite',
      name: siteConfig.brandName,
      url: siteConfig.siteUrl,
    },
  };
  if (params.datePublished) webPage.datePublished = params.datePublished;
  if (params.dateModified) webPage.dateModified = params.dateModified;
  return webPage;
}

export function buildVideoObjectSchemas(
  videos: PropertyVideoSchemaInput[]
): Record<string, unknown>[] {
  return videos
    .filter(
      (v) =>
        Boolean(v.name.trim()) &&
        Boolean(v.description.trim()) &&
        Boolean(v.thumbnailUrl) &&
        Boolean(v.contentUrl) &&
        Boolean(v.uploadDate)
    )
    .map((v) => ({
      '@context': 'https://schema.org',
      '@type': 'VideoObject',
      name: v.name,
      description: v.description,
      thumbnailUrl: v.thumbnailUrl,
      contentUrl: v.contentUrl,
      uploadDate: v.uploadDate,
      ...(v.durationIso ? { duration: v.durationIso } : {}),
    }));
}

export function buildPropertySchema(params: {
  name: string;
  description: string;
  url: string;
  inLanguage: string;
  localityName?: string;
  postalCode?: string;
  coordinates?: { lat: number; lng: number };
  priceInr: number;
  status: string;
  datePosted?: string;
  images: PropertyImageSchemaInput[];
}): Record<string, unknown> {
  const availability =
    params.status === 'sold' || params.status === 'rented'
      ? 'https://schema.org/SoldOut'
      : params.status === 'under_offer'
        ? 'https://schema.org/LimitedAvailability'
        : 'https://schema.org/InStock';

  const place: Record<string, unknown> = {
    '@type': 'Place',
    name: params.localityName
      ? `${params.localityName}, Dehradun, Uttarakhand`
      : 'Dehradun, Uttarakhand',
  };

  if (params.localityName || params.postalCode) {
    place.address = {
      '@type': 'PostalAddress',
      ...(params.localityName ? { addressLocality: params.localityName } : {}),
      addressRegion: 'Uttarakhand',
      ...(params.postalCode ? { postalCode: params.postalCode } : {}),
      addressCountry: 'IN',
    };
  }

  if (params.coordinates) {
    place.geo = {
      '@type': 'GeoCoordinates',
      latitude: params.coordinates.lat,
      longitude: params.coordinates.lng,
    };
  }

  const imageObjects = params.images.map((img, idx) => ({
    '@type': 'ImageObject',
    contentUrl: img.url,
    url: img.url,
    ...(img.caption ? { caption: img.caption } : {}),
    ...(idx === 0 || img.representativeOfPage ? { representativeOfPage: true } : {}),
  }));

  return {
    '@context': 'https://schema.org',
    '@type': 'RealEstateListing',
    name: params.name,
    description: params.description,
    url: `${siteConfig.siteUrl}${params.url}`,
    inLanguage: params.inLanguage,
    ...(params.datePosted ? { datePosted: params.datePosted } : {}),
    image: imageObjects,
    about: place,
    offers: {
      '@type': 'Offer',
      price: params.priceInr,
      priceCurrency: 'INR',
      availability,
      url: `${siteConfig.siteUrl}${params.url}`,
    },
  };
}
