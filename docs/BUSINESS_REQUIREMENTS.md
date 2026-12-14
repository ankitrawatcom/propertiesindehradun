# Business & Product Requirements Document (PRD) — PropertiesInDehradun.in

**Document Status:** Phase 0 Specification  
**Brand:** Properties in Dehradun  
**Target Market:** Dehradun, Uttarakhand (Sale & Rental)  

---

## 1. Hybrid Marketplace Business Model

The platform accommodates five distinct listing relationship types. **Every published property must explicitly record and accurately display its listing source**—never misrepresenting third-party inventory as owned by the business.

| Source Type | Definition | Public Attribution Rule | Verification Requirement |
|---|---|---|---|
| `business_owned` | Property legally owned by the Properties in Dehradun business/owner | "Direct Owner (Properties in Dehradun)" | Title/ownership record stored internally |
| `directly_represented` | Property whose owner has granted a direct mandate/authorization to Properties in Dehradun | "Directly Represented by Properties in Dehradun" | Signed mandate/authorization + owner verification |
| `owner_listed` | Individual property owner listing directly (after platform verification) | "Owner Listing" (plus verification badge only if verified) | Owner identity + ownership claim review |
| `builder_project` | Primary inventory or plotted/apartment development submitted by a builder/developer | "Builder / Developer Listing" (+ developer name) | Entity check + UKRERA/MDDA check where applicable |
| `agent_listed` | Listing submitted by an external property agent or channel partner | "Agent / Channel Partner Listing" | Agent identity + owner authorization evidence |

### Core Marketplace Truthfulness Rules
1. **No False Ownership Claims:** Never label an agent, builder, or third-party owner listing as owned by Properties in Dehradun.
2. **No Unsubstantiated Verification Badges:** A "Verified" badge may appear **only** when the verification workflow in [PROPERTY_LIFECYCLE.md](PROPERTY_LIFECYCLE.md) has reached `verified` with recorded evidence and a `last_verified_at` timestamp.
3. **No Unverified Regulatory Claims:** Never claim a plot or project is "MDDA Approved", "UKRERA Registered", "Residential / Non-Agricultural (Sec 143)", or "Legally Buildable" unless supporting permit/registration numbers and documents have been reviewed and logged.

---

## 2. Supported Property Taxonomy & Transactions

### 2.1 Transaction Types
- **Sale (`sale`)**: Freehold/leasehold purchase, resale, new builder booking.
- **Rent (`rent`)**: Long-term residential rental, furnished/unfurnished flats/houses, and longer-stay vacation/holiday rentals (note: short-stay nightly hotel-style booking checkout is out of scope unless added later; enquiry-based holiday/vacation rentals are in scope).

### 2.2 Property Categories
1. **Plot (`plot`)** — Demarcated residential plot inside a colony, township, or independent parcel.
2. **Residential Land (`residential-land`)** — Larger residential/developable land parcel (must capture land-use / Section 143 status carefully).
3. **Flat (`flat`)** — Residential unit within a low-rise/mid-rise building or builder floor.
4. **Apartment (`apartment`)** — Unit within a gated multi-storey residential society/complex.
5. **Independent House (`independent-house`)** — Standalone single-unit house on its own land parcel.
6. **Duplex (`duplex`)** — Two-level residential house or villa-style home.
7. **Villa (`villa`)** — Standalone or gated luxury/semi-luxury villa.
8. **Luxury Home (`luxury-home`)** — High-value premium residence (can cross-tag or categorize premium villas/penthouses/bungalows).
9. **Vacation Home (`vacation-home`)** — Hill-view, nature-facing, or retreat property (e.g., Mussoorie Road, Purkul, Maldevta).
10. **Holiday Home / Second Home (`holiday-home`)** — Weekend/second-home residences targeted at Dehradun/Delhi-NCR/NRI buyers.

*(Note: In the database, primary category + secondary lifestyle/segment tags such as `luxury`, `vacation_home`, `gated_society` prevent forcing a property into mutually exclusive boxes when it is both a "Villa" and a "Vacation Home".)*

---

## 3. Local Measurement & Regulatory Requirements (Dehradun / Uttarakhand)

