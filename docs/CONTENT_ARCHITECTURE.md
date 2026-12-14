# Content & Data Schema Architecture — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Architecture (Static-First, Zero-Database)  
**Storage Mechanism:** Git-versioned structured files via **Astro Content Collections** (`src/content/`) validated by strict **TypeScript + Zod** schemas at build time.  
**Backend / Database:** **None.** No MySQL, PostgreSQL, SQLite runtime server, PHP, Node API, or external CMS/database is used.

---

## 1. Core Data Design Principles

1. **Single Canonical Property File (`1 Property = 1 File`):**
   - Every physical property has exactly **one** canonical structured file inside `src/content/properties/` named by its permanent unique ID (e.g., `src/content/properties/pid-ddn-000101.yaml`).
   - All three language variants (`en`, `hi`, `hinglish`) live inside that canonical record (or reference linked Markdown blocks keyed to the same `property_id`). Separate property records are **never** duplicated merely for translations.
2. **Build-Time Schema Enforcement (Zod):**
   - Invalid prices, missing units, invalid enums, unverified "verified" flags, or broken locality/category references fail `astro check` and `astro build` before any deployment artifact can be produced.
3. **Non-Silent Area Measurement Integrity:**
   - Store exact declared `value` and `unit` (`sqft`, `sqyd`, `sqm`, `acre`, `bigha`, `biswa`, `nali`).
   - Never silently convert `bigha` or `biswa` into exact legal `sqft`. Any optional approximate comparison value must set `is_approximate: true` and carry a clear conversion caveat.
4. **Strict Separation of Listing Source & Ownership Authority:**
   - Every property explicitly defines `source_type` (`business_owned`, `directly_represented`, `owner_listed`, `builder_project`, `agent_listed`), `attribution` (display name/role), and `authorization_status` without ever misrepresenting third-party listings as owned by Properties in Dehradun.
5. **Zero PII & Zero Private Documents in Git:**
   - Because there is no backend database or private server vault, **owner identity documents (Aadhaar/PAN), raw title deeds (*Khatauni*/Sale Deeds), and private customer phone numbers MUST NEVER be committed to GitHub or stored in `src/content/`**.
   - Only sanitized, public-safe verification metadata (`status`, public `ukrera_reg_no`, public `mdda_permit_no` when verified, `last_verified_at`, and non-PII verification summary) resides in the repository.

---

## 2. Astro Content Collections Topology

```text
src/content/
├── config.ts                    # Strict TypeScript + Zod schemas for all collections
├── properties/                  # Canonical property YAML/JSON files (type: 'data')
│   ├── pid-ddn-000101.yaml
│   └── pid-ddn-000102.yaml
├── localities/                  # Dehradun localities metadata + localized MD guides
│   ├── _index/                  # Canonical locality YAML definitions (zone, coords, threshold)
│   ├── en/rajpur-road.md
│   ├── hi/rajpur-road.md
│   └── hinglish/rajpur-road.md
├── categories/                  # Commercial landing page definitions (sale/rent/types)
│   └── ...
└── guides/                      # Editorial buyer, regulatory & market price guides
    ├── en/
    ├── hi/
    └── hinglish/
```

### Collection Relationship Diagram

```mermaid
flowchart LR
    CAT["categories collection<br/>(10 types + sale/rent hubs)"] -->|"referenced by slug"| PROP["properties collection<br/>(1 canonical file per PID-DDN-xxxxxx)"]
    LOC["localities collection<br/>(15+ Dehradun zones & guides)"] -->|"referenced by slug"| PROP
    IMG["src/assets/properties/pid-.../<br/>(Local high-res source images)"] -->|"Astro Image() optimization"| PROP
    PROP -->|"Static SSG Build"| PAGES["/en/property/...<br/>/hi/property/...<br/>/hinglish/property/..."]
    PROP -->|"Build-time Indexer"| JSON["Optional static filter JSON<br/>& XML sitemaps"]
```

---

## 3. Canonical Property Schema (`src/content/properties/*.yaml`)

Every property file is validated against a strict TypeScript + Zod schema enforcing the following structure:

