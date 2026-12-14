# Hostinger Compatibility Audit — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Audit (Static-Only Deployment Scope)  
**Target Hosting Plan:** Hostinger Business Shared Web Hosting  
**Available Access:** Hostinger hPanel, SSH, File Manager  
**Audit Method:** Official Hostinger documentation review + local workstation verification. **No Hostinger account login, SSH probe, or production inspection was performed in Phase 0.**

---

## 1. Local Development Environment & Repository Findings

Verified directly on the local workstation (`c:\Users\Ankit\Desktop\propertiesindehradun`):

| Component | Observed Local Status | Role in Static-First Architecture |
|---|---|---|
| Git | `2.55.0.windows.3` (`Ankit Rawat <mail@ankitrawat.com>`) | Version control & branch workflow |
| Remote Repository | `https://github.com/ankitrawatcom/propertiesindehradun.git` | Verified reachable; `phase-0/foundation-architecture` active |
| Node.js | `v24.19.0` | Runs Astro static build, TypeScript checks & validation scripts locally/CI |
| npm / npx / corepack | `npm 11.17.0`, `npx 11.17.0`, `corepack 0.35.0` | Frontend package management |
| OpenSSH | `OpenSSH_for_Windows_9.5p2` | Future authorized SSH/rsync static deploy |
| PHP / Composer / Docker | PHP `8.5.9`, Composer `2.10.2`, Docker `29.7.2` | Installed on local machine, **not needed** for static Astro architecture |

---

## 2. Hostinger Static-Deployment Compatibility Matrix

Because the revised architecture uses **pure Static Site Generation (Astro `output: 'static'`) with zero server-side backend**, runtime limits such as PHP workers, MySQL DB caps, Node.js NPROC/Entry Process limits, 120s SSR timeouts, and WebSocket restrictions **no longer impact production traffic**. Only static web-serving constraints apply:

| Static Hosting Requirement | Status | Documented Details / Limits | Impact & Best Practice |
|---|---|---|---|
| **Static File Serving (`public_html/`)** | **Supported** (Documented) | LiteSpeed Web Server natively serves static HTML/CSS/JS/media from `public_html/` | Fastest possible TTFB; immune to backend/DB bottlenecks |
| **Astro Static Deployment** | **Supported** (Documented) | Hostinger officially documents Astro static preset (`build` → `dist/`) or direct upload of `dist/` to `public_html/` | Build `dist/` locally or in GitHub Actions so `node_modules/` never touches `public_html/` |
| **`.htaccess` Rules (Redirects, Caching, Headers)** | **Supported** (Documented) | LiteSpeed supports Apache `.htaccess` rewrite, redirect (`301`/`410`), cache-control, and security header directives | Enables clean canonical HTTPS enforcement, lifecycle redirects, and custom `404.html` |
| **HTTPS / SSL Certificates** | **Supported** (Documented) | Free Let's Encrypt SSL via hPanel + `.htaccess` HTTPS redirect | Enable HSTS only after live HTTPS verification |
| **Storage Quota** | **Sufficient** (Documented) | Business plan documents **50 GB NVMe** storage | Static HTML + compressed WebP/JPEG property galleries require very little disk (typically < 1–5 GB even at scale) |
| **Inode Limit (File & Folder Count)** | **Monitor** (Documented) | Business plan documents **600,000 inodes** across the hosting account | **Crucial Rule:** Never deploy `node_modules/` into `public_html/`. Keep image variants lean (max 3 widths × 2 formats = 6 files per image) |
| **SSH / SFTP / Git Deploy** | **Supported** (Documented) | SSH terminal and File Manager included on Business plan | Supports clean atomic `rsync` of `dist/` or Hostinger Git integration |
| **PHP / MySQL / Node.js Runtime / Cron** | **Not Required** | Available on Business plan, **intentionally unused** by this static architecture | Zero runtime maintenance, zero database patching, zero NPROC/timeout risk |

---

## 3. Static-Only Operational Risks & Mitigations

1. **Inode Creep from Large Image Libraries:**
   - *Mitigation:* Generate only `480w`, `960w`, and `1600w` (`WebP` + `JPEG` fallback) via `astro:assets` during build; clean stale orphaned build files via `rsync --delete` during authorized deployments; never upload `node_modules/` to the server.
2. **Large Media Bloat in Git Repository:**
   - *Mitigation:* Compress raw camera/WhatsApp photos to clean high-res source JPEGs/WebPs (≤ 2000px wide, < 500 KB each) *before* committing to `src/assets/properties/` so repository clone size stays fast for years.
3. **Stale `.htaccess` or Partial Upload During Deploys:**
   - *Mitigation:* Deploy full compiled `dist/` atomically or via CI `rsync` rather than manual partial drag-and-drop uploads.

---

## 4. Account-Specific Verification Checklist (Before Phase 1/Deployment)

Only static-hosting details need verification in hPanel/SSH before deployment automation:
- [ ] Confirm exact storage & inode usage/quota in hPanel **Resource Usage**.
- [ ] Confirm exact `public_html/` directory path for `propertiesindehradun.in` via SSH.
- [ ] Confirm preferred static deployment path: GitHub Actions SSH `rsync` of `dist/` vs Hostinger hPanel Git integration (building Astro `dist/`).
- [ ] Confirm canonical domain preference (`https://propertiesindehradun.in` apex vs `www`) and SSL active state when deployment is authorized.