### 3.1 Area Measurement Units
The system must store the exact unit declared by the source without silent distortion:
- **Standardized units:** Square Feet (`sqft`), Square Yards / Gaj (`sqyd`), Square Metres (`sqm`), Acres (`acre`).
- **Regional units:** `bigha`, `biswa`, `nali`.
  - **Uttarakhand Plains vs Hill Variance:** In Uttarakhand, `1 Nali = 2,160 sq ft` (240 sq yd), whereas `Bigha` / `Biswa` conversions vary across Dehradun plains vs transitional tracts (e.g., ~27,000 sq ft vs smaller local variants ~6,804 sq ft).
  - **Strict Rule:** Never silently convert `bigha` or `biswa` into an exact legal `sqft` figure. Store `plot_area` + `plot_area_unit`, and if an approximate comparison figure is computed for search sorting, mark `is_area_approximate = true` and display an explicit disclaimer that official area must be verified against the *Khatauni* / registered sale deed.

### 3.2 Uttarakhand Regulatory Context
- **UKRERA (Uttarakhand Real Estate Regulatory Authority):** Under RERA 2016 / Uttarakhand Rules 2017, plotted or building developments exceeding **500 sq. metres** or **8 units/plots** require UKRERA registration before marketing/sale.
- **MDDA (Mussoorie Dehradun Development Authority):** Governs urban layout approvals, building plans, road width norms, and Change of Land Use within notified planning areas.
- **Revenue Land & Bhoo Kanoon (UZALR Act Amendments):** Outside municipal limits in Dehradun district, agricultural land purchases by non-domiciles are restricted, and non-domicile residential land purchases outside municipal limits are subject to strict statutory ceilings (250 sq. metres one-time cap with affidavit).
- **Product Requirement:** Listing detail pages for plots/land must include structured **Regulatory & Disclosure Fields** (`ukrera_status`, `ukrera_reg_no`, `mdda_approval_status`, `land_use_status`, `verification_note`) and clear non-advisory legal disclaimers.

---

## 4. User Personas & User Types

### Public Users
1. **Local End-User Homebuyer:** Families in Dehradun/Uttarakhand upgrading to 2/3/4 BHK flats, builder floors, or independent houses (searches in English, Hindi, or Hinglish).
2. **Plot / Land Investor:** Buyers comparing plotted colonies on Sahastradhara Road, Shimla Bypass, Doiwala, or Jolly Grant; highly sensitive to MDDA approval, road width, and clear title.
3. **Outstation / Second-Home Buyer (Delhi-NCR / Metro / NRI):** Buyers searching for villas, vacation homes, and retirement homes on Rajpur Road, Mussoorie Road, Purkul, Dalanwala, and Vasant Vihar.
4. **Residential Tenant:** Students (Prem Nagar, Clement Town), IT/working professionals (Sahastradhara Road / IT Park, Jakhan), and families seeking verified rental flats or houses.

### Internal & Partner Users (RBAC)
1. **Super Admin / Owner:** Full system control, role management, final approval authority, audit log inspection, system settings.
2. **Operations / Listing Manager:** Creates/edits listings, runs duplicate checks, manages owners/agents/builders, coordinates enquiries.
3. **Verification Reviewer:** Reviews private ownership documents, MDDA/RERA evidence, and sets verification status.
4. **Content / SEO Editor:** Manages English, Hindi, and Hinglish copy, locality guides, FAQs, and SEO metadata (no access to private KYC/ownership docs).
5. **Sales / Lead Coordinator:** Manages inbound enquiries, WhatsApp/call follow-ups, site visit scheduling, and buyer requirements.
6. *(Future Phase)* **Partner / Agent / Builder Portal User:** Authenticated restricted submission portal (all submissions enter `pending_review`, never auto-published).

---

## 5. Core Public Website Functional Requirements

