# Project Charter — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Charter (For Owner Review)  
**Project Name:** PropertiesInDehradun.in  
**Brand Name:** Properties in Dehradun  
**Domain:** `https://propertiesindehradun.in`  
**Owner:** Ankit Rawat  
**Repository:** `https://github.com/ankitrawatcom/propertiesindehradun` (default branch: `main`)  

---

## 1. Purpose & Vision

PropertiesInDehradun.in is being established as a long-term, locally grounded, multilingual real-estate discovery and lead-generation platform dedicated to **Dehradun, Uttarakhand** and its surrounding residential, investment, and second-home corridors.

Unlike generic national aggregators that suffer from stale listings, unverified claims, duplicate broker spam, and poor local regulatory context, **Properties in Dehradun** differentiates on:
1. **Transparency of Listing Source:** Clearly distinguishing business-owned inventory, directly represented inventory, verified individual owners, builders/developers, and agents/channel partners.
2. **Verification Integrity:** Never marking a property as verified, RERA-registered, or MDDA-approved without documented evidence reviewed by the owner/operator prior to publication.
3. **Trilingual Accessibility:** Native, non-machine-duplicated experiences in **English (`en-IN`)**, **Hindi (`hi-IN`)**, and **Hinglish (`hi-Latn-IN`)**.
4. **Search-First Static Architecture:** Built from day one for maximum speed, Google organic search visibility, Core Web Vitals, and accurate extraction by AI-powered search systems.

---

## 2. Confirmed Strategic & Architectural Decisions (Locked)

| Parameter | Confirmed Decision |
|---|---|
| Business Model | Hybrid marketplace (5 distinct listing source roles) |
| Brand Name | Properties in Dehradun |
| Transaction Scope | Property Sale + Property Rental |
| Property Categories | Plots/Land, Flats/Apartments, Independent Houses/Duplexes, Villas, Luxury Homes, Vacation/Holiday/Second Homes |
| Geographic Focus | Dehradun City, Dehradun District, and immediate surrounding corridors |
| Supported Languages | English (`en-IN`), Hindi (`hi-IN`), Hinglish (`hi-Latn-IN`) |
| **Application Architecture** | **Prompt-driven, static-first website (Astro + TypeScript + Tailwind CSS + Astro Content Collections, Static Site Generation)** |
| **Maintenance Model** | **Git-backed structured content maintained via Google Antigravity prompts** |
| **Backend / Database Policy** | **No custom backend, no MySQL/database, no PHP/Node server, no custom auth/RBAC/admin panel** |
| Hosting Infrastructure | Hostinger Business Shared Web Hosting (static `public_html` deployment) |
| Source Control | GitHub (`ankitrawatcom/propertiesindehradun`, `main` branch) |
| Current Execution Phase | Phase 0 (Planning, Architecture, SEO & Foundation) |
| Production Deployment | **Not authorized in Phase 0** |

---

## 3. Scope & Non-Scope

### In Scope
- Static multilingual public website (`/`, `/en/`, `/hi/`, `/hinglish/`): homepage, sale & rental category hubs, property type hubs, locality guides, buyer/legal guides, and canonical property detail pages.
- Git-versioned structured content files (Astro Content Collections) with strict TypeScript + Zod build-time validation.
- Prompt-driven workflows in Google Antigravity to add/update listings, author trilingual versions, verify mandatory fields, check duplicates/translations, and run static builds + SEO checks.
- Zero-backend lead generation: pre-filled WhatsApp enquiry links, click-to-call (`tel:`) links, pre-filled `mailto:` links, and optional zero-backend static form evaluation (if explicitly approved later).
- Optional progressive client-side filtering over pre-built static listing data.

### Explicitly Out of Scope (Prohibited by Owner Decision)
- Any custom backend server (PHP, Node.js API, Express, Next.js SSR, Laravel, etc.).
- Any custom database (MySQL, MariaDB, PostgreSQL, SQLite runtime, Supabase, Firebase).
- WordPress or third-party headless CMS.
- Custom authentication, user accounts, login, RBAC, or web-based admin dashboard.
- Backend CRM, server-side search API, background workers, queues, or WebSockets.
- Storing private ownership deeds, identity documents, or customer PII in GitHub or public hosting folders.
- Offering legal guarantees on land title, Section 143 status, MDDA approval, or UKRERA compliance.

---

## 4. Phase 0 Objectives & Exit Criteria

1. Local environment and GitHub repository verified.
2. Hostinger Business compatibility audited strictly for static `public_html` deployment.
3. Static-first Astro + TypeScript + Tailwind + Content Collections architecture documented.
4. Structured Content Collections schema & prompt-driven maintenance workflow documented.
5. Initial Dehradun SEO, keyword, and competitor research documented without fabricated metrics.
6. Multilingual URL, hreflang, and canonical strategy finalized.
7. Complete 15-document Phase 0 suite committed and pushed to `phase-0/foundation-architecture`.
8. Owner review and written sign-off on [OPEN_DECISIONS.md](OPEN_DECISIONS.md) before Phase 1 begins.

---

## 5. Governance & Authorization Rules

- **Production Isolation:** Zero production deployments, DNS modifications, SSL edits, hPanel changes, or file uploads may occur without explicit written authorization from the owner.
- **Branch Protection Workflow:** Work occurs on descriptive feature branches and merges to `main` only after review and owner approval.
- **Truthfulness Principle:** All property claims, legal statuses, structured data, and verification badges must reflect verified facts supplied by the owner. Never invent missing data.
