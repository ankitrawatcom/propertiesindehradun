# SEO & AI Search Page Specifications — PropertiesInDehradun.in

**Document Status:** Phase 1 Technical SEO Blueprint  
**Foundational References:** [SEO_STRATEGY.md](SEO_STRATEGY.md), [KEYWORD_RESEARCH.md](KEYWORD_RESEARCH.md), [MULTILINGUAL_ARCHITECTURE.md](MULTILINGUAL_ARCHITECTURE.md)  
**Compliance Statement:** These specifications maximize crawlability, semantic clarity, and factual accuracy; they **do not guarantee** specific Google rankings or inclusion in AI Overviews / third-party AI answers.

---

## 1. Metadata & Title Formulas by Page Type

### 1.1 Homepage (`/en/`, `/hi/`, `/hinglish/`)
- **EN Title (`≤ 60 chars`):** `Properties in Dehradun | Plots, Flats, Houses & Rentals`
- **EN Meta (`≤ 155 chars`):** `Discover verified residential plots, flats, houses, villas & rentals in Dehradun, Uttarakhand with clear listing attribution and MDDA/UKRERA context.`
- **HI Title:** `देहरादून में प्रॉपर्टी | प्लॉट, फ्लैट, मकान और किराए के घर`
- **HI Meta:** `देहरादून, उत्तराखंड में प्लॉट, फ्लैट, स्वतंत्र मकान, विला और किराए की प्रॉपर्टी देखें — पारदर्शी जानकारी और स्थानीय मार्गदर्शन के साथ।`
- **Hinglish Title:** `Dehradun Mein Property | Plots, Flats, Ghar aur Rent Listings`
- **Hinglish Meta:** `Dehradun mein plots, flats, independent houses, villas aur rental properties dekhein — saaf listing source aur MDDA/RERA jankari ke saath.`

### 1.2 Commercial Category Landing Pages
- Structure: Single intent-matched `<h1>`, concise 40–60 word direct-answer summary, curated sub-navigation, active property grid, Dehradun-specific buying/rental checklist, and 3–4 visible FAQs.
- Title Formula (EN): `{Category Plural} in Dehradun ({Sale/Rent}) | Properties in Dehradun`
- Never share identical H1s or copy between `Flats` and `Apartments` (subject to `OD-11`).

### 1.3 Property Detail Pages (PDP)
- **Title Formula:** `{Localized Property Title} | {Locality}, Dehradun | {PID}` (or concise variant keeping primary keyword + `PID-DDN-xxxxxx` under ~65 chars).
- **Description Formula:** `{Area + Unit} {Category} for {Sale/Rent} in {Locality}, Dehradun at {Price}. {Source Attribution}. {Key Highlight}.`
- **Robots Rule:** `index, follow` for `published`/`under_offer`; `SoldOut` state on `sold`/`rented` (or `noindex, follow` if sunset policy chosen after closing).

### 1.4 Locality Landing Pages (`/{locale}/localities/{slug}/`)
- **Title Formula:** `Property in {Locality}, Dehradun — Plots, Flats, Rates & Guide`
- **Thin-Page Protection:** Emits `<meta name="robots" content="noindex, follow">` AND is omitted from XML sitemaps unless original localized editorial guide exists AND `active_listings >= min_listings_to_index` (or explicitly flagged as standalone informational guide).

---

## 2. Breadcrumbs & Internal Linking Rules

- **Visible Breadcrumbs (`<nav aria-label="Breadcrumb">`):**
  - Category: `Home > Buy/Rent > {Category}`
  - Locality: `Home > Localities > {Locality}`
  - PDP: `Home > {Buy/Rent} > {Locality} > {Short Property Title}`
- **Internal Linking Graph:**
  - Homepage links to all 10 Commercial Categories + Wave 1 Localities + Core Guides.
  - Every Category Page cross-links top Localities with matching inventory + relevant Regulatory Guide.
  - Every Locality Page links to matching Category Pages + adjacent Dehradun Localities + active PDPs.
  - Every PDP links up to its Locality Page, Category Page, and up to 3 Similar Properties.

---

## 3. Image Alt Text & Open Graph Specifications

- **Image `alt` Formula (Human-Reviewed, Never Stuffed):**
  `{Specs/Area} {Category} {for Sale/Rent} in {Sub-locality/Locality}, Dehradun — {View/Room}`
  - Written distinctly in English, Hindi (Devanagari), and Hinglish inside `media.images[].alt`.
- **Open Graph & Twitter Cards (Every Public Page):**
  - `og:type`: `website` (Home/Category/Locality) or `article` (Guides) or `product` / `website` (PDP)
  - `og:locale`: `en_IN` / `hi_IN` / `hi_Latn_IN` + `og:locale:alternate` for available approved translations
  - `og:title`, `og:description`, `og:url` (canonical URL), `og:site_name` (`Properties in Dehradun`)
  - `og:image` (`1200×630` optimized JPEG/PNG fallback—not AVIF-only since social scrapers like WhatsApp require JPEG/PNG/WebP compatibility!)
  - `twitter:card`: `summary_large_image`

---

## 4. Grounded JSON-LD Structured Data Templates

**Strict Rule:** Never emit fields absent from visible page text; never invent `AggregateRating` or `Review` counts.

| Template | Schema Types | Grounded Fields Only |
|---|---|---|
| Global Layout | `Organization` + `WebSite` | `name`, `url`, `logo`, `sameAs` (only verified social URLs), `contactPoint` (only verified public phone/WhatsApp) |
| All Subpages | `BreadcrumbList` | `itemListElement` matching visible breadcrumbs 1:1 |
| PDP (`published` / `sold`) | `RealEstateListing` + `Place` + `Offer` + `ImageObject` | `name`, `description`, `url`, `datePosted`, `image`, `address` (`addressLocality`, `addressRegion: "Uttarakhand"`, `addressCountry: "IN"`), `offers.price`, `offers.priceCurrency: "INR"`, `offers.availability` (`https://schema.org/InStock` or `https://schema.org/SoldOut`) |
| Guides & Localities | `Article` + `FAQPage` (only when visible Q&As exist) | `headline`, `author`, `datePublished`, `dateModified`, `mainEntity` Q&A pairs matching visible DOM text |

---

## 5. XML Sitemaps, `robots.txt`, Canonicals & Hreflang

- **XML Sitemaps (Generated by `@astrojs/sitemap` or deterministic build script):**
  - `/sitemap-index.xml` pointing to:
    - `/sitemap-en-pages.xml`, `/sitemap-en-properties.xml`
    - `/sitemap-hi-pages.xml`, `/sitemap-hi-properties.xml`
    - `/sitemap-hinglish-pages.xml`, `/sitemap-hinglish-properties.xml`
  - Contains **strictly** indexable `200 OK` canonical URLs (`draft`, `withdrawn`, `rejected`, and below-threshold `noindex` localities excluded).
- **`robots.txt` (`public/robots.txt`):**
  ```text
  User-agent: *
  Allow: /
  Disallow: /*?*

  Sitemap: https://propertiesindehradun.in/sitemap-index.xml
  ```
- **Canonical & Hreflang Rules:**
  - Every page emits `<link rel="canonical" href="https://propertiesindehradun.in{pathname}" />`.
  - `<link rel="alternate" hreflang="en-IN" ... />`, `hi-IN`, `hi-Latn-IN`, and `x-default` are emitted **only** for translations where `status === 'approved'`.
