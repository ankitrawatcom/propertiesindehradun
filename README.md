# PropertiesInDehradun.in

**Brand:** Properties in Dehradun  
**Domain:** https://propertiesindehradun.in  
**Owner:** Ankit Rawat  
**Repository:** https://github.com/ankitrawatcom/propertiesindehradun  
**Current Phase:** Phase 0 — Strategy, Static Content Architecture, Hosting Feasibility & SEO Foundation  

---

## Overview

**PropertiesInDehradun.in** is a prompt-driven, static-first, multilingual (English, Hindi, Hinglish) real-estate marketplace and property discovery website focused on **Dehradun, Uttarakhand** and surrounding growth corridors.

The platform supports both **Sales** and **Rentals** across:
- Residential plots and residential land
- Flats and apartments
- Independent houses and duplexes
- Residential villas and luxury homes
- Vacation homes, holiday homes, and second homes

It operates on a **hybrid marketplace model** clearly distinguishing:
1. Business-owned properties
2. Directly represented properties
3. Verified individual property owners
4. Builders and developers
5. Property agents and channel partners

---

## Final Architecture Decision (Phase 0 Revision)

Per the owner's final architecture decision, **this project has NO custom backend, NO database, NO authentication/RBAC, and NO custom admin dashboard**. It is built as a pure static site maintained through **Google Antigravity** and Git:

- **Framework:** Astro (`output: 'static'` — Static Site Generation)
- **Language & Styling:** TypeScript (strict mode) + Tailwind CSS
- **Data & Content Store:** Astro Content Collections (`src/content/` YAML/Markdown files validated via Zod schemas in Git)
- **Maintenance Workflow:** Prompt-driven property, translation, and SEO management via Google Antigravity + Git pull requests/commits
- **Hosting Target:** Hostinger Business Shared Web Hosting (`public_html/` static files served by LiteSpeed)

See [TECHNICAL_ARCHITECTURE.md](docs/TECHNICAL_ARCHITECTURE.md) and [CONTENT_ARCHITECTURE.md](docs/CONTENT_ARCHITECTURE.md) for complete specifications.

---

## Planned Repository Structure

> Note: Phase 0 contains documentation and Git configuration only. Application folders (`src/`, `public/`, `scripts/`, `tests/`) will be created in Phase 1+.

```text
propertiesindehradun/
├── .github/                  # CI lint, Zod validation, Astro build & SEO checks (Phase 1+)
├── docs/                     # Phase 0 & living strategy, architecture, SEO & governance docs
├── public/                   # Static assets, robots.txt, favicons (Phase 1+)
├── src/
│   ├── assets/               # Source property images optimized at build time (Phase 1+)
│   ├── components/           # Astro UI components & localized layouts (Phase 1+)
│   ├── content/              # Astro Content Collections (properties, localities, categories, guides)
│   ├── data/                 # Static config, amenities dictionary, redirects map (Phase 1+)
│   ├── i18n/                 # UI strings for en-IN, hi-IN, hi-Latn-IN (Phase 1+)
│   └── pages/                # Static routes (/, /en/, /hi/, /hinglish/) (Phase 1+)
├── scripts/                  # Duplicate-check, translation-completeness & SEO validators (Phase 1+)
├── tests/                    # Schema, SEO, canonical/hreflang & build tests (Phase 1+)
├── .gitignore
└── README.md
```

---

## Phase 0 Documentation Index

| Document | Purpose |
|---|---|
| [Project Charter](docs/PROJECT_CHARTER.md) | Vision, scope, static-first mandate, governance |
| [Business Requirements](docs/BUSINESS_REQUIREMENTS.md) | Hybrid marketplace rules, user personas, static PRD & prompt-driven workflow |
| [Hostinger Compatibility Audit](docs/HOSTINGER_COMPATIBILITY_AUDIT.md) | Shared hosting audit scoped to static `public_html` deployment |
| [Technical Architecture](docs/TECHNICAL_ARCHITECTURE.md) | Astro + TypeScript + Tailwind + Content Collections SSG architecture & build pipeline |
| [Content Architecture](docs/CONTENT_ARCHITECTURE.md) | Canonical property files, Zod schemas, local units, media & validation checks |
| [SEO Strategy](docs/SEO_STRATEGY.md) | Technical SEO, schema.org, AI search readiness, indexation rules |
| [Keyword Research](docs/KEYWORD_RESEARCH.md) | EN/HI/Hinglish keyword clusters, intent, locality & keyword-to-page map |
| [Competitor Analysis](docs/COMPETITOR_ANALYSIS.md) | National portals, local developers, vacation home sites, differentiation |
| [Multilingual Architecture](docs/MULTILINGUAL_ARCHITECTURE.md) | `/en/`, `/hi/`, `/hinglish/` routing, hreflang, canonicals, sitemaps |
| [Property Lifecycle](docs/PROPERTY_LIFECYCLE.md) | Status transitions, verification rules, UKRERA/MDDA checks, duplicate guardrails |
| [Security Requirements](docs/SECURITY_REQUIREMENTS.md) | Static surface hardening, Git/PII hygiene, headers, build & supply-chain safety |
| [Analytics Plan](docs/ANALYTICS_PLAN.md) | GSC, GA4 event taxonomy, UTM/CTA tracking without a custom backend |
| [Implementation Roadmap](docs/IMPLEMENTATION_ROADMAP.md) | Backend-free phased delivery plan, milestones & acceptance criteria |
| [Open Decisions](docs/OPEN_DECISIONS.md) | Unresolved business, hosting, branding, and integration decisions |

---

## Strict Governance & Scope Notice

- **Phase 0 Status:** Documentation and local repository setup only. No application code has been written yet.
- **No Production Changes:** No files have been deployed to Hostinger, and no DNS/SSL or hosting configuration changes have been made.
- **Never Commit Sensitive Data:** `.env` files, credentials, private ownership documents (title deeds, ID proofs), and private customer PII must never be committed to Git.
