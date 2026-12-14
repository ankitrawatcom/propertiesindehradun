# Page Template Specifications — PropertiesInDehradun.in

**Document Status:** Phase 1 Blueprint (Templates A through H)  
**Target Framework:** Astro Layouts & Components (`src/layouts/`, `src/components/`)

---

## Template A: Homepage (`/en/`, `/hi/`, `/hinglish/`)
- **Layout:** Full-width alternating `#FBF9F5` / `#F2EDE3` bands inside `max-w-[1200px]` containers.
- **Structure:** Defined section-by-section in [HOMEPAGE_BLUEPRINT.md](HOMEPAGE_BLUEPRINT.md) (Hero Discovery Console, Featured Grid, Category Grid, Localities Grid, Trust Pillars, Buyer/Owner Split, Regulatory Guides, Conditional Market Notes, FAQ Accordion, Final CTA, Footer).
- **Zero-Backend Behavior:** Discovery console routes directly to matching static category/locality pages (or activates optional client-side browse filtering).

---

## Template B: Property Listing / Category Page
*(Applies to Sale, Rent, Plots, Flats, Apartments, Independent Houses, Villas, Vacation Homes)*

1. **Breadcrumb Bar:** `Home > Buy/Rent > {Category Name}` (`BreadcrumbList` JSON-LD).
2. **Category Header Block:** Single `<h1>` matching primary search intent, concise 40–60 word Dehradun market overview (direct-answer style), live count of active matching listings (`"Showing 8 active properties"`), and transparent note on area units/verification.
3. **Sub-Navigation & Optional Static Filter Bar:**
   - Quick links to related sub-categories and top localities with inventory in this category.
   - *(Optional Phase 3 enhancement)* Pure client-side filter controls (Locality, Budget band, BHK, Verified-only) filtering rendered DOM/JSON cards without server calls.
4. **Property Card Grid:** 3 columns desktop / 2 tablet / 1 mobile (`16px`–`24px` gap).
   - **Empty-State Rule:** If a category temporarily has `0` active listings, display an honest *"No active verified listings in this category right now"* notice + WhatsApp requirement CTA + related active categories (never show fake "Sold" or placeholder listings as active!).
5. **Bottom Category Buying Context & FAQs:** Original editorial context (e.g., plot MDDA/Section 143 checks on the Plots page; gated maintenance/RERA checks on Apartments) + 3–4 localized FAQs (`FAQPage` schema).

---

## Template C: Property Detail Page (PDP)

### Desktop Layout (2-Column: `65%` Main Content Left / `35%` Sticky Enquiry & Attribution Rail Right) & Mobile Single-Column Visual Order

**Exact Visual Order (Mandatory Sequence):**

1. **Breadcrumb Bar** (`Home > Sale/Rent > Locality > Property Title`)
2. **Property Title (`<h1>`)** — Clear, factual title in active language (plus `PID-DDN-xxxxxx` reference pill)
3. **Location Line** — `Sub-locality, Locality, Dehradun, Uttarakhand` + municipal/district classification tag
4. **Main Gallery** — Primary `16:9` / `4:3` optimized photo + interactive thumbnail strip + accessible lightbox + optional floor plan/video tab
5. **Price Block** — Asking Price (`₹1.25 Cr`) or Monthly Rent (`₹28,000/month` + security deposit if rent), `Negotiable` indicator if true, plus per-unit context where factual
6. **Property Specifications Grid** — Structured definition list (`<dl>`): Property Category, Transaction Type, Plot/Carpet/Built-up Area + **exact declared unit verbatim** (with explicit caveat if `bigha`/`biswa`/`nali` estimate shown), Bedrooms, Bathrooms, Balconies, Furnishing, Parking, Facing, Road Width (ft), Construction Status, Possession Status
7. **Description** — Natural localized description + structured bulleted Highlights
8. **Amenities** — Clean icon+label grid mapped from standardized `amenities` keys (only listed amenities shown)
9. **Location Information** — Locality character summary, nearby transit/landmarks, approximate map area context (locality centroid or approximate corridor—never exposing private exact coordinates), and link to the full Locality Guide
10. **Regulatory Disclosures** — Dedicated bordered disclosure card:
    - UKRERA Status (`Registered` + public `ukrera_reg_no`, `Exempt`, `Not Applicable`, or `Unverified`)
    - MDDA Approval Status (`Approved & Checked` + permit ref, `Outside MDDA Limits`, or `Unverified`)
    - Land-Use Status (`Residential Sanctioned`, `Section 143 Converted`, `Agricultural / Restricted`, or `Unknown`)
    - Standard non-legal-advice disclaimer (`"Buyers should independently verify title, Khatauni, MDDA & UKRERA records before any transaction."`)
