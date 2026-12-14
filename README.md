# PropertiesInDehradun.in

**Brand:** Properties in Dehradun  
**Domain:** https://propertiesindehradun.in  
**Owner:** Ankit Rawat  
**Repository:** https://github.com/ankitrawatcom/propertiesindehradun  
**Current Phase:** Phase 0 — Strategy, Architecture, Hosting Feasibility, SEO & Foundation  

---

## Overview

**PropertiesInDehradun.in** is a multilingual (English, Hindi, Hinglish) hybrid real-estate marketplace and property discovery platform focused on **Dehradun, Uttarakhand** and surrounding growth corridors.

The platform supports both **Sales** and **Rentals** across:
- Residential plots and residential land
- Flats and apartments
- Independent houses and duplexes
- Residential villas and luxury homes
- Vacation homes, holiday homes, and second homes

It operates on a **hybrid marketplace model** supporting:
1. Business-owned properties
2. Directly represented properties
3. Verified individual property owners
4. Builders and developers
5. Property agents and channel partners

---

## Recommended Architecture (Phase 0 Decision)

Designed specifically for **Hostinger Business Shared Web Hosting** constraints (LiteSpeed Web Server, PHP 8.x, MySQL/MariaDB, no VPS root access, shared NPROC/inode ceilings, no Redis/Docker/persistent daemons):

- **Public Frontend:** Astro (Static-First SSG) + TypeScript + Tailwind CSS (`/en/`, `/hi/`, `/hinglish/`)
- **Dynamic Backend & Admin API:** PHP 8.2/8.3+ (strictly typed, Composer autoloading, PDO prepared statements) serving `/api/v1/*` and isolated admin routes
- **Database:** MySQL 8.0+ / MariaDB (`utf8mb4_unicode_ci` for Devanagari + Roman script support)
- **Private Document Storage:** Outside `public_html/` (`storage/private_docs/`) with RBAC-gated PHP streaming

See [TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) and [HOSTINGER_COMPATIBILITY_AUDIT.md](docs/HOSTINGER_COMPATIBILITY_AUDIT.md) for full justification and option comparisons.

---

## Planned Repository Structure

> Note: During Phase 0, only documentation and repository configuration exist. Application folders (`src/`, `api/`, `database/`, `tests/`, `scripts/`) will be created in Phase 1+.

```text
propertiesindehradun/
├── .github/                  # CI checks, lint/build workflows (Phase 1+)
├── docs/                     # Phase 0 & living architecture, SEO, DB, security docs
├── public/                   # Static assets, robots.txt, non-compiled media (Phase 1+)
├── src/                      # Astro + TypeScript + Tailwind frontend (Phase 1+)
├── api/                      # PHP 8.x JSON API, admin controllers, services (Phase 1+)
├── database/                 # SQL migrations & seed scripts (Phase 1+)
├── scripts/                  # Build, sitemap, media & verification scripts (Phase 1+)
├── tests/                    # Unit, integration, schema & SEO tests (Phase 1+)
├── .gitignore
└── README.md
```

---

## Phase 0 Documentation Index

| Document | Purpose |
|---|---|
| [Project Charter](docs/PROJECT_CHARTER.md) | Vision, scope, stakeholders, authority boundaries, governance |
| [Business Requirements](docs/BUSINESS_REQUIREMENTS.md) | Hybrid marketplace rules, user personas, functional & non-functional PRD |
| [Hostinger Compatibility Audit](docs/HOSTINGER_COMPATIBILITY_AUDIT.md) | Shared hosting audit matrix, limits, and account verification checklist |
| [Technical Architecture](docs/TECHNICAL_ARCHITECTURE.md) | Option A/B/C comparison, recommended stack, caching, deployment |
| [Database Architecture](docs/DATABASE_ARCHITECTURE.md) | Normalized MySQL ERD, tables, localization, indexing, retention |
| [SEO Strategy](docs/SEO_STRATEGY.md) | Technical SEO, schema.org, AI search readiness, indexation rules |
| [Keyword Research](docs/KEYWORD_RESEARCH.md) | EN/HI/Hinglish keyword clusters, intent, locality & keyword-to-page map |
| [Competitor Analysis](docs/COMPETITOR_ANALYSIS.md) | National portals, local developers, vacation home sites, differentiation |
| [Multilingual Architecture](docs/MULTILINGUAL_ARCHITECTURE.md) | `/en/`, `/hi/`, `/hinglish/` routing, hreflang, canonicals, sitemaps |
| [Property Lifecycle](docs/PROPERTY_LIFECYCLE.md) | Status workflow, verification, duplicate detection, UKRERA/MDDA rules |
| [Security Requirements](docs/SECURITY_REQUIREMENTS.md) | Auth, RBAC, CSRF, uploads, private docs, PII protection, backups |
| [Analytics Plan](docs/ANALYTICS_PLAN.md) | GSC, GA4 event taxonomy, lead attribution, privacy compliance |
| [Implementation Roadmap](docs/IMPLEMENTATION_ROADMAP.md) | Phased delivery plan, dependencies, acceptance criteria |
| [Open Decisions](docs/OPEN_DECISIONS.md) | Unresolved business, hosting, legal, and credential decisions |

---

## Strict Governance & Scope Notice

- **Phase 0 Status:** Documentation and local repository initialization only.
- **No Production Changes:** No files have been deployed to Hostinger, no DNS/SSL changes have been made, and no production databases exist or have been modified.
- **Never Commit Secrets:** `.env` files, credentials, private ownership documents, and customer PII must never be committed to Git.
