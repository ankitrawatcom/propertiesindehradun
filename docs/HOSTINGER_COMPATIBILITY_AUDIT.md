# Hostinger Compatibility Audit — PropertiesInDehradun.in

**Document Status:** Phase 0 Audit  
**Target Hosting Plan:** Hostinger Business Shared Web Hosting (also marketed in newer checkouts as "Business / Unlimited Web Hosting")  
**Available Access:** Hostinger hPanel, SSH, File Manager  
**Audit Method:** Official Hostinger documentation research + local environment verification. **No Hostinger account login, SSH probe, or production inspection was performed in Phase 0.**

---

## 1. Local Development Environment & Repository Findings

Verified directly on the local workstation (`c:\Users\Ankit\Desktop\propertiesindehradun`):

| Component | Observed Local Status | Notes |
|---|---|---|
| Git | `2.55.0.windows.3` | Configured locally (`Ankit Rawat`, `mail@ankitrawat.com`) |
| Remote Repository | `https://github.com/ankitrawatcom/propertiesindehradun.git` | Verified via `git ls-remote`: reachable, currently empty (0 refs) |
| Node.js | `v24.19.0` | Compatible with Astro and Hostinger Node 24.x runtime |
| npm / npx / corepack | `npm 11.17.0`, `npx 11.17.0`, `corepack 0.35.0` | Ready for Astro + TypeScript + Tailwind toolchain |
| pnpm / yarn / bun | Not installed | Use `npm` unless `corepack enable` / `pnpm` is explicitly adopted |
| PHP | `8.5.9` (NTS x64 CLI, OPcache enabled) | Supports modern PHP backend development & testing locally |
| Composer | `2.10.2` | Ready for PHP dependency management & PSR-4 autoloading |
| OpenSSH | `OpenSSH_for_Windows_9.5p2` | Ready for future SSH/SFTP access when authorized |
| Docker | `29.7.2` | Installed locally (useful for local MySQL parity; NOT available on Hostinger Shared Hosting) |
| Local MySQL CLI | Not installed natively on PATH | Local DB can run via Docker MySQL/MariaDB container during Phase 1 |

---

## 2. Hostinger Business Shared Web Hosting Capability Matrix

> **Important Epistemic Distinction:** Items marked **Documented Plan Capability** reflect Hostinger's published Business Web Hosting documentation. Items marked **Account-Specific Verification Required** MUST be checked by the owner (or via authorized read-only SSH inspection in Phase 1) before finalizing deployment automation.

