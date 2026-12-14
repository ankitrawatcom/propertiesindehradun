# Business & Product Requirements Document (PRD) — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Specification (Static-First, Prompt-Driven)  
**Brand:** Properties in Dehradun  
**Target Market:** Dehradun, Uttarakhand (Sale & Rental)  

---

## 1. Hybrid Marketplace Business Model

The platform accommodates five distinct listing relationship types. **Every published property must explicitly record and accurately display its listing source**—never misrepresenting third-party inventory as owned by the business.

| Source Type | Definition | Public Attribution Rule | Verification Requirement |
|---|---|---|---|
| `business_owned` | Property legally owned by the Properties in Dehradun business/owner | "Direct Owner (Properties in Dehradun)" | Offline ownership records reviewed by owner |
| `directly_represented` | Property whose owner has granted a direct mandate/authorization to Properties in Dehradun | "Directly Represented by Properties in Dehradun" | Offline signed mandate + owner check |
| `owner_listed` | Individual property owner listing directly (after owner review) | "Owner Listing" (plus verification badge only if verified) | Offline owner identity + ownership review |
| `builder_project` | Primary inventory or plotted/apartment development by a builder/developer | "Builder / Developer Listing" (+ developer name) | Entity check + UKRERA/MDDA check where applicable |
| `agent_listed` | Listing submitted through an external property agent or channel partner | "Agent / Channel Partner Listing" | Agent identity + owner authorization check |

### Core Marketplace Truthfulness Rules
1. **No False Ownership Claims:** Never label an agent, builder, or third-party owner listing as owned by Properties in Dehradun.
2. **No Unsubstantiated Verification Badges:** A "Verified" badge may appear **only** when the owner has completed offline verification and recorded `verification.is_verified: true` with `last_verified_at` and public summary in the property's content file.
3. **No Unverified Regulatory Claims:** Never claim a plot or project is "MDDA Approved", "UKRERA Registered", "Residential / Non-Agricultural (Sec 143)", or "Legally Buildable" unless supporting permit/registration numbers have been verified and supplied by the owner.

---

## 2. Supported Property Taxonomy & Transactions

### 2.1 Transaction Types
- **Sale (`sale`)**: Freehold/leasehold purchase, resale, new builder booking.
- **Rent (`rent`)**: Long-term residential rental, furnished/unfurnished flats/houses, and enquiry-based seasonal/vacation rentals (nightly hospitality checkout is out of scope).

### 2.2 Property Categories
1. **Plot (`plot`)**
2. **Residential Land (`residential-land`)**
3. **Flat (`flat`)**
4. **Apartment (`apartment`)**
5. **Independent House (`independent-house`)**
6. **Duplex (`duplex`)**
7. **Villa (`villa`)**
8. **Luxury Home (`luxury-home`)**
9. **Vacation Home (`vacation-home`)**
10. **Holiday Home / Second Home (`holiday-home`)**

*(Secondary tags such as `luxury`, `vacation-home`, and `gated-society` allow a villa or hillside residence to appear accurately across relevant category hubs without duplicating the underlying property record.)*

---

## 3. Local Measurement & Regulatory Requirements (Dehradun / Uttarakhand)

### 3.1 Area Measurement Units
- **Standardized units:** `sqft`, `sqyd` (Gaj), `sqm`, `acre`.
- **Regional units:** `bigha`, `biswa`, `nali`.
  - In Uttarakhand, `1 Nali = 2,160 sq ft` (240 sq yd), whereas `Bigha`/`Biswa` conversions vary across plains vs transitional tracts (~27,000 sq ft plains variant vs smaller local variants).
  - **Strict Rule:** Never silently convert `bigha` or `biswa` into an exact legal `sqft` figure. Display the declared unit verbatim and add an explicit caveat whenever any approximate comparison is shown.

### 3.2 Uttarakhand Regulatory Context
- **UKRERA:** Plotted or building developments exceeding **500 sq. metres** or **8 units/plots** require UKRERA registration (`ukrera.uk.gov.in`) before advertising/sale.
- **MDDA:** Governs urban layout approvals, road widths, and building plans inside notified planning areas (`mddaonline.in`).
- **Revenue Land & Bhoo Kanoon (UZALR Act Amendments):** Outside municipal limits in Dehradun district, agricultural land purchases by non-domiciles are restricted, and non-domicile residential land purchases outside municipal limits face a strict **250 sq. metre** lifetime ceiling with mandatory affidavit.
- **Product Requirement:** Property detail pages include structured **Regulatory & Disclosure Sections** and visible non-legal-advice disclaimers.

---

## 4. User Personas & Operating Roles

