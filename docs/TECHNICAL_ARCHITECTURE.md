# Technical Architecture — PropertiesInDehradun.in

**Document Status:** Phase 0 Recommended Architecture  
**Target Environment:** Hostinger Business Shared Web Hosting  

---

## 1. Architectural Options Evaluated

Per project governance, three candidate architectures were evaluated strictly against Hostinger Business Shared Web Hosting constraints (`NPROC=120`, `Entry Processes=60`, `120s` Node timeout, `600,000` inodes, no Docker/Redis/WebSockets/persistent workers).

### Option A: Astro Static-First Frontend + Managed Node.js Dynamic API
- **Model:** Astro (`output: 'static'`) for public pages + standalone Node.js (Express/Hono/Fastify) API for search, leads, and admin.
- **Constraint Friction:** On Hostinger shared hosting, serving static files from `public_html` and a Node API under the *same domain* (`propertiesindehradun.in/api/*`) requires `.htaccess` `mod_proxy` `[P]` rules (often disabled or unstable on shared tiers), OR forcing the API onto a subdomain (`api.propertiesindehradun.in`), adding CORS/SameSite cookie complexity and still sharing the 120 NPROC pool + 120s timeout + `node_modules` inode overhead.

### Option B: Full Astro SSR (`@astrojs/node`) + Node.js Backend
- **Model:** Astro `output: 'server'` running continuously as a Node.js web app handling every public page, search query, API call, and admin view.
- **Constraint Friction:** Every Googlebot crawl, AI crawler hit, or traffic spike executes inside the shared Node process pool (60 entry processes / 120 NPROC). No Redis for SSR fragment caching, `node_modules` consumes heavy inodes, 120s timeout risks build/export failures, and dynamic SSR yields higher TTFB than LiteSpeed static HTML. High risk of `503` under moderate SEO crawl spikes.

### Option C: Astro Static-First Frontend + PHP 8.2/8.3 & MySQL Backend (RECOMMENDED)
- **Model:**
  - **Public SEO & Discovery Layer:** **Astro + TypeScript + Tailwind CSS** compiled to pure static HTML/CSS/JS (`output: 'static'`) served natively by Hostinger's LiteSpeed Web Server (`public_html/`).
  - **Dynamic API, Live Search, Leads & Admin Layer:** **PHP 8.2/8.3+ (strict types, Composer PSR-4, PDO)** + **MySQL 8.0+ / MariaDB** running natively on Hostinger LiteSpeed LSAPI under `/api/v1/*` and `/admin/*` (or isolated `admin.` subdomain).
  - **Immediate Publishing Bridge (Zero-Wait Listing Availability):** When an admin publishes a new property between static rebuilds, `.htaccess` routes non-existent static property URLs to a lightweight PHP fallback renderer (`property-fallback.php`) that renders the exact same HTML structure and schema from MySQL (`200 OK`) until the next scheduled/CI Astro static rebuild bakes it into static HTML!

---

## 2. Architecture Comparison Matrix

