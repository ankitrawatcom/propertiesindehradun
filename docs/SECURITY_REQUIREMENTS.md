# Security, Privacy & Hygiene Requirements — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Security Model (Static-First, Zero-Backend)  
**Hosting Context:** Hostinger Business Shared Web Hosting (`public_html/` static files)

---

## 1. Security Posture Advantage of a Zero-Backend Static Site

Removing custom PHP/Node servers, SQL databases, user accounts, RBAC, and web admin panels eliminates entire classes of high-severity vulnerabilities by design:
- **Zero SQL Injection** (no database).
- **Zero Server-Side Auth / Session Hijacking / Privilege Escalation** (no runtime login or admin endpoints).
- **Zero Server-Side RCE / File Upload Exploits** (no public upload handlers on Hostinger).
- **Zero Database Breach Exposure** (no customer lead table or password hash table stored online).

Security therefore focuses on **Repository & PII Hygiene**, **Static Web Surface Hardening**, **Image Metadata Privacy**, and **Build / Supply-Chain Integrity**.

---

## 2. Repository & PII Hygiene (Critical Rules)

Because the GitHub repository holds the entire structured property catalog:
1. **Never Commit Private Documents:** Title deeds, *Khatauni* extracts, Aadhaar/PAN IDs, signed agency mandates, and bank/tax records MUST stay strictly offline in the owner's private encrypted storage—**never** inside GitHub or `public_html/`.
2. **Never Commit Customer or Owner Private PII:** Private owner phone numbers, personal home addresses, and private enquiry records must never be placed into `src/content/` unless an advertiser explicitly authorizes displaying a public business contact number.
3. **Never Commit Secrets:** API tokens, deployment SSH keys, or third-party form keys must never be committed (`.env` remains gitignored via [.gitignore](file:///C:/Users/Ankit/Desktop/propertiesindehradun/.gitignore)).
4. **Public Business Contact Routing:** Enquiry CTAs (`wa.me`, `tel:`, `mailto:`) route to official business contact channels rather than exposing private individual homeowner numbers directly on static pages.

---

## 3. Image Metadata & Privacy Protection

- **EXIF GPS Stripping:** Smartphone property photos frequently embed exact latitude/longitude GPS coordinates, camera serial numbers, and timestamps in EXIF headers.
- **Mandatory Control:** Before committing photos to `src/assets/properties/` (and reinforced during `astro:assets` Sharp re-encoding at build time), strip all EXIF/XMP/IPTC metadata so exact private residence coordinates are never leaked inside downloadable image files.

---

## 4. Public Static Web Surface Hardening (`.htaccess` & Build)

1. **HTTP Security Headers (via `public/.htaccess`):**
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY`
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: geolocation=(), microphone=(), camera=()`
   - Strict `Content-Security-Policy` allowing only self-hosted assets + explicitly approved analytics/map embeds (if any).
   - `Strict-Transport-Security` (enabled only after live HTTPS verification during deployment phase).
2. **XSS Prevention:** Astro escapes template expressions by default; any rich Markdown content in `guides/` or `localities/` avoids raw untrusted HTML injection (`allowDangerousHtml: false` in Markdown config).
3. **External Links:** All external outbound links (`wa.me`, `mddaonline.in`, `ukrera.uk.gov.in`, `bhulekh.uk.gov.in`) use `rel="noopener noreferrer"` when opening in new tabs.
4. **Optional Static Form Security (If Evaluated Later):** If a third-party static form endpoint is ever approved in `OPEN_DECISIONS.md`, require HTTPS submission, honeypot anti-spam field, domain allowlisting, and provider-side Turnstile/reCAPTCHA without exposing secret keys in client JS.

---

## 5. GitHub, Build & Supply-Chain Security

- **Access Control:** Enable hardware/app 2FA on the owner's GitHub account (`ankitrawatcom`) and Hostinger hPanel account.
- **Branch Protection:** Protect `main` so changes land via reviewed feature branches after automated CI checks pass.
- **Dependency Hygiene:** Pin exact dependency versions via `package-lock.json`, keep frontend npm dependencies minimal (Astro + Tailwind + TypeScript + Zod + sitemap integration), and run `npm audit` periodically before builds.
- **Secret Scanning:** Keep GitHub Secret Scanning / Push Protection enabled and validate zero secrets in CI prior to deployment.
