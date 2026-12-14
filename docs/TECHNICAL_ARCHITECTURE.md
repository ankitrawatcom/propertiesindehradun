# Technical Architecture — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Final Architecture  
**Target Environment:** Hostinger Business Shared Web Hosting (`public_html/` Static Hosting)  
**Architecture Paradigm:** Prompt-Driven, Static-First Multilingual Website (Zero Custom Backend)

---

## 1. Architectural Mandate

Following Phase 0 feasibility review, the owner finalized a **zero-backend, prompt-driven static architecture** maintained through **Google Antigravity** and **GitHub**:

- **Frontend & Generator:** Astro (`output: 'static'` — pure Static Site Generation)
- **Language:** TypeScript (strict mode)
- **Styling:** Tailwind CSS (mobile-first design system with Devanagari + Latin typography)
- **Structured Content Layer:** Astro Content Collections (`src/content/`) validated at build time with TypeScript + Zod schemas
- **Production Output:** Pure static HTML, CSS, JavaScript, optimized WebP/AVIF/JPEG images, XML sitemaps, `robots.txt`, and `.htaccess` deployed into Hostinger `public_html/`

### Explicitly Excluded Components
To eliminate operational complexity, database administration, security attack surface, and shared-hosting runtime limits, this project **does NOT include**:
- PHP backend or server-side scripts
- Node.js runtime API server or Astro SSR server
- MySQL, PostgreSQL, SQLite runtime, Supabase, Firebase, or WordPress
- Custom user authentication, login, registration, or RBAC
- Custom web-based admin dashboard or backend CRM
- Server-side property search API
- Background workers, message queues, or server cron daemons

---

## 2. System Architecture & Prompt-Driven Workflow

```mermaid
flowchart TD
    OWNER["Owner Prompt + Photos + Verified Facts<br/>(via Google Antigravity)"] --> AGY["Google Antigravity Workspace<br/>1. Validate missing facts (no invention)<br/>2. Run duplicate check script<br/>3. Author canonical YAML + EN/HI/Hinglish copy<br/>4. Optimize & strip EXIF from images"]
    AGY --> VALIDATE["Local Checks<br/>Zod Schema + Translation Completeness<br/>+ astro check + astro build + SEO Lint"]
    VALIDATE --> GIT["GitHub Repository<br/>(Feature Branch -> Review -> main)"]
    GIT --> DIST["Static Build Artifact (dist/)<br/>HTML + CSS + Optimized Media + Sitemaps + .htaccess"]
    DIST -->|"Authorized Deploy Only"| HOST["Hostinger Business public_html/<br/>(LiteSpeed Static Serving + HTTPS)"]
    HOST --> USER["Public Visitors & Search Crawlers<br/>(/en/, /hi/, /hinglish/ + WhatsApp / Call / Mailto CTAs)"]
```

---

## 3. Layer-by-Layer Technical Specification

### 3.1 Static Rendering & Routing (`src/pages/`)
- Astro builds deterministic static routes at compile time (`output: 'static'`):
  - `/` — Language-neutral gateway (`x-default`)
  - `/en/`, `/hi/`, `/hinglish/` — Localized homepages
  - `/{locale}/{category-slug}/` — Sale, rental, and property-type landing pages
  - `/{locale}/localities/{locality-slug}/` — Index-gated Dehradun locality hubs
  - `/{locale}/property/{localized-slug}/` — Canonical Property Detail Pages
  - `/{locale}/guides/{guide-slug}/` — Buyer, regulatory, and market guides
- **Zero Server Runtime:** LiteSpeed serves static `.html` files directly from disk/cache with sub-50ms TTFB and full immunity to traffic or crawler bursts.

### 3.2 Optional Progressive Client-Side Filtering
- Primary discovery relies on crawlable static category, transaction, and locality pages.
- If interactive filtering (e.g., filtering visible cards by BHK, budget band, or locality on a browse page) is enabled in Phase 3, it runs **100% client-side in TypeScript** against a pre-built static JSON catalog (`listings-index.{locale}.json`) generated during `astro build`—requiring zero server APIs or databases.

### 3.3 Image Optimization & Asset Pipeline
- Source property photos are stored locally in `src/assets/properties/{pid}/` after stripping sensitive EXIF metadata (such as GPS coordinates).
- Astro's built-in `astro:assets` (`<Picture />` / `<Image />` powered by Sharp at build time) compiles responsive image widths (e.g., `480w`, `960w`, `1600w`) in `WebP` + `JPEG` fallback (or `AVIF` selectively while keeping total file/inode count lean).
- Resulting optimized images are emitted into `dist/_astro/` inside `public_html/`.

### 3.4 Zero-Backend Lead Generation
- **WhatsApp Enquiry Links (`https://wa.me/<number>?text=...`):** Dynamically pre-filled at build time in English, Hindi, or Hinglish with Property ID (`PID-DDN-xxxxxx`), title, asking price/rent, and canonical URL.
- **Click-to-Call (`tel:+91...`):** Direct mobile call CTAs.
- **Email Enquiry (`mailto:`):** Pre-populated subject and property reference.
- *(Optional Future Evaluation)* If the owner later chooses to embed an HTML enquiry form, only a static-compatible third-party form endpoint (e.g., Formspree / Web3Forms) may be evaluated as an [Open Decision](OPEN_DECISIONS.md)—never a custom backend.

### 3.5 Redirects, Caching & Headers (`.htaccess`)
- A build-generated or version-controlled `.htaccess` file in `public/` handles:
  - Forced `HTTPS` and canonical host (`propertiesindehradun.in` vs `www` — see `OPEN_DECISIONS.md`).
  - `301` / `410` lifecycle redirects generated from `src/data/redirects.json` (preserving SEO equity when properties are withdrawn or URLs change).
  - Immutable caching (`Cache-Control: max-age=31536000, immutable`) for hashed `/_astro/*` CSS/JS/images and short cache (`max-age=300`) for HTML & sitemaps.
  - Security headers (`X-Content-Type-Options`, `X-Frame-Options`, `Referrer-Policy`, `Content-Security-Policy`).

### 3.6 Deployment & Backup Approach
- **Deployment:** Static `dist/` contents are built either in CI (GitHub Actions) or locally and uploaded cleanly to Hostinger `public_html/` (via authorized SSH/rsync, SFTP, or Hostinger Git static build pipeline). `node_modules/` and `src/` are never served publicly.
- **Backup:** GitHub is the complete versioned backup for all structured property data, localized copy, configuration, and scripts. High-resolution source media and offline legal verification documents should additionally be backed up off-GitHub (e.g., owner's local + encrypted cloud drive).
