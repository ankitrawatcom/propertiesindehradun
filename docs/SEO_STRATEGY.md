# SEO & AI Search Strategy — PropertiesInDehradun.in

**Document Status:** Phase 0 Strategy  
**Priority:** Highest (Foundational Architecture)  
**Target Channels:** Google Organic Search (Web + Local Pack + Images) & AI-Powered Search Discovery  

---

## 1. Strategic Thesis

National real-estate portals (99acres, MagicBricks, Housing, Square Yards) dominate broad Dehradun head terms through domain authority and listing volume, but suffer from:
1. Thin, templated copy with weak Dehradun-specific regulatory clarity (MDDA vs non-MDDA, UKRERA, Section 143, Bhoo Kanoon 250 sq.m rules).
2. Mixed or duplicate broker spam and unverified claims.
3. Poor native **Hindi (`hi-IN`)** and **Hinglish (`hi-Latn-IN`)** real-estate content.

**Properties in Dehradun** wins organically by combining:
- **Zero-bloat static HTML speed** (Astro SSG on LiteSpeed).
- **Strict intent-mapped architecture** (one canonical URL per distinct search intent—no keyword cannibalization).
- **High-E-E-A-T local depth** (verified regulatory facts, Dehradun municipal vs outer district clarity, honest local area unit explanations).
- **Clean trilingual separation** (`/en/`, `/hi/`, `/hinglish/`).

---

## 2. Site Information Architecture & Indexation Rules

### 2.1 Commercial Category Landing Pages (Indexable)
Every language namespace maintains dedicated commercial hubs mapped to primary transactional intents:
- `/{locale}/` — Brand & broad Dehradun marketplace hub
- `/{locale}/properties-for-sale-in-dehradun/` (localized slug per language)
- `/{locale}/plots-for-sale-in-dehradun/`
- `/{locale}/flats-for-sale-in-dehradun/`
- `/{locale}/apartments-in-dehradun/` *(Note: map carefully against `flats`—see cannibalization rule below!)*
- `/{locale}/houses-for-sale-in-dehradun/`
- `/{locale}/villas-for-sale-in-dehradun/`
- `/{locale}/vacation-homes-in-dehradun/` (covers holiday/second homes)
- `/{locale}/properties-for-rent-in-dehradun/`
- `/{locale}/flats-for-rent-in-dehradun/`
- `/{locale}/houses-for-rent-in-dehradun/`

> **Cannibalization Guardrail (`Flats` vs `Apartments`):** In India, "flats in Dehradun" and "apartments in Dehradun" carry overlapping intent. Rather than duplicating identical listing grids on two competing pages, `/flats-for-sale-in-dehradun/` targets standard residential flats & builder floors, while `/apartments-in-dehradun/` specifically focuses on **gated multi-storey society apartments & condominiums** (or consolidates via canonical/internal anchor strategy if inventory is small at launch). Final split decision tracked in `OPEN_DECISIONS.md`.

### 2.2 Locality Pages (Threshold-Gated Indexation)
Locality hubs (`/{locale}/localities/{locality-slug}/`) are **never mass-generated as thin boilerplate**. A locality page becomes `index, follow` ONLY when:
1. Original locally researched guide copy exists in that language (character, connectivity, municipal vs MDDA/district status, typical property mix, buyer considerations).
2. At least `min_listings_to_index` (default: 3 active verified/published listings, or strong editorial guide depth marked explicitly as an informational locality guide) is satisfied.
3. Localities with 0 active listings and incomplete editorial guides remain `noindex, follow` (or unpublished) until ready.

### 2.3 Long-Tail & Client-Side Filtering Rules (Anti-Index-Bloat)
- **Parameter & Client-Side Filter States:** Because there is no server-side search API, all indexable discovery routes are clean static category/locality URLs. If optional progressive client-side filtering is added on browse pages, filter state uses client-side UI state or URL hashes/query parameters marked `noindex, follow` (never generating crawlable parameter traps).
- **Curated Long-Tail Pages:** Budget-based (e.g., *Plots under 50 Lakhs in Dehradun*), BHK-based (*2 BHK Flats in Dehradun*, *3 BHK Flats in Dehradun*), and guide pages (*How to Verify MDDA Plot Approval in Dehradun*, *Uttarakhand Bhoo Kanoon Guide*) are created **only** as curated static pages when supported by real inventory or authoritative editorial demand.

---

## 3. Technical SEO Requirements