### 3.1 Identity, Source & Status
- `id`: Immutable string matching `^PID-DDN-[0-9]{6}$` (e.g., `PID-DDN-000101`).
- `transaction_type`: `'sale' | 'rent'`
- `category`: `'plot' | 'residential-land' | 'flat' | 'apartment' | 'independent-house' | 'duplex' | 'villa' | 'luxury-home' | 'vacation-home' | 'holiday-home'`
- `tags`: Optional array (`'luxury' | 'vacation-home' | 'gated-society' | 'mountain-view' | 'corner-plot'`)
- `status`: `'draft' | 'pending_review' | 'verification_pending' | 'approved' | 'published' | 'rejected' | 'suspended' | 'under_offer' | 'sold' | 'rented' | 'withdrawn' | 'archived'`
- `keep_indexed`: Boolean (default `true`) controlling indexation/sitemap retention for `sold` / `rented` listings.
- `is_synthetic_demo`: Boolean (default `false`); synthetic demonstration records (`PID-DDN-900001`–`900004`) are excluded from all public indexable hubs (`/en/`, `/hi/`, `/hinglish/`, `/properties/`, category hubs, locality pages, sitemaps, and real PDP similar listings) and are exercised locally via `noindex, nofollow` demo detail routes and `/[locale]/demo-search/`.
  - *Build rule:* Only `'published'` and `'under_offer'` render as active listings. `'sold'` and `'rented'` are excluded from active inventory grids, render a public detail page with `Sold`/`Rented` banner, `SoldOut` schema, and similar properties, and remain indexable + in sitemaps only while `keep_indexed: true`. `'withdrawn'` listings are excluded from build output and sitemaps and use `src/data/redirects.json` -> `dist/.htaccess` (`301` only for a genuine equivalent replacement, otherwise `410`; never redirected to homepages or generic category hubs). `'draft'`, `'pending_review'`, `'verification_pending'`, `'approved'`, `'rejected'`, `'suspended'`, and `'archived'` are excluded from build output and sitemaps.
- `source_type`: `'business_owned' | 'directly_represented' | 'owner_listed' | 'builder_project' | 'agent_listed'`
- `attribution`:
  - `entity_name`: Public display name (e.g., `"Properties in Dehradun"` or verified builder/agency name, or `"Verified Individual Owner"` without leaking private personal info unless authorized).
  - `authorization_confirmed`: Boolean (must be `true` to publish third-party listings).
  - `authorization_type`: `'direct_ownership' | 'exclusive_mandate' | 'non_exclusive_mandate' | 'owner_consent' | 'builder_mandate'`

### 3.2 Pricing & Location
- `pricing`:
  - `asking_price_inr`: Positive integer (required if `transaction_type === 'sale'`).
  - `rent_monthly_inr`: Positive integer (required if `transaction_type === 'rent'`).
  - `security_deposit_inr`: Optional integer.
  - `negotiable`: Boolean.
- `location`:
  - `locality_slug`: Reference to `localities` collection (e.g., `'sahastradhara-road'`).
  - `sub_locality`: Optional string (e.g., `'Near IT Park'`).
  - `city`: Default `'Dehradun'`.
  - `district`: Default `'Dehradun'`.
  - `state`: Default `'Uttarakhand'`.
  - `postal_code`: Optional 6-digit PIN code.
  - `approx_coordinates`: Optional `{ lat: number, lng: number, precision: 'locality_centroid' | 'corridor_approx' | 'street_approx' }` (never expose exact private house coordinates if owner requests privacy).

### 3.3 Physical Specifications & Units
- `measurements`:
  - `plot_area`: Optional `{ value: number, unit: 'sqft' | 'sqyd' | 'sqm' | 'acre' | 'bigha' | 'biswa' | 'nali', is_approximate: boolean, conversion_note?: string }`
  - `carpet_area`: Optional `{ value: number, unit: 'sqft' | 'sqyd' | 'sqm' }`
  - `builtup_area`: Optional `{ value: number, unit: 'sqft' | 'sqyd' | 'sqm' }`
  - `comparable_sqft_estimate`: Optional number (used ONLY for optional client-side sorting; never presented as exact legal area when `plot_area.unit` is `bigha`/`biswa`).
- `specs`:
  - `bedrooms`: Optional integer (`0–20`)
  - `bathrooms`: Optional integer (`0–20`)
  - `balconies`: Optional integer
  - `furnishing`: `'unfurnished' | 'semi_furnished' | 'fully_furnished' | 'not_applicable'`
  - `parking`: `{ spaces: number, type: 'none' | 'open' | 'covered' | 'stilt' | 'garage' }`
  - `facing`: `'north' | 'south' | 'east' | 'west' | 'north_east' | 'north_west' | 'south_east' | 'south_west' | 'unknown'`
  - `road_width_ft`: Optional positive number
  - `construction_status`: `'ready_to_move' | 'under_construction' | 'new_launch' | 'resale' | 'open_plot'`
  - `possession_status`: `'immediate' | 'within_3_months' | 'within_6_months' | 'within_1_year' | 'over_1_year' | 'custom'`
  - `amenities`: Array of standardized amenity keys (mapped cleanly to EN/HI/Hinglish labels in `src/data/amenities.json`).