### Public Users
1. **Local End-User Homebuyer:** Families upgrading to 2/3/4 BHK flats, builder floors, or houses across EN/HI/Hinglish.
2. **Plot / Land Investor:** Buyers comparing colonies on Sahastradhara Road, Shimla Bypass, Doiwala, or Jolly Grant; focused on MDDA/RERA/road width.
3. **Outstation / Second-Home Buyer (Delhi-NCR / Metro / NRI):** Buyers seeking villas and vacation homes on Rajpur Road, Mussoorie Road, Purkul, Dalanwala, and Vasant Vihar.
4. **Residential Tenant:** Students (Prem Nagar, Clement Town), IT professionals (Sahastradhara Road, Jakhan), and families seeking rentals.

### Internal Maintenance Role (Prompt-Driven, Zero Admin Backend)
- **Project Owner / Operator + Google Antigravity:**
  - The owner maintains property records, offline verification documents, and lead follow-ups directly (e.g., via WhatsApp Business / phone / email).
  - **Google Antigravity** acts as the engineering & content operations workspace inside the Git repository: ingesting owner prompts, validating facts against Zod schemas, preventing duplicates, generating EN/HI/Hinglish content, building static pages, and running SEO/link checks before Git commit.

---

## 5. Public Website Functional Requirements (Static Architecture)

1. **Multilingual Entry & Switching:** Language-neutral entry at `/` linking cleanly to `/en/`, `/hi/`, and `/hinglish/`, with 1:1 page-level language switching across translated pages.
2. **Search-Engine-Friendly Navigation & Discovery:**
   - Pre-built static browse pages for Buy/Rent, all 10 Property Categories, curated Localities, and curated Budget/BHK guides.
   - *(Optional Enhancement)* Pure client-side progressive filtering (in TypeScript over a build-time static JSON index) on `/properties/` pages—working offline/static with zero backend server APIs.
3. **Property Cards:** Display main photograph (`alt` text), title, formatted INR price (Lakhs/Crores or monthly rent), locality, area + unit, bedroom count where applicable, category, sale/rent badge, explicit listing source label, verification indicator (only if `is_verified: true`), and enquiry CTA.
4. **Property Detail Page (PDP):**
   - Optimized responsive image gallery (`<Picture />`), floor plans, optional video link.
   - Specifications grid (Area, Unit, BHK, Facing, Road Width, Furnishing, Parking, Construction/Possession Status).
   - Regulatory & Trust section (Listing Source, Attribution, UKRERA/MDDA/Land-use status as verified, `Last Verified` date, non-advisory legal disclaimer).
   - Approximate locality map context (no leaked private street/house coordinates).
   - Zero-backend enquiry actions:
     - **WhatsApp Enquiry Link** (pre-filled with `PID-DDN-xxxxxx`, property title, price, and page URL in the active language).
     - **Click-to-Call Link (`tel:`)**.
     - **Email Enquiry Link (`mailto:`)** (plus optional third-party static form service ONLY if explicitly approved in `OPEN_DECISIONS.md`).
   - Related properties in the same locality or category.
5. **Locality & Buyer Guides:** Rich editorial guides in EN/HI/Hinglish with municipal vs outer district explanations and embedded matching listings.

---

## 6. Prompt-Driven Property Maintenance Workflow

1. **Owner Prompt:** Owner provides property specs, photos, source type, and verified regulatory facts to Google Antigravity.
2. **Fact & Duplicate Check:** Antigravity checks mandatory fields (never fabricating missing prices/approvals) and runs duplicate heuristics against existing `src/content/properties/*.yaml` files.
3. **Content Authoring:** Antigravity creates/updates the canonical YAML file with `PID-DDN-xxxxxx`, optimizes images into `src/assets/properties/`, and writes natural `en`, `hi` (Devanagari), and `hinglish` copy.
4. **Automated Validation:** Antigravity runs Zod schema validation, translation completeness checks, `astro check`, `astro build`, and SEO/hreflang/canonical verification.
5. **Git Review & Publish:** Owner reviews diff/local preview; work is committed to a feature branch, merged to `main` upon owner approval, and static `dist/` is deployed to Hostinger `public_html/`.

---

## 7. Non-Functional Requirements Summary

- **Performance:** Mobile-first Core Web Vitals targets (LCP ≤ 2.0s, INP ≤ 150ms, CLS ≤ 0.05 on mobile) thanks to zero server processing and minimal client JS.
- **Accessibility & Typography:** Semantic HTML5, `Noto Sans Devanagari` + Latin sans font pairing (`font-display: swap`), WCAG 2.1 AA contrast & keyboard navigation.
- **Hosting Simplicity:** Pure static output (`dist/`) compatible with any standard shared hosting `public_html/` folder with zero server runtime dependencies.