1. **Semantic HTML5:** Single `<h1>` matching primary intent, logical `<h2>`/`<h3>` hierarchy, `<main>`, `<article>`, `<nav>`, `<section>`, `<time datetime="...">`.
2. **Canonical & Hreflang:** Self-referencing canonicals on every indexable page; complete reciprocal `hreflang` matrix (`en-IN`, `hi-IN`, `hi-Latn-IN`, `x-default`). See [MULTILINGUAL_ARCHITECTURE.md](MULTILINGUAL_ARCHITECTURE.md).
3. **XML Sitemaps:** Segmented sitemaps per language and entity type (`/sitemap-index.xml` → `sitemap-en-pages.xml`, `sitemap-en-properties.xml`, `sitemap-hi-pages.xml`, `sitemap-hi-properties.xml`, `sitemap-hinglish-pages.xml`, `sitemap-hinglish-properties.xml`), including **only** `200 OK`, `indexable`, `published` canonical URLs with accurate `<lastmod>`.
4. **`robots.txt`:** Allows public `/en/`, `/hi/`, `/hinglish/`, `/_astro/`, `/media/`; blocks parameterized query traps (`/*?*`) and references `/sitemap-index.xml`.
5. **Lifecycle SEO Preservation:**
   - **Sold / Rented:** Do not abruptly `404` high-performing property URLs. Keep the canonical page live temporarily (or permanently if historically valuable) with clear **"Sold / No Longer Available"** banner, `Offer` availability updated (`SoldOut`), enquiry CTA shifted to "Similar Properties in {Locality}", or `301` redirect to parent locality/category page if withdrawn without replacement.
   - **Rejected / Spam / Draft:** Never indexed (`404`/`410` or never generated).
6. **Media SEO:** Descriptive human-written `alt` attributes per language (`alt_en`, `alt_hi`, `alt_hinglish`), explicit `width` and `height` attributes (zero CLS), `<picture>` with WebP + JPEG fallback, `fetchpriority="high"` on LCP hero image only, `loading="lazy"` on below-the-fold cards.

---

## 4. Schema.org Structured Data Policy

**Golden Rule:** Structured data MUST strictly mirror visible on-page text. **Never fabricate ratings, review counts, RERA numbers, or unverified claims.**

| Page Type | Schema Types | Key Grounded Properties |
|---|---|---|
| Global / Root | `Organization`, `WebSite` | Official brand name ("Properties in Dehradun"), canonical URL, logo `ImageObject` |
| Brand / Direct Representation Pages | `RealEstateAgent` *(only where factually applicable)* | Address/service area (`Dehradun, Uttarakhand`), verified contact channels, `sameAs` official profiles |
| All Subpages | `BreadcrumbList` | Exact visible breadcrumb hierarchy |
| Property Detail Page (Sale/Rent) | `RealEstateListing` + `SingleFamilyResidence` / `Apartment` / `House` / `Place` + `Offer` + `ImageObject` | `name`, `description`, `url`, `datePosted`, `offers.price`, `offers.priceCurrency="INR"`, `offers.availability` (`InStock` or `SoldOut`), `address` (locality/city/state/country—no leaked private house no. if hidden), `numberOfRooms`/`floorSize` |
| Locality & Buyer Guides | `Article` + `FAQPage` *(only for visible Q&A)* | `headline`, `author` (`Person`/`Organization`), `reviewedBy` (when reviewed), `datePublished`, `dateModified`, `mainEntityOfPage` |

---

## 5. AI Search & Answer Engine Readiness

Search systems powered by LLMs (Google AI Overviews, ChatGPT Search, Perplexity, Gemini) extract structured facts from clean, well-cited pages:
- **Direct Answer Blocks:** Open every locality guide and legal/buyer guide with a concise 40–60 word factual summary box.
- **Structured Comparison Tables:** Include clear HTML `<table>` comparisons (e.g., *Dehradun Locality Price & Character Overview*, *MDDA vs District Revenue Rules*, *Uttarakhand Land Units Reference*).
- **Consistent Terminology & Provenance:** Always show visible `Published` and `Last Updated` dates, author/editor attribution, and citations to official authorities (`mddaonline.in`, `ukrera.uk.gov.in`, `bhulekh.uk.gov.in`).
- **Honest Framing:** No schema, `llms.txt`, or markup guarantees inclusion in AI Overviews or third-party AI answers; focus remains on verifiable accuracy, crawlability, and genuine local usefulness.