### 3.4 Regulatory & Verification Block (Anti-Fabrication Guard)
- `regulatory`:
  - `ukrera_status`: `'registered' | 'exempt_under_threshold' | 'not_applicable' | 'unverified'`
  - `ukrera_reg_no`: Optional string (Zod constraint: required if `ukrera_status === 'registered'`).
  - `mdda_status`: `'approved_verified' | 'outside_mdda_limits' | 'unverified' | 'not_applicable'`
  - `mdda_permit_no`: Optional string.
  - `land_use_status`: `'residential_sanctioned' | 'sec_143_converted' | 'agricultural_restricted' | 'mixed_use' | 'unknown'`
- `verification`:
  - `is_verified`: Boolean (default `false`).
  - `last_verified_at`: ISO date string (Zod `.refine()`: **build fails** if `is_verified === true` and `last_verified_at` is missing!).
  - `verified_scopes`: Array of `'ownership_reviewed' | 'authorization_reviewed' | 'mdda_checked' | 'ukrera_checked' | 'site_visited'`.
  - `public_note`: Optional transparent summary (e.g., `"Listing authorization and UKRERA ID verified against public portal on 2026-12-10."`).

### 3.5 Media & Enquiries
- `media`:
  - `images`: Array of `{ src: image(), is_primary: boolean, alt: { en: string, hi?: string, hinglish?: string } }` (referencing local image assets so Astro optimizes them at build time into WebP/AVIF + responsive `srcset` without external CDN lock-in).
  - `floor_plans`: Optional array of `{ src: image(), label: { en: string, hi?: string, hinglish?: string } }`.
  - `video_url`: Optional validated URL.
- `enquiry`:
  - `whatsapp_prefill_override`: Optional custom WhatsApp context.
  - `contact_channel_key`: References configured business contact profile in `src/data/siteConfig.ts` (never hardcoding private owner numbers directly in public pages unless explicitly authorized).

### 3.6 Multilingual Content Block (`translations`)
Inside each canonical property file:
- `translations`:
  - `en`: `{ status: 'approved' | 'draft', slug: string, title: string, summary: string, description: string, highlights: string[], seo_title?: string, seo_description?: string }`
  - `hi`: *(optional until translated & approved)* `{ status: 'approved' | 'draft', slug: string, title: string, summary: string, description: string, highlights: string[], seo_title?: string, seo_description?: string }`
  - `hinglish`: *(optional until translated & approved)* `{ status: 'approved' | 'draft', slug: string, title: string, summary: string, description: string, highlights: string[], seo_title?: string, seo_description?: string }`

---

## 4. Locality, Category & Guide Collections

- **Localities (`src/content/localities/`):**
  - Canonical locality metadata JSON/YAML (`slug`, `zone_classification`: `'dehradun_municipal' | 'mdda_planning_area' | 'dehradun_district_outer' | 'nearby_corridor'`, `district`, `postal_code`, `min_listings_to_index`, `allow_guide_index`).
  - Localized Markdown files (`en/`, `hi/`, `hinglish/`) containing researched character, connectivity, regulatory nuances, and FAQs.
- **Categories (`src/content/categories/`):**
  - Localized landing page definitions for the 10 property types and sale/rent hubs, ensuring 1:1 keyword-to-page mapping without cannibalization.
- **Guides (`src/content/guides/`):**
  - Authoritative Markdown/MDX guides (`published_at`, `updated_at`, `author`, `reviewer`, `faqs`, `sources`) covering MDDA verification, UKRERA checks, Bhoo Kanoon 250 sq.m rules, and local land units.

---

## 5. Build-Time Validation & Duplicate Guardrails

Because there is no runtime SQL database, integrity is enforced via TypeScript validation scripts run before every build (`npm run validate`):
1. **Zod Schema Validation:** Enforces field types, required units, and verification evidence invariants.
2. **Uniqueness Checks:** Verifies zero duplicate `id` values across all files and zero duplicate `(locale, slug)` collisions.
3. **Translation Completeness Audit:** Flags missing `hi` or `hinglish` blocks or missing localized image `alt` texts and prevents emitting `hreflang` links to `draft` translations.
4. **Static Duplicate Detection Check:** Compares new/modified properties against existing `src/content/properties/` files on `(locality_slug + category + transaction_type + area ±5% + price ±10%)` and warns the owner/Antigravity to verify whether the property is a duplicate before committing.
5. **Lifecycle & Redirect Integrity:** Ensures `sold`/`rented` indexation respects `keep_indexed`, synthetic demo records remain isolated from public hubs/sitemaps, and `withdrawn` listings are cleanly reflected in `src/data/redirects.json` -> generated `dist/.htaccess` (`301` only for genuine equivalent replacements, `410` otherwise, forbidding generic homepage/category redirects).