1. **Multilingual Entry & Switching:** Language-neutral or intelligent entry at `/` routing cleanly to `/en/`, `/hi/`, and `/hinglish/` with persistent preference and 1:1 page language switching.
2. **Property Discovery & Search:**
   - Filters: Transaction (`Buy` / `Rent`), Category, Locality, Budget range (min/max INR), Bedrooms (BHK), Area range, Furnishing status, Listing Source (`Owner`, `Builder`, `Agent`, `Direct`), Verification status, Key Amenities.
   - Sorting: Relevance/Featured, Price Low-to-High, Price High-to-Low, Newest.
3. **Property Cards:** Must display main image (`alt` text), property title, formatted INR price (Lakhs/Crores or monthly rent), locality, area + unit, bedroom count (when applicable), category, sale/rent badge, explicit listing source label, verification status indicator (only if verified), and direct enquiry CTA.
4. **Property Detail Page (PDP):**
   - Image gallery (responsive WebP/AVIF, lazy-loaded thumbnails), floor plans, optional video link/embed.
   - Key specifications grid (Area, Unit, BHK, Facing, Road Width, Furnishing, Parking, Construction/Possession Status).
   - Regulatory & Trust block (Listing Source, Owner/Builder/Agent attribution, RERA/MDDA status if verified, Last Verified Date, Non-legal-advice disclaimer).
   - Approximate map location (never leak exact sensitive coordinates if owner privacy requires locality/street radius).
   - Lead capture module: Enquiry form, WhatsApp pre-filled enquiry link, Click-to-Call link, Request Site Visit form.
   - Similar/related properties in the same locality/budget.
5. **Locality & Commercial Landing Pages:** Rich, non-thin pages with Dehradun local context, municipal vs district distinction, price band commentary (sourced/updated transparently), connectivity, and live matching inventory.
6. **Requirement Submission Forms:** "Post Your Buying Requirement" and "Post Your Rental Requirement" workflows for capturing high-intent leads even when exact inventory is not yet matched.

---

## 6. Administration Module Requirements (Documented Architecture; Phased Build)

The admin system must be strictly separated behind authentication & RBAC and include 17 planned modules:
1. Dashboard (inventory counts, verification queue, recent leads, status breakdown)
2. Property Management (CRUD, canonical ID, multi-locale editor, status transitions)
3. Property Categories Management
4. Locality Management (hierarchies, city vs district flags, indexability toggles)
5. Owner Management (protected PII, linked properties)
6. Agent Management (channel partner profiles, RERA agent IDs, active status)
7. Builder / Developer Management (developer profiles, project associations)
8. Listing Verification Queue (checklist for Ownership, MDDA, UKRERA, Sec 143, Physical visit + private doc viewer)
9. Property Media Manager (public images, WebP/AVIF conversion, alt text per language, pHash computation)
10. Lead Management (canonical lead profiles, buyer/rental requirements, assignment)
11. Enquiry Tracking (per-listing, WhatsApp/call/form source logs, status pipeline)
12. Content Management (locality guides, buyer guides, FAQs)
13. Multilingual Content Manager (translation completeness tracker across `en-IN`, `hi-IN`, `hi-Latn-IN`)
14. SEO Management (titles, meta descriptions, canonicals, index/noindex flags, 301/410 redirects)
15. User Roles & Permissions (RBAC matrix)
16. Audit Logs (immutable log of state changes, verification decisions, document accesses, logins)
17. System Settings (contact numbers, WhatsApp templates, default disclaimers, static rebuild trigger)

---

## 7. Non-Functional Requirements Summary

- **Performance:** Mobile-first, Core Web Vitals targets (LCP ≤ 2.5s, INP ≤ 200ms, CLS ≤ 0.1 on 4G mobile). Minimal client-side JS; zero heavy SPA framework overhead on public pages.
- **Security:** Strict RBAC, Argon2id password hashing, CSRF tokens, prepared SQL statements, rate limiting, anti-spam protection, private documents stored outside web root, zero public exposure of admin routes or customer PII.
- **Accessibility & Typography:** Semantic HTML5, Devanagari script legible rendering (`Noto Sans Devanagari` / system fallback strategy with `font-display: swap`), WCAG 2.1 AA contrast & keyboard focus.
- **Hosting Fit:** Must run cleanly inside Hostinger Business Shared Web Hosting CPU, RAM, NPROC, timeout, and inode boundaries.
