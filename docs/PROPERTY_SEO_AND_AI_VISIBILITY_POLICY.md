# Permanent Property SEO & AI Visibility Policy — PropertiesInDehradun.in

**Policy Status:** Permanent Mandatory Standard (All New Properties & Future Updates)  
**Architecture Lock:** Static-first Astro + TypeScript + Tailwind CSS + Astro Content Collections + Zod (`https://propertiesindehradun.in/`). No custom backend, database, or paid SaaS dependencies.  
**Authorization Note:** Policy and technical standard only; does not authorize production deployment or Hostinger modifications.

---

## 1. Comprehensive Listing Content Standard

Every published property (`PID-DDN-xxxxxx`) must present complete, non-padded factual coverage across English (`/en/`), Hindi (`/hi/`), and Hinglish (`/hinglish/`) without empty filler headings:

1. **Search Snippet & Heading:** Unique `seo_title`, compelling `seo_description`, and a descriptive, intent-aligned `<h1>` (`translations.<locale>.title`).
2. **Overview & Classification:** Clear property type (`category`), transaction type (`sale`/`rent`), asking price / monthly rent, and `pricing_context` (deposit, rate basis, or negotiation context where applicable).
3. **Area & Geometry Integrity:** Original seller/document measurement unit (`bigha`, `biswa`, `nali`, `sqyd`, `sqft`, `sqm`, `acre`), marking regional units `is_approximate: true` and populating `converted_area` **only** when `conversion_basis` is documented.
4. **Location & Coordinates:** Confirmed `locality_slug` (when verified), `sub_locality`, `nearest_landmark`, verified `nearby_localities`, and coordinates (`lat`, `lng`, `dms`) without fabricating postal addresses.
5. **Physical Features & Utilities:** Honest representation of `characteristics` (topography, boundary, frontage), `road_access` (width, surface, access type + verification status), and `utilities` (electricity, water + verification status).
6. **Usage, Suitability & Evidence-Backed Investment Notes:** `permitted_uses[]` carrying explicit verification tiers (`seller_provided` vs `owner_verified` vs `independently_documented`), plus optional evidence-supported `investment_considerations[]`.
7. **Buyer FAQs & Provenance:** Visible property-specific `buyer_faqs[]` matching visible DOM text, alongside explicit separation of seller-provided claims vs verified records and due-diligence disclosures.
8. **Media & Multilingual Fidelity:** Sorted, EXIF-free photos (`sort_order`, captions, descriptive localized `alt` text) and compatible `<video poster="...">` assets when approved. Native language phrasing per locale—never three languages mixed or machine-cloned text.

---

## 2. Search Intent Coverage Without Stuffing

- Map each listing to genuine buyer/investor intents in `search_intents[]` (e.g., *"plots near Sahastradhara"*, *"mountain-view land for sale"*, *"resort land in Dehradun"*, *"property near Maldevta"* — only when geographically & factually supported).
- Weave natural regional and descriptive terms into `seo_title`, `seo_description`, `<h1>`, descriptions, `alt` text, and FAQs.
- **Strictly Forbidden:** Keyword stuffing, fake location associations, guaranteed Google/AI ranking promises, or spinning duplicate AI-generated descriptions across listings.

---

## 3. Grounded JSON-LD Structured Data Policy

All schema emitted on Property Detail Pages (`src/utils/seo.ts` & `PropertyDetailView.astro`) must reflect **visible, verified listing data** with zero duplicate or contradictory entities:

