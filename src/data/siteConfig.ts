export type Locale = 'en' | 'hi' | 'hinglish';

export interface LocaleConfig {
  code: Locale;
  bcp47: 'en-IN' | 'hi-IN' | 'hi-Latn-IN';
  ogLocale: 'en_IN' | 'hi_IN' | 'hi_Latn_IN';
  htmlLang: 'en-IN' | 'hi-IN' | 'hi-Latn';
  prefix: `/${Locale}/`;
  label: string;
  nativeLabel: string;
  shortLabel: string;
}

export const LOCALES: Record<Locale, LocaleConfig> = {
  en: {
    code: 'en',
    bcp47: 'en-IN',
    ogLocale: 'en_IN',
    htmlLang: 'en-IN',
    prefix: '/en/',
    label: 'English',
    nativeLabel: 'English',
    shortLabel: 'EN',
  },
  hi: {
    code: 'hi',
    bcp47: 'hi-IN',
    ogLocale: 'hi_IN',
    htmlLang: 'hi-IN',
    prefix: '/hi/',
    label: 'Hindi',
    nativeLabel: 'हिन्दी',
    shortLabel: 'हिं',
  },
  hinglish: {
    code: 'hinglish',
    bcp47: 'hi-Latn-IN',
    ogLocale: 'hi_Latn_IN',
    htmlLang: 'hi-Latn',
    prefix: '/hinglish/',
    label: 'Hinglish',
    nativeLabel: 'Hinglish',
    shortLabel: 'Hng',
  },
};

export const LOCALE_LIST: LocaleConfig[] = [LOCALES.en, LOCALES.hi, LOCALES.hinglish];

/**
 * Central site configuration.
 * Official contact details are intentionally null until provided by the owner.
 * Do NOT invent placeholder phone numbers, WhatsApp IDs, or email addresses.
 */
export const siteConfig = {
  brandName: 'Properties in Dehradun',
  canonicalHost: 'propertiesindehradun.in',
  wwwHost: 'www.propertiesindehradun.in',
  siteUrl: 'https://propertiesindehradun.in',
  region: 'Dehradun, Uttarakhand, India',
  regionLabel: {
    en: 'Dehradun, Uttarakhand, India',
    hi: 'देहरादून, उत्तराखंड, भारत',
    hinglish: 'Dehradun, Uttarakhand, India',
  } as Record<Locale, string>,
  cityLabel: {
    en: 'Dehradun',
    hi: 'देहरादून',
    hinglish: 'Dehradun',
  } as Record<Locale, string>,
  stateLabel: {
    en: 'Uttarakhand',
    hi: 'उत्तराखंड',
    hinglish: 'Uttarakhand',
  } as Record<Locale, string>,
  contact: {
    whatsappNumber: null as string | null,
    phoneNumber: null as string | null,
    email: null as string | null,
    officeAddress: null as string | null,
    operatingHours: {
      en: 'Mon – Sat, 10:00 AM – 6:30 PM IST (Pending activation)',
      hi: 'सोमवार – शनिवार, सुबह 10:00 – शाम 6:30 IST (सक्रियण लंबित)',
      hinglish: 'Mon – Sat, 10:00 AM – 6:30 PM IST (Activation pending)',
    },
  },
  socialProfiles: [] as string[],
  officialPortals: {
    mdda: 'https://mddaonline.in/',
    ukrera: 'https://ukrera.uk.gov.in/',
    bhulekh: 'https://bhulekh.uk.gov.in/',
  },
  analytics: {
    ga4MeasurementId: null as string | null,
  },
} as const;

export function buildWhatsappHref(message: string): string | null {
  const num = siteConfig.contact.whatsappNumber;
  if (!num) return null;
  const digits = num.replace(/[^0-9]/g, '');
  if (!digits) return null;
  return `https://wa.me/${digits}?text=${encodeURIComponent(message)}`;
}

export function buildTelHref(): string | null {
  const num = siteConfig.contact.phoneNumber;
  if (!num) return null;
  const cleaned = num.replace(/[^0-9+]/g, '');
  return cleaned ? `tel:${cleaned}` : null;
}

export function buildMailtoHref(subject: string, body: string): string | null {
  const email = siteConfig.contact.email;
  if (!email) return null;
  return `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
}
