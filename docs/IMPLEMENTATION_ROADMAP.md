# Implementation Roadmap — PropertiesInDehradun.in

**Document Status:** Phase 0 Master Delivery Plan  
**Prerequisite Gate:** Owner approval of Phase 0 deliverables and resolution of blocking items in [OPEN_DECISIONS.md](OPEN_DECISIONS.md).

---

## Phase Overview

| Phase | Name | Primary Deliverable | Depends On |
|---|---|---|---|
| **Phase 0** | Strategy, Hosting Audit & Blueprint *(Current)* | 15 Phase 0 docs + GitHub feature branch | — |
| **Phase 1** | Technical Foundation & Local Stack | Repo scaffold, Hostinger SSH verification, DB schema migrations, CI pipeline | Phase 0 sign-off + Hosting SSH check |
| **Phase 2** | Design System & Multilingual Core | Trilingual UI tokens, Devanagari typography, `/en/`, `/hi/`, `/hinglish/` shells, Homepage | Phase 1 + Brand visual direction |
| **Phase 3** | Property Listing Engine & Search | Canonical property model, PDP templates, static + PHP fallback, live search API | Phase 1 & 2 |
| **Phase 4** | Admin Dashboard, Verification & Leads | RBAC auth, 17 admin modules (phased MVP first), private docs, duplicate detector, enquiry pipeline | Phase 1 & 3 |
| **Phase 5** | SEO Landing Pages & Editorial Hub | 10 commercial hubs, Wave 1–3 locality guides, buyer/RERA/Bhoo Kanoon guides, Schema.org, sitemaps | Phase 2 & 3 |
| **Phase 6** | Security, Analytics, QA & Launch Readiness | Pentest/security checklist, GA4/GSC wiring, CWV audit, backup dry-run, staging sign-off | Phases 1–5 |
| **Phase 7** | Authorized Production Deployment | DNS/SSL check, production DB migrate, deploy, GSC submit *(requires separate written authorization)* | Phase 6 + Explicit Owner Sign-Off |

---

## Detailed Milestones & Acceptance Criteria

### Phase 1: Technical Foundation
- **Scope:** Account-specific Hostinger SSH/hPanel verification; initialize Astro + TypeScript + Tailwind + PHP 8.x Composer project; MySQL migrations (`database/migrations/`); `.env.example`; GitHub Actions lint/build workflow.
- **Acceptance Criteria:**
  - All Hostinger checklist items verified (PHP extensions, DB connection, private storage path, inode baseline).
  - Migrations apply cleanly on clean MySQL 8/MariaDB; PHPUnit/Pest & TypeScript strict checks pass.

### Phase 2: Design System & Multilingual Homepage
- **Scope:** Custom visual design system (non-generic Dehradun editorial aesthetic); mobile-first navigation, property card, search bar, footer, forms; Devanagari + Latin font pairing; `/` language entry + localized `/en/`, `/hi/`, `/hinglish/` homepages.
- **Acceptance Criteria:**
  - Zero horizontal overflow or Devanagari glyph clipping on 360px mobile through 1440px desktop.
  - Reciprocal `hreflang` and self-canonicals pass automated HTML validator tests.

### Phase 3: Property Listing Engine & Search
- **Scope:** Property Detail Page (PDP) static generator + PHP instant fallback renderer; responsive WebP/JPEG image pipeline; `GET /api/v1/properties` indexed MySQL search; `/{locale}/search/` interactive filter UI (`noindex, follow`).
- **Acceptance Criteria:**
  - Newly published property resolves `200 OK` immediately via fallback and matches static build output.
  - Search endpoint responds < 150ms on seeded 5,000-property benchmark dataset; non-silent unit display verified for `bigha`/`biswa`/`nali`.

### Phase 4: Admin Dashboard, Verification, Leads & Content Management
- **Scope:**
  - *4A (MVP Core):* RBAC login + TOTP 2FA, Property CRUD + multi-locale editor, Owner/Agent/Builder/Authorization entities, Verification Queue + private doc upload/streaming, Duplicate Candidate Detector, Enquiry & Lead Management, Audit Logs.
  - *4B (Extended Modules):* Content/Editorial CMS, Multilingual completeness tracker, SEO Redirect manager, System Settings & Cron jobs (staleness alerts, session purge, encrypted DB backups).
- **Acceptance Criteria:**
  - Unauthenticated requests to `/admin/*`, `/api/v1/admin/*`, and `private_storage/` return `401`/`403`.
  - Cannot set `is_verified = 1` or `status = 'published'` without required authorization/verification workflow checks.
  - Duplicate candidate triggers on matching `phone_hash`, geo ≤ 100m, or image pHash without auto-merging.

### Phase 5: SEO Landing Pages & Content Hub
- **Scope:** All 10 commercial category pages across 3 languages; Wave 1 locality guides (Rajpur Road, Sahastradhara Road, Jakhan, Dalanwala, GMS Road, Vasant Vihar, Mussoorie Road) + Waves 2–3 gated by inventory/editorial readiness; regulatory & pricing guides (MDDA, UKRERA, Bhoo Kanoon, local units); full Schema.org JSON-LD + segmented XML sitemaps.
- **Acceptance Criteria:**
  - Rich Results / Schema validator passes with zero errors and 100% parity with visible page text.
  - Zero thin/empty locality pages indexed (`noindex` enforced below threshold).

### Phase 6: Security, Analytics & QA Hardening
- **Scope:** GA4 event taxonomy + GSC prep (pending owner IDs); automated accessibility (WCAG 2.1 AA), broken-link, canonical/hreflang, and Lighthouse mobile CWV audits; OWASP Top 10 / upload / SQLi / CSRF security test suite; backup & restore drill on staging.
- **Acceptance Criteria:**
  - Lighthouse mobile scores ≥ 90 Performance, ≥ 95 Accessibility, ≥ 95 SEO on sample Home, Locality, and PDP pages.
  - Backup restore test recovers full MySQL DB + private docs cleanly.

### Phase 7: Production Deployment Readiness *(Blocked Until Explicit Authorization)*
- **Scope:** Staging sign-off, owner authorization to touch DNS/SSL/Hostinger production, initial seed, live GSC sitemap submission, uptime monitoring.
