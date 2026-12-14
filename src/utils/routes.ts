import type { Locale } from '../data/siteConfig';

export type PageKey =
  | 'home'
  | 'search'
  | 'sale'
  | 'rent'
  | 'plots'
  | 'flats'
  | 'apartments'
  | 'houses'
  | 'villas'
  | 'vacation'
  | 'flats_rent'
  | 'houses_rent'
  | 'localities'
  | 'guides'
  | 'guide_buyer'
  | 'guide_seller'
  | 'guide_rental'
  | 'guide_docs'
  | 'about'
  | 'contact'
  | 'privacy'
  | 'terms'
  | 'disclaimer';

export const STATIC_ROUTES: Record<PageKey, Record<Locale, string>> = {
  home: {
    en: '/en/',
    hi: '/hi/',
    hinglish: '/hinglish/',
  },
  search: {
    en: '/en/properties/',
    hi: '/hi/properties/',
    hinglish: '/hinglish/properties/',
  },
  sale: {
    en: '/en/properties-for-sale-in-dehradun/',
    hi: '/hi/dehradun-mein-property-sale/',
    hinglish: '/hinglish/dehradun-mein-property-sale/',
  },
  rent: {
    en: '/en/properties-for-rent-in-dehradun/',
    hi: '/hi/dehradun-mein-kiraye-par-property/',
    hinglish: '/hinglish/dehradun-mein-rent-property/',
  },
  plots: {
    en: '/en/plots-for-sale-in-dehradun/',
    hi: '/hi/dehradun-mein-plot/',
    hinglish: '/hinglish/dehradun-mein-plots/',
  },
  flats: {
    en: '/en/flats-for-sale-in-dehradun/',
    hi: '/hi/dehradun-mein-flat/',
    hinglish: '/hinglish/dehradun-mein-flats/',
  },
  apartments: {
    en: '/en/apartments-in-dehradun/',
    hi: '/hi/dehradun-mein-apartments/',
    hinglish: '/hinglish/dehradun-mein-apartments/',
  },
  houses: {
    en: '/en/houses-for-sale-in-dehradun/',
    hi: '/hi/dehradun-mein-makan/',
    hinglish: '/hinglish/dehradun-mein-makan-sale/',
  },
  villas: {
    en: '/en/villas-for-sale-in-dehradun/',
    hi: '/hi/dehradun-mein-villa/',
    hinglish: '/hinglish/dehradun-mein-villas/',
  },
  vacation: {
    en: '/en/vacation-homes-in-dehradun/',
    hi: '/hi/dehradun-mein-vacation-homes/',
    hinglish: '/hinglish/dehradun-mein-vacation-homes/',
  },
  flats_rent: {
    en: '/en/flats-for-rent-in-dehradun/',
    hi: '/hi/dehradun-mein-kiraye-par-flat/',
    hinglish: '/hinglish/dehradun-mein-flat-rent/',
  },
  houses_rent: {
    en: '/en/houses-for-rent-in-dehradun/',
    hi: '/hi/dehradun-mein-kiraye-par-makan/',
    hinglish: '/hinglish/dehradun-mein-ghar-rent/',
  },
  localities: {
    en: '/en/localities/',
    hi: '/hi/localities/',
    hinglish: '/hinglish/localities/',
  },
  guides: {
    en: '/en/guides/',
    hi: '/hi/guides/',
    hinglish: '/hinglish/guides/',
  },
  guide_buyer: {
    en: '/en/guides/buying-property-in-dehradun/',
    hi: '/hi/guides/dehradun-mein-property-kaise-kharide/',
    hinglish: '/hinglish/guides/dehradun-mein-property-buying-guide/',
  },
  guide_seller: {
    en: '/en/guides/selling-listing-property-in-dehradun/',
    hi: '/hi/guides/dehradun-mein-property-kaise-beche/',
    hinglish: '/hinglish/guides/dehradun-mein-property-selling-guide/',
  },
  guide_rental: {
    en: '/en/guides/renting-property-in-dehradun/',
    hi: '/hi/guides/dehradun-mein-kiraye-par-ghar-guide/',
    hinglish: '/hinglish/guides/dehradun-mein-rent-guide/',
  },
  guide_docs: {
    en: '/en/guides/dehradun-property-documents-mdda-rera/',
    hi: '/hi/guides/dehradun-property-documents-mdda-rera/',
    hinglish: '/hinglish/guides/dehradun-property-documents-mdda-rera/',
  },
  about: {
    en: '/en/about/',
    hi: '/hi/about/',
    hinglish: '/hinglish/about/',
  },
  contact: {
    en: '/en/contact/',
    hi: '/hi/contact/',
    hinglish: '/hinglish/contact/',
  },
  privacy: {
    en: '/en/privacy-policy/',
    hi: '/hi/privacy-policy/',
    hinglish: '/hinglish/privacy-policy/',
  },
  terms: {
    en: '/en/terms/',
    hi: '/hi/terms/',
    hinglish: '/hinglish/terms/',
  },
  disclaimer: {
    en: '/en/disclaimer/',
    hi: '/hi/disclaimer/',
    hinglish: '/hinglish/disclaimer/',
  },
};

export function getRoute(key: PageKey, locale: Locale): string {
  return STATIC_ROUTES[key][locale];
}

export function getLocalityRoute(slugKey: string, locale: Locale): string {
  return `/${locale}/localities/${slugKey}/`;
}

export function getPropertyRoute(slug: string, locale: Locale): string {
  return `/${locale}/property/${slug}/`;
}