| Entity / Schema Type | Emission Condition | Grounded Fields |
|---|---|---|
| `Organization` & `WebSite` | Every page (global layout) | `name`, apex `url` (`https://propertiesindehradun.in`), `areaServed`, verified `sameAs` only |
| `BreadcrumbList` | Every PDP & subpage | `itemListElement` matching visible `<nav aria-label="Breadcrumb">` 1:1 |
| `WebPage` | Every PDP | `url` (apex canonical), `name`, `description`, `inLanguage`, `isPartOf`, optional `datePublished`/`dateModified` |
| `RealEstateListing` + `Offer` + `Place` | Every public PDP | `name`, `description`, `url`, `datePosted`, `offers` (`price`, `priceCurrency: 'INR'`, `availability` = `InStock` / `LimitedAvailability` / `SoldOut`), `about` (`Place`) |
| `GeoCoordinates` | Inside `Place.geo` **only when** `coordinates` or `approx_coordinates` exist | `latitude`, `longitude` matching recorded coordinates |
| `PostalAddress` | Inside `Place.address` **only when** `localityName` or `postal_code` is sufficiently known | `addressLocality`, `addressRegion`, `postalCode` (only if present), `addressCountry: 'IN'` |
| `ImageObject` | Array on `RealEstateListing.image` using rendered responsive assets | `@type: 'ImageObject'`, `contentUrl`, `url`, `caption` / descriptive `name`, `representativeOfPage` on primary image |
| `VideoObject` | **ONLY when all required fields exist** (`name`, `description`, `thumbnailUrl`, `contentUrl` or `embedUrl`, and `uploadDate`) | Prevents invalid partial `VideoObject` markup when videos are offline or pending URLs |
| `FAQPage` | **ONLY when** `tr.buyer_faqs.length > 0` AND visible Q&A elements render in the page DOM | `mainEntity[]` (`Question` / `Answer`) matching visible PDP FAQ text 1:1 |

**Zero-Fabrication Rule:** Never emit `AggregateRating`, `Review`, synthetic star counts, unverified `PostalAddress` fields, or legal approvals in JSON-LD.

---

## 4. AI Search Readiness

Property pages expose deterministic semantic structure (`<header>`, `<section aria-labelledby>`, `<dl>`, `<table>`, `<details>` FAQs) so traditional crawlers and AI answer engines can extract cleanly:
- **Identity & Offer:** What the asset is, asking price/rent, and area + unit.
- **Location & Context:** Locality, landmarks, and coordinates.
- **Physical & Utility State:** Characteristics, approach road, electricity, and water.
- **Verification Boundary:** Explicit distinction between *Seller-Provided*, *Owner-Verified*, and *Independently Documented* facts, plus pending due-diligence checks.

---

## 5. Internal Linking Graph

Every published PDP connects contextually (no artificial link blocks) to:
1. Parent **Transaction Hub** (Buy / Rent).
2. Matching **Property Category Hub** (Plots, Flats, Houses, Villas, Vacation Homes, etc.).
3. Confirmed **Locality Guide Page** (plus nearby area guides when grounded).
4. Relevant **Buyer / Rental & Documentation Guides** (MDDA, UKRERA, Section 143 / Bhoo Kanoon).
5. **Similar Active Properties** (strictly excluding `draft` and `is_synthetic_demo` entries from real listings).

---

## 6. Mandatory Pre-Publish SEO Quality Gate & Report

Before promoting any property from `draft` to `published`, `npm run validate` (`validate:content`, `check:duplicates`, `check:translations`, `check`, `build`, `validate:seo`, `test:phase2`) enforces:
1. **Unique Metadata:** Every indexable page has a globally unique `<title>` and `<meta name="description">`.
2. **Canonical & Hreflang Parity:** Self-referencing apex canonical `https://propertiesindehradun.in/...`, matching `og:url`, and reciprocal `hreflang` strictly across approved locales.
3. **Schema-Content Parity:** Valid JSON-LD (`WebPage`, `RealEstateListing`, `ImageObject`, gated `VideoObject` & `FAQPage`), price matching offer price, and visible FAQs matching `FAQPage`.
4. **Asset & Link Integrity:** Verified non-empty `alt` text on every `<img>`, valid resolved `/_astro/` `og:image`, zero broken internal links, zero raw `.zip` archives in `public/`/`dist/`.
5. **Indexation & Duplicate Control:** Published properties included in locale XML sitemaps; `draft`, `withdrawn`, `keep_indexed: false`, and `is_synthetic_demo` strictly excluded; duplicate scan clear across locality/price/area/coordinates.
6. **Per-Property Report Output:** Automated generation of [PER_PROPERTY_SEO_VALIDATION_REPORT.md](reports/PER_PROPERTY_SEO_VALIDATION_REPORT.md).