| Criterion | Option A: Astro Static + Node API | Option B: Astro Full SSR (Node) | Option C: Astro Static + PHP/MySQL (Recommended) |
|---|---|---|---|
| **SEO & Crawlability** | High (static HTML for public pages) | Medium-High (SSR, but slower TTFB & 503 risk during deep crawls) | **Highest** (pre-rendered static HTML on LiteSpeed + instant fallback) |
| **Performance (CWV)** | High for static pages; cold-start/proxy lag on API | Medium (every page hits Node + MySQL) | **Highest** (sub-50ms static TTFB, zero Node cold-start, minimal JS) |
| **Hostinger Compatibility** | Medium (same-domain proxy `[P]` is fragile on shared plans) | Low-Medium (heavy NPROC/inode pressure; requires Node Web App verification) | **Native / Highest** (LiteSpeed + PHP + MySQL is Hostinger's core stack) |
| **Database Support** | MySQL via Node driver (`mysql2` / Drizzle) | MySQL via Node driver + pool limits | **Native PDO MySQL** (per-request fast connect/close, zero idle pool leak) |
| **Maintenance** | Two runtimes (Astro build + Node server daemon) | Single Node runtime, but fragile on shared process limits | **Clean separation:** static build artifact + stateless PHP scripts |
| **Security** | Same-site cookie/CORS issues if split across subdomains | Larger attack surface if SSR & admin share one Node server | **Strong:** static public surface + strict PHP RBAC + private storage outside `public_html` |
| **Resource Consumption** | Medium-High (`node_modules` inodes + Node RAM) | High (constant Node process + NPROC + `node_modules`) | **Lowest** (zero Node runtime on server; tiny PHP/Composer footprint) |
| **Deployment Complexity** | High (CI/CD + `.htaccess` proxy or subdomain DNS + Node restart) | Medium (hPanel Git deploy, must manage NPROC/timeouts) | **Low & Predictable** (CI builds `dist/` → atomic deploy; PHP deploys via Git/SFTP) |
| **Future Scalability** | Good (API can move to VPS) | Moderate (tight coupling to Astro Node server) | **High** (Astro frontend + versioned `/api/v1/*` JSON contract allows swapping PHP for Node/Go on a future VPS without touching frontend URLs) |

---

## 3. Recommended Stack Blueprint (Option C)

### 3.1 Frontend Layer (Build-Time Static Generation)
- **Framework:** Astro (latest stable v5.x+ at Phase 1 initialization) with `output: 'static'`.
- **Language:** TypeScript (strict mode).
- **Styling:** Tailwind CSS (mobile-first utility system, custom design tokens, Devanagari + Latin font stack).
- **Interactivity:** Minimal Vanilla JS / lightweight Astro Islands only where genuinely needed (e.g., search filter drawer, gallery lightbox, enquiry form validation, language switcher). Zero heavy React/SPA runtime shipped on content pages.
- **Build Data Source:** During Astro build (in CI or local/staging), a typed build script fetches published property/locality/editorial snapshots from the approved read-only export or MySQL snapshot and renders static HTML for `/en/`, `/hi/`, `/hinglish/`.

### 3.2 Backend & API Layer (Runtime on Hostinger)
- **Runtime:** PHP 8.2 / 8.3+ (`declare(strict_types=1);`), managed dependencies via Composer (kept minimal: e.g., `vlucas/phpdotenv` or lightweight custom env loader, `phpmailer/phpmailer` if SMTP needed, strict PSR-4 structure).
- **Database Access:** PHP `PDO` with `ATTR_EMULATE_PREPARES => false` and parameterized queries only.
- **Endpoints (`/api/v1/`):**
  - `GET /api/v1/properties` — Live multi-filter search & pagination (returns JSON for client-side dynamic filter views at `/{locale}/search/`).
  - `GET /api/v1/localities` — Active locality list & counts.
  - `POST /api/v1/enquiries` — Property enquiry, visit request, buyer/rental requirement intake (CSRF/origin check + honeypot + rate limiting + Turnstile/altcha if approved).
  - `POST /api/v1/events/cta` — Lightweight privacy-safe click-to-call / WhatsApp click attribution logging.
  - `POST /api/v1/auth/*` & `/api/v1/admin/*` — Authenticated RBAC endpoints for admin operations.
- **Immediate Listing Fallback:** `.htaccess` rule checks if a requested `/en/property/...` (or `/hi/...`, `/hinglish/...`) static file exists; if not, internally routes to `/api/public_fallback.php`, which queries MySQL for `status = 'published'` and renders matching HTML or returns proper `404`/`410`.

### 3.3 Database Layer
- **Engine:** MySQL 8.0+ / MariaDB 10.6+ (InnoDB, `utf8mb4` / `utf8mb4_unicode_ci`).
- **Migrations:** Versioned SQL migrations in `database/migrations/` applied via deterministic PHP migration runner CLI (run over SSH or controlled admin migration lock, never open publicly).

### 3.4 Image & Media Storage Strategy
- **Public Property Images:** Stored in `public_html/media/properties/{property_id}/` (generated at upload or build into **3 sizes**: `thumb-480w`, `card-960w`, `hero-1600w` in **WebP** + **JPEG** fallback; AVIF generated when server/CI supports it cleanly, keeping total file count under 6–8 files per image to protect the 600k inode cap).
- **Private Verification & Ownership Documents:** Stored **outside** `public_html` at `../private_storage/documents/{year}/{month}/{uuid}.enc` (or non-guessable UUID with strict `chmod 0640` and zero direct web access). Served **only** to authorized `Verification Reviewer` / `Super Admin` sessions via PHP `readfile()` streaming with audit logging (`Content-Disposition: inline/attachment`, `X-Content-Type-Options: nosniff`).

### 3.5 Authentication & Admin Dashboard
- **Admin UI:** Clean server-rendered PHP + TypeScript/Tailwind (or decoupled SPA served behind auth gate at `/admin/` or `admin.propertiesindehradun.in`), strictly `X-Robots-Tag: noindex, nofollow`.
- **Auth:** Email + Argon2id password hash, HTTP-only `Secure` `SameSite=Strict` session cookies backed by `user_sessions` table in MySQL, optional TOTP 2FA for `Super Admin` and `Verification Reviewer`.

### 3.6 Caching & Performance Architecture
- **Static HTML:** Cached at LiteSpeed server layer (`Cache-Control: public, max-age=300, stale-while-revalidate=3600` for HTML; `max-age=31536000, immutable` for hashed CSS/JS/media).
- **Dynamic Search API:** Short MySQL query-result file cache (`storage/cache/search/`, 60–120s TTL) invalidated on property publish/update, keeping DB load minimal without Redis.

### 3.7 Deployment & Rebuild Strategy
- **Code Deployment:** GitHub (`main` after PR review) → GitHub Actions builds Astro `dist/` + validates PHP syntax/tests → deploys static `dist/` and `api/` over SSH/rsync (or atomic release directory swap `releases/<sha>` → symlink `public_html` if Hostinger SSH permits, else clean `rsync --delete` excluding `media/` and `.env`).
- **Static Content Sync:** Scheduled GitHub Actions / Hostinger Cron triggers rebuild when listings/guides change (up to daily or on-demand webhook), while the PHP fallback route ensures **zero delay** between admin "Publish" and public URL availability.

### 3.8 Backup Strategy (3-2-1 Principle)
- **GitHub:** Complete source code, migrations, config templates, docs (ZERO secrets/PII/private docs).
- **Automated Daily MySQL Dump (Cron):** `mysqldump` compressed + GPG/AES encrypted, stored in `../private_storage/backups/` (7-day local rotation) AND synced off-host to owner-approved cloud object storage / Google Drive / local backup (Open Decision `OD-04`).
- **Media & Private Docs Backup:** Incremental `rsync` / off-host sync so Hostinger is never the sole copy.
