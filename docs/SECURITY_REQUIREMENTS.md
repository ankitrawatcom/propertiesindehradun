# Security Requirements & Controls — PropertiesInDehradun.in

**Document Status:** Phase 0 Security Architecture  
**Hosting Context:** Hostinger Business Shared Web Hosting (LiteSpeed + PHP 8.x + MySQL)

---

## 1. Security Architecture Boundaries

1. **Public Static Surface vs Authenticated Backend:** Public pages (`/en/`, `/hi/`, `/hinglish/`) are static HTML with zero database credentials or admin code. All mutations and private queries go through hardened PHP endpoints (`/api/v1/*`) and isolated admin routes (`/admin/*` or `admin.propertiesindehradun.in`).
2. **Zero Secrets in Repository:** `.env`, DB passwords, encryption keys, SMTP keys, and private keys live strictly outside `public_html/` (e.g., `../config/.env` with `chmod 600`) and are excluded via `.gitignore`.
3. **Zero PII / Private Document Exposure:** Customer phone numbers/emails and owner KYC/property deeds are never rendered in static HTML, public JSON APIs, sitemaps, or predictable `public_html/` URLs.

---

## 2. Authentication, Sessions & RBAC

### Authentication Controls
- **Password Hashing:** `password_hash($pw, PASSWORD_ARGON2ID)` (using PHP `sodium`/Argon2id). Minimum 12-character policy for internal staff.
- **Session Management:** Cryptographically random 256-bit tokens (`random_bytes(32)`), stored hashed (`SHA-256`) in `user_sessions`. Cookies set with `HttpOnly`, `Secure`, `SameSite=Strict`, `Path=/admin` (or isolated admin subdomain).
- **Session Lifecycle:** Idle timeout (30 min for high-privilege roles, 2h max), absolute 12h expiry, forced rotation on login/privilege change, instant server-side revocation.
- **MFA:** TOTP 2FA mandatory for `super_admin` and `verification_reviewer` before production launch.
- **Brute-Force Protection:** Per-IP + per-account exponential backoff and lockout logged to `audit_logs`.

### Role-Based Access Control (RBAC) Matrix

| Module / Capability | Super Admin | Ops Manager | Verification Reviewer | SEO / Content Editor | Lead Coordinator |
|---|---|---|---|---|---|
| Dashboard Summary | Full | Full | Verification KPIs | Content KPIs | Lead KPIs |
| Property Create / Edit | Full | Full | Read + Review Notes | Localized Copy Only | Read Only |
| Property Publish / Unpublish | Full | Yes (only if approved) | Approve Verification | No | No |
| Private Documents (`property_documents`) | Full | Upload Only | **Read + Download** | **Denied** | **Denied** |
| Owners / Agents / Builders PII | Full | Full | Read (for KYC) | **Denied** | Masked/Assigned Only |
| Duplicate Resolution | Full | Yes | Yes | No | No |
| Leads & Enquiries | Full | Read/Assign | **Denied** | **Denied** | **Full** |
| Multilingual & SEO Metadata | Full | Limited | No | **Full** | No |
| Users, Roles & System Settings | **Full** | **Denied** | **Denied** | **Denied** | **Denied** |
| Audit Logs | **Read Only (Immutable)** | Read Scoped | Read Scoped | **Denied** | **Denied** |

---

## 3. Application & API Hardening

1. **CSRF Protection:** Synchronizer token (`hash_equals`) stored per session + `Origin` / `Referer` validation on all state-changing `POST`/`PUT`/`PATCH`/`DELETE` requests.
2. **SQL Injection Prevention:** Strict `PDO` prepared statements with `PDO::ATTR_EMULATE_PREPARES => false` everywhere; strict allowlists for dynamic `ORDER BY` columns and `LIMIT`/`OFFSET` integers.
3. **XSS & Output Escaping:** Astro escapes template expressions by default; Markdown editorial guides sanitized via strict HTML sanitizer allowlist; PHP admin/fallback responses escape all output (`htmlspecialchars(..., ENT_QUOTES | ENT_SUBSTITUTE, 'UTF-8')`) and enforce strict `Content-Security-Policy` headers via `.htaccess`.
4. **Input Validation:** Server-side schema validation on every endpoint (client-side validation is UX only and never trusted).
5. **Rate Limiting & Anti-Spam:**
   - MySQL/file-bucket sliding-window rate limiter on `/api/v1/enquiries`, `/api/v1/auth/login`, and `/api/v1/properties` (e.g., max 5 enquiries/IP/15 min; max 5 login attempts/15 min).
   - Multi-layer enquiry spam defense: hidden honeypot field + time-to-submit threshold + privacy-friendly challenge (Cloudflare Turnstile or self-hosted Altcha PoW—decided in `OPEN_DECISIONS.md`).
6. **HTTP Security Headers (`.htaccess`):**
   - `X-Content-Type-Options: nosniff`
   - `X-Frame-Options: DENY` (or `SAMEORIGIN` where needed)
   - `Referrer-Policy: strict-origin-when-cross-origin`
   - `Permissions-Policy: geolocation=(), microphone=(), camera=()`
   - Strict `Content-Security-Policy`
   - `X-Robots-Tag: noindex, nofollow` on `/admin/*` and `/api/*`.

---

## 4. File Upload & Private Document Security

### Public Property Images
- Allowed MIME + magic-byte check (`finfo_file`): `image/jpeg`, `image/png`, `image/webp`.
- Max upload size: **10 MB** per image.
- **Mandatory Re-encoding:** Every uploaded image is decoded and re-encoded via `GD`/`Imagick` into clean WebP/JPEG variants—destroying embedded EXIF GPS coordinates (protecting owner home privacy) and stripping any polyglot/PHP payloads.
- Execution disabled in `public_html/media/` via `.htaccess` (`php_flag engine off` / `RemoveHandler` / `Options -ExecCGI`).

### Private Verification & Ownership Documents
- Allowed types: PDF (`application/pdf`), JPEG, PNG (verified via magic bytes, NOT file extension). Max size **15 MB**.
- Stored outside `public_html/` at `../private_storage/documents/{year}/{month}/{uuid}.bin` (optionally encrypted at rest with `sodium_crypto_secretbox` using server key in `.env`).
- Served **only** through authenticated RBAC endpoint `/api/v1/admin/documents/{id}` which verifies permission, logs access in `audit_logs`, and streams with `X-Content-Type-Options: nosniff` and `Cache-Control: no-store`.

---

## 5. PII Encryption, Audit Logging & Backups

- **PII Protection:** Owner/Agent/Lead phone numbers and emails stored encrypted (`AES-256-GCM` or `libsodium` XChaCha20-Poly1305) alongside keyed `HMAC-SHA256` lookup hashes (`phone_hash`) for deduplication without exposing plaintext on DB dump leaks.
- **Audit Logs:** Append-only table (`audit_logs`) recording logins, failed logins, permission changes, status transitions, verification approvals, private doc downloads, and lead exports. No UI delete/update function exists for `audit_logs`.
- **Backup Security:** Daily cron `mysqldump` is compressed, encrypted before storage/transfer, never placed inside `public_html/`, and replicated off-host (never relying on GitHub for backups).