| Capability / Constraint | Status | Documented Details / Limits | Impact & Workaround |
|---|---|---|---|
| **Web Server & `.htaccess`** | **Supported** (Documented) | LiteSpeed Web Server with Apache `.htaccess` compatibility & LiteSpeed Cache | Excellent for static HTML/CSS/JS + PHP routing + security headers |
| **Static Website Hosting (`Astro SSG`)** | **Supported** (Documented) | Native static serving from `public_html/`; hPanel Astro preset (`dist/`) | Ideal primary serving model: zero process overhead, lowest TTFB |
| **PHP Support** | **Supported** (Documented) | Selectable PHP 8.1, 8.2, 8.3+ via hPanel; up to ~60 PHP workers on Business | **Verify exact active PHP version & extensions (`pdo_mysql`, `gd`/`imagick`, `mbstring`, `intl`, `fileinfo`, `sodium`)** |
| **MySQL / MariaDB** | **Supported** (Documented) | Managed MySQL/MariaDB via hPanel & phpMyAdmin (Business tier cites up to 150 DBs, ~3 GB/DB typical ceiling) | Sufficient for normalized real-estate schema; store media on filesystem, not BLOBs |
| **Node.js Applications** | **Supported with Limits** (Documented) | Managed Node.js Web App runner (Node 18.x, 20.x, 22.x, 24.x) via hPanel Git deploy | **Verify in hPanel whether managed Node.js Web App feature is active on this specific Business account** |
| **Node.js Request Timeout** | **Restricted** (Documented) | Hard **120-second** HTTP request timeout per Node.js request | Never run heavy image batches, bulk sitemaps, or DB exports inside web requests |
| **Process Limit (`NPROC` & Entry Processes)** | **Restricted** (Documented) | Shared across entire account: **120 NPROC** (processes/threads), **60 Entry Processes** | Running full Astro SSR Node.js risks `503` under crawler/traffic bursts; static-first avoids this |
| **RAM & CPU** | **Restricted** (Documented) | Shared tier boundaries (Business commonly cited ~3 GB RAM / 2 CPU cores; exact enforced cgroup varies) | **Verify actual LVE/CloudLinux or hPanel resource limits on the account** |
| **Storage & Inode Limits** | **Restricted** (Documented) | Business plan cites **50 GB NVMe** and **600,000 inodes** (files + folders) | **Risk:** `node_modules` + thousands of property image variants can eat inodes. Use Git builds / clean image variants (max 3–4 sizes) |
| **SSH Access** | **Supported** (Documented) | SSH & browser terminal included on Business plan | **Verify available CLI binaries (`node`, `npm`, `php`, `composer`, `git`, `mysqldump`, `rsync`, `webp`/`avif` libs)** |
| **Cron Jobs** | **Supported** (Documented) | hPanel scheduled cron jobs (PHP CLI / shell commands) | Use cron for session cleanup, expired listing checks, DB backups, scheduled rebuilds |
| **Environment Variables** | **Supported** (Documented) | hPanel Environment Variables UI for managed Web Apps; `.env` outside `public_html` for PHP | Never commit `.env` to Git; store PHP `.env` above `public_html/` |
| **`.htaccess` Proxy to Node (`[P]` flag)** | **Account Verification Required** | Sharing static/PHP `public_html` with a subdirectory Node proxy via `mod_proxy` `[P]` is frequently disabled on shared hosts | Do NOT rely on `mod_proxy` `[P]` in shared `public_html`; prefer PHP API on same origin or subdomain separation |
| **Inbound WebSockets** | **Unsupported** (Documented) | Blocked/unsupported on Hostinger Shared & Cloud Node Web App tiers | Do not design real-time chat or WebSocket push; use standard HTTP polling/webhooks if ever needed |
| **Persistent Background Workers / Daemons** | **Unsupported** (Documented) | Always-running queues (BullMQ, Supervisor, PM2 custom daemons) not allowed | Replace background queues with database job table + hPanel Cron (every 1–5 min) |
| **Docker / Root Access / Custom Ports** | **Unsupported** (Documented) | Shared Linux environment without `root`, Docker, or arbitrary port binding | Design purely for standard web root + hPanel-managed runtimes |
| **Redis / Memcached Server** | **Unsupported / Unlikely** | Dedicated Redis server is not standard on shared Business hosting | Use file-based/APCu/MySQL query caching + LiteSpeed page cache for static HTML |
| **Private Storage Outside `public_html`** | **Workaround Available** | Domain root is `/home/<user>/domains/propertiesindehradun.in/public_html/` | Store private KYC/ownership docs in sibling folder `../private_storage/` (`chmod 750`) — verify directory layout via SSH |
| **HTTPS / SSL** | **Supported** (Documented) | Free SSL certificates via hPanel (Let's Encrypt) + forced HTTPS rewrite | Enable HSTS only after full HTTPS verification in deployment phase |
| **Outbound SMTP / Email** | **Supported with Limits** | Hostinger email or authenticated SMTP (strict hourly send caps on shared plans) | Use dedicated transactional SMTP provider (e.g., Resend/SES/Brevo) or verified Hostinger SMTP for lead alerts |

---

## 3. Critical Operational Risks on Shared Hosting & Mitigations

1. **Inode Exhaustion (`node_modules` + Image Variants):**
   - *Risk:* Storing 5,000 properties × 12 photos × 6 sizes × 3 formats = 1,080,000 files → exceeds 600,000 inode cap and breaks the hosting account!
   - *Mitigation:* Generate **2–3 responsive widths** (e.g., `480w`, `960w`, `1600w`) in `webp` + fallback `jpg` (or `avif` + `webp` selectively), prune orphaned files via cron, and **never** upload `node_modules` manually (build Astro assets in CI/GitHub Actions or ephemeral build step, deploying only static `dist/` + PHP `api/`).
2. **`503 Service Unavailable` from Entry Process / NPROC Exhaustion:**
   - *Risk:* Aggressive search engine bots (Googlebot, Bingbot, AI crawlers) hitting dynamic SSR pages simultaneously consume all 60 entry processes.
   - *Mitigation:* Serve **all indexable pages (`/en/`, `/hi/`, `/hinglish/`, localities, guides, published PDPs) as static pre-rendered HTML** from LiteSpeed directly—bypassing PHP and Node completely for 95%+ of public traffic.
3. **Hostinger `120s` Timeout During Static Rebuilds or Bulk Media Processing:**
   - *Risk:* Triggering a full Astro rebuild of thousands of pages synchronously from an admin HTTP request will time out.
   - *Mitigation:* Build Astro static bundles via **GitHub Actions CI** (or an asynchronous PHP-written queue flag picked up by CLI cron / webhook deployment), plus serve newly published listings via a fast **PHP dynamic fallback route** until the next scheduled static build completes.

---

## 4. Account-Specific Verification Checklist (Pre-Phase 1 Gate)

Before Phase 1 infrastructure setup begins, the owner (or an authorized read-only SSH check) must verify these exact values inside hPanel / SSH:
- [ ] Exact disk quota & inode ceiling displayed in hPanel **Resource Usage**.
- [ ] Active PHP version (confirm `8.2` or `8.3`) and enabled extensions (`pdo_mysql`, `mbstring`, `intl`, `gd`, `imagick`, `fileinfo`, `openssl`, `sodium`).
- [ ] Exact MySQL/MariaDB server version and single-DB size cap.
- [ ] Whether `public_html` sits inside `/home/<user>/domains/propertiesindehradun.in/public_html/` and allows sibling private directories outside web root.
- [ ] Whether **Node.js Web App** deployment appears in hPanel on this specific Business plan and which Node versions are selectable.
- [ ] Available SSH tools (`php -v`, `composer --version`, `git --version`, `node -v`, `mysqldump --version`, `cwebp`).
- [ ] Minimum cron job interval permitted in hPanel (e.g., every 1 minute vs 5 minutes).
- [ ] Whether Hostinger GitHub deployment / webhook or SFTP/SSH deploy key is preferred.