11. **Verification Information** — Shows `Verified` status + `Last Verified Date` + checked scopes **ONLY** when `verification.is_verified === true`; otherwise displays `"Verification Pending / Unverified — Seller-provided details"` transparently
12. **Listing Source & Attribution** — Explicit badge & explanation of who is offering the property (`Business-Owned`, `Directly Represented by Properties in Dehradun`, `Individual Owner Listing`, `Builder / Developer Project`, or `Agent / Channel Partner Listing` + `entity_name`)
13. **WhatsApp Enquiry & Click-to-Call (Primary CTAs)** —
    - Desktop: Placed in sticky right-hand summary rail alongside Price/Source/Verification AND repeated cleanly below Regulatory Disclosures.
    - Mobile: Shown inline immediately after Price/Specs AND anchored in the accessible sticky bottom bar:
      - **WhatsApp Enquiry (`wa.me`):** Pre-filled with `PID-DDN-xxxxxx`, title, price, and canonical URL in active language.
      - **Click-to-Call (`tel:`):** Direct dial CTA.
      - **Email Enquiry (`mailto:`):** Secondary text link.
14. **Similar Properties** — Up to 3 active `published` listings matching same locality or category+budget band (`0` fabricated placeholders if fewer exist).

---

## Template D: Locality Landing Page (`/{locale}/localities/{slug}/`)
1. **Breadcrumb & `<h1>`:** `{Locality Name}, Dehradun — Properties, Prices & Area Guide`
2. **Direct-Answer Summary Box (AI & Reader Ready):** 40–60 words summarizing zone classification (*Dehradun Municipal* vs *MDDA Planning Area* vs *Outer District*), property mix, and buyer fit.
3. **Key Locality Snapshot Table:** Zone Type, Typical Property Types, Connectivity Highlights, Regulatory Note (MDDA / Rural / Sec 143).
4. **Active Properties in `{Locality}`:** Grid of matching `published` cards (or honest empty-state + nearby locality links).
5. **In-Depth Area Guide:** Character, lifestyle, pros & buyer considerations, connectivity (airport/rail/highway), and local context (preserving municipal vs outer district boundaries).
6. **Locality FAQs & Adjacent Localities Internal Links.**

---

## Template E: Property Buying Guide (`/{locale}/guides/buying-.../`)
- Reading container (`max-w-[760px]` + optional Desktop Table of Contents rail).
- Visible **Author**, **Reviewer**, **Published Date**, and **Last Updated Date**.
- Step-by-step Dehradun buying checklist: Budget planning, Municipal vs Outer District rules, UKRERA (`ukrera.uk.gov.in`), MDDA (`mddaonline.in`), *Khatauni* (`bhulekh.uk.gov.in`), Section 143, Uttarakhand 250 sq.m non-domicile cap, Stamp Duty/Registry verification, and CTA to browse verified properties.

---

## Template F: Property Rental Guide (`/{locale}/guides/renting-.../`)
- Reading layout matching Template E.
- Covers Dehradun rental corridors (student hubs like Prem Nagar/Clement Town, IT Park/Sahastradhara Rd, family hubs like Jakhan/Vasant Vihar/Dalanwala), typical security deposit & lease agreement practices, furnishing checklists, police/tenant verification awareness, and CTA to Rental listings.

---

## Template G: About Page (`/{locale}/about/`)
- Brand story & mission (*Properties in Dehradun*), explicit explanation of the **5-role hybrid marketplace**, explanation of our verification standards (never claiming unverified approvals), Dehradun/Uttarakhand local knowledge commitment, zero fake testimonials/ratings, and links to Contact & Guides.

---

## Template H: Contact Page (`/{locale}/contact/`)
- Direct zero-backend contact channels:
  1. **WhatsApp Desk** (separate quick buttons for *Buying Enquiry*, *Rental Enquiry*, *List a Property*).
  2. **Phone Desk** (`tel:` + operating hours).
  3. **Email Desk** (`mailto:` structured templates).
- **How to Submit a Property for Listing:** Clear checklist of facts & offline documents owners/builders/agents should share via WhatsApp/Email for review (explaining that listings undergo offline review before publication—never automated public self-posting).
- Business jurisdiction note (Dehradun, Uttarakhand) + office address *(only if confirmed by owner in `OD-05`)*.
