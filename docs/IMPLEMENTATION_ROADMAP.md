# Implementation Roadmap — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Master Plan (Static-First, Prompt-Driven)  
**Prerequisite Gate:** Owner sign-off on Phase 0 revised docs and blocking items in [OPEN_DECISIONS.md](OPEN_DECISIONS.md).  
**Excluded by Decision:** No PHP, Node API, MySQL, auth/RBAC, admin dashboard, or backend CRM milestones exist in this roadmap.

---

## Phase Overview

| Phase | Name | Primary Deliverable | Depends On |
|---|---|---|---|
| **Phase 0** | Strategy, Static Content Architecture & SEO *(Complete)* | 14 Phase 0 docs on `phase-0/foundation-architecture` | — |
| **Phase 1** | Product Experience, Design System & Blueprint *(Current — Complete)* | 10 Phase 1 UX, UI, template, workflow & SEO blueprint docs | Phase 0 sign-off |
| **Phase 2** | Astro Technical Scaffold & Multilingual Design System | Astro + TS + Tailwind scaffold, Zod Content Collections, CLI validators, `/`, `/en/`, `/hi/`, `/hinglish/` shells & Homepage | Phase 1 review + Open Decisions (`OD-03`, `OD-04`, `OD-05`, `OD-10`) |
| **Phase 3** | Static Property Engine & Discovery | Property Detail Pages, property cards, optimized image pipeline, WhatsApp/Call/Mailto CTAs, optional client-side filter | Phase 1 & 2 |
| **Phase 4** | SEO Landing Pages & Content Hub | 10 commercial hubs, Wave 1–3 locality guides, MDDA/UKRERA/Bhoo Kanoon guides, Schema.org, sitemaps, `.htaccess` redirects | Phase 2 & 3 |
| **Phase 5** | Prompt-Driven Operations, QA & Analytics | End-to-end Antigravity property-addition playbook, GA4/GSC prep, WCAG 2.1 AA, CWV ≥ 90, SEO/link/hreflang test suite | Phases 1–4 |
| **Phase 6** | Authorized Production Deployment | Hostinger `public_html/` static verification, SSL/canonical check, deploy `dist/`, live GSC sitemap submission *(requires explicit written authorization)* | Phase 5 + Owner sign-off |

---

## Detailed Milestones & Acceptance Criteria

### Phase 1: Technical Foundation & Structured Content Architecture
- **Scope:** Initialize Astro (`output: 'static'`) + TypeScript (strict) + Tailwind CSS; define `src/content/config.ts` Zod schemas (`properties`, `localities`, `categories`, `guides`); build Node/TS CLI validators (`validate:content`, `check:duplicates`, `check:translations`); configure GitHub Actions CI (`astro check`, validation scripts, `astro build`).
- **Acceptance Criteria:**
  - Sample valid/invalid property YAML tests verify Zod rejects missing units, invalid IDs, or `is_verified: true` without `last_verified_at`.
  - Duplicate-check script flags matching locality/category/price/area candidates during local check.
  - Zero backend servers, databases, or runtime APIs in dependencies.

### Phase 2: Design System & Multilingual Homepage
- **Scope:** Custom Dehradun real-estate design system (non-generic visual identity, mobile-first); `Noto Sans Devanagari` + Latin sans typography; localized navigation, property cards, trust badges, footer, and language switcher; `/` gateway + `/en/`, `/hi/`, `/hinglish/` homepages.
- **Acceptance Criteria:**
  - Zero horizontal overflow or Devanagari glyph clipping across 360px–1440px viewports.
  - Self-referencing canonicals and reciprocal `hreflang` pass automated HTML validation.

### Phase 3: Static Property Listing Engine & Zero-Backend Enquiry Flow
- **Scope:** Static Property Detail Pages (`/{locale}/property/{slug}/`) across EN/HI/Hinglish; `astro:assets` responsive WebP/JPEG image pipeline with EXIF stripping check; regulatory & unit disclosure blocks; pre-filled WhatsApp, Click-to-Call, and Mailto enquiry CTAs; optional progressive client-side filtering over build-time static JSON index (only if approved).
- **Acceptance Criteria:**
  - Canonical `PID-DDN-xxxxxx` generates accurate localized pages without duplicating underlying property data.
  - `sold`/`rented` listings vanish from active grids and display clear availability notices (`SoldOut` schema); `withdrawn` listings map cleanly to `.htaccess` redirects.
  - Non-silent display verified for `bigha`, `biswa`, and `nali`.

### Phase 4: SEO Landing Pages, Locality Hubs & Editorial Guides
- **Scope:** All 10 commercial category pages across 3 languages; Wave 1 locality guides (Rajpur Road, Sahastradhara Road, Jakhan, Dalanwala, GMS Road, Vasant Vihar, Mussoorie Road) + Waves 2–3 gated by `min_listings_to_index`; MDDA/UKRERA/Bhoo Kanoon/Pricing guides; Schema.org JSON-LD; segmented XML sitemaps + `robots.txt` + `public/.htaccess`.
- **Acceptance Criteria:**
  - Schema.org structured data passes validation with 100% parity against visible text and zero fabricated ratings/claims.
  - Empty/under-threshold locality pages remain `noindex, follow` (no thin-page index bloat).

### Phase 5: Prompt-Driven Workflow Playbook, Analytics & QA Hardening
- **Scope:** Document and test the Google Antigravity prompt-driven property add/update/translate workflow; integrate GA4 event hooks (pending owner Measurement ID); run Lighthouse mobile CWV audits, WCAG 2.1 AA accessibility checks, broken-link/hreflang crawls, and `npm audit`.
- **Acceptance Criteria:**
  - Lighthouse mobile scores ≥ 90 Performance, ≥ 95 Accessibility, ≥ 95 SEO on Home, Category, Locality, and PDP templates.
  - Zero broken internal links, zero missing `alt` attributes, zero PII or private documents in repository or `dist/`.

### Phase 6: Production Deployment Readiness *(Blocked Until Explicit Authorization)*
- **Scope:** Verify Hostinger `public_html/` path, inode baseline, SSL, and canonical host; upload compiled `dist/` via owner-approved method; submit `/sitemap-index.xml` in Google Search Console.
