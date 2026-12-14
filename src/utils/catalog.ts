import { getCollection, type CollectionEntry } from 'astro:content';
import type { Locale } from '../data/siteConfig';

export type PropertyEntry = CollectionEntry<'properties'>;
export type LocalityEntry = CollectionEntry<'localities'>;
export type GuideEntry = CollectionEntry<'guides'>;

export const PUBLIC_VIEWABLE_STATUSES = new Set([
  'published',
  'under_offer',
  'sold',
  'rented',
]);

export const ACTIVE_INVENTORY_STATUSES = new Set(['published', 'under_offer']);

export async function getAllProperties(): Promise<PropertyEntry[]> {
  return getCollection('properties');
}

export function getPublishedPropertiesForLocale(
  entries: PropertyEntry[],
  locale: Locale
): PropertyEntry[] {
  return entries.filter((entry) => {
    const tr = entry.data.translations[locale];
    return (
      PUBLIC_VIEWABLE_STATUSES.has(entry.data.status) &&
      tr !== undefined &&
      tr.status === 'approved'
    );
  });
}

export function getActiveListingsForLocale(
  entries: PropertyEntry[],
  locale: Locale
): PropertyEntry[] {
  return entries.filter((entry) => {
    const tr = entry.data.translations[locale];
    return (
      ACTIVE_INVENTORY_STATUSES.has(entry.data.status) &&
      tr !== undefined &&
      tr.status === 'approved'
    );
  });
}

export function filterListings(
  entries: PropertyEntry[],
  opts: {
    transaction?: 'sale' | 'rent';
    category?: string;
    localitySlug?: string;
  }
): PropertyEntry[] {
  return entries.filter((entry) => {
    if (opts.transaction && entry.data.transaction_type !== opts.transaction) {
      return false;
    }
    if (opts.category) {
      const catMatch =
        entry.data.category === opts.category ||
        (opts.category === 'vacation-home' &&
          (entry.data.category === 'holiday-home' ||
            entry.data.tags.includes('vacation-home'))) ||
        (opts.category === 'villa' &&
          (entry.data.category === 'luxury-home' ||
            entry.data.tags.includes('luxury')));
      if (!catMatch) return false;
    }
    if (opts.localitySlug && entry.data.location.locality_slug !== opts.localitySlug) {
      return false;
    }
    return true;
  });
}

export function getPrimaryPriceInr(entry: PropertyEntry): number {
  return entry.data.transaction_type === 'sale'
    ? (entry.data.pricing.asking_price_inr ?? 0)
    : (entry.data.pricing.rent_monthly_inr ?? 0);
}

export function getPrimaryMeasurement(entry: PropertyEntry): {
  value: number;
  unit: string;
  isApproximate: boolean;
} {
  const m = entry.data.measurements;
  if (m.plot_area) {
    return {
      value: m.plot_area.value,
      unit: m.plot_area.unit,
      isApproximate: m.plot_area.is_approximate,
    };
  }
  if (m.carpet_area) {
    return {
      value: m.carpet_area.value,
      unit: m.carpet_area.unit,
      isApproximate: false,
    };
  }
  if (m.builtup_area) {
    return {
      value: m.builtup_area.value,
      unit: m.builtup_area.unit,
      isApproximate: false,
    };
  }
  return { value: 0, unit: 'sqft', isApproximate: false };
}

export function isLocalityIndexable(
  locality: LocalityEntry,
  allProperties: PropertyEntry[],
  locale: Locale
): boolean {
  if (locality.data.allow_guide_index) return true;
  const activeRealListings = getActiveListingsForLocale(allProperties, locale).filter(
    (p) =>
      !p.data.is_synthetic_demo &&
      p.data.location.locality_slug === locality.data.slug_key
  );
  return activeRealListings.length >= locality.data.min_listings_to_index;
}
