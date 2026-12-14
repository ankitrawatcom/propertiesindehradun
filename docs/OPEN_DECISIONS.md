# Open Decisions & Owner Input Required — PropertiesInDehradun.in

**Document Status:** Phase 0 Escalation Register  
**Rule:** Unresolved business, legal, credential, or hosting account decisions are recorded here rather than invented.

---

## 1. Hosting & Account Verification (Blocking Phase 1)

| ID | Decision / Verification Item | Why It Matters | Owner Action Needed |
|---|---|---|---|
| **OD-01** | **Hostinger Business Account Specs Verification** | Plan documentation cites 50 GB NVMe, 600k inodes, PHP 8.1–8.3+, 120 NPROC, but actual account quotas, PHP extensions (`imagick`/`gd`/`sodium`), `public_html` sibling path access, and SSH binaries must be confirmed. | Authorize a read-only SSH inspection in Phase 1 or share hPanel PHP Info / Resource Usage screenshot. |
| **OD-02** | **Admin Subdomain vs Subdirectory (`/admin/` vs `admin.propertiesindehradun.in`)** | Isolating admin on a dedicated subdomain gives cleaner cookie isolation and easier future firewall/IP rules; `/admin/` requires zero extra DNS/SSL setup. | Confirm preference (`admin.` subdomain recommended vs `/admin/`). |
| **OD-03** | **Automated Static Rebuild Trigger** | When new properties are published, PHP fallback serves them immediately, while Astro static HTML rebuilds periodically via GitHub Actions + SSH deploy (or webhook). | Confirm whether GitHub Actions SSH deploy key / Hostinger deploy workflow is approved for Phase 1+. |
| **OD-04** | **Off-Host Encrypted Backup Destination** | Hostinger shared hosting cannot be the single copy for production MySQL dumps, public media, and private ownership documents. | Select off-host backup target (e.g., AWS S3 / Cloudflare R2 / Backblaze B2 / encrypted Google Drive). |

---

## 2. Business, Branding & Legal Policy Decisions

| ID | Decision Item | Options / Impact | Owner Action Needed |
|---|---|---|---|
| **OD-05** | **Visual Brand Identity & Color/Logo Direction** | Phase 0 specifies no invented company name and no generic theme. Before Phase 2 Design System, need logo assets (or authorization to design a minimal wordmark/monogram for "Properties in Dehradun") and preferred palette direction. | Provide brand assets or design preferences before Phase 2. |
| **OD-06** | **Public Contact Channels & Lead Routing** | Needed for enquiry CTAs, WhatsApp links, and `Organization`/`RealEstateAgent` schema: official phone number, WhatsApp Business number, public support email, and physical office address (if publishing `RealEstateAgent` address). | Confirm official business contact details & whether an office address will be public. |
| **OD-07** | **Public Attribution Policy for Third-Party Listings** | When an external `agent_listed` or `owner_listed` property is published, should the public PDP display the agent/owner's direct phone number OR route all enquiries through Properties in Dehradun's lead desk first? | Confirm lead-routing & contact-masking policy. |
| **OD-08** | **Legal Disclaimers & Privacy / Terms Text** | Property pages (especially plots/agricultural-adjacent land under MDDA/UKRERA/Bhoo Kanoon) require legally reviewed disclaimers, plus Privacy Policy & Terms of Use for lead PII collection. | Approve legal disclaimer drafts or provide lawyer-reviewed copy prior to launch. |
| **OD-09** | **Vacation / Holiday Rentals Scope** | Confirm whether rentals remain strictly enquiry-based residential/seasonal leases (current Phase 0 assumption) rather than nightly hospitality booking. | Confirm rental scope boundaries. |

---

## 3. SEO, Multilingual & Content Decisions

| ID | Decision Item | Options / Impact | Owner Action Needed |
|---|---|---|---|
| **OD-10** | **Hindi (`/hi/`) URL Slug Format** | Option 1: Clean ASCII-transliterated slugs (e.g., `/hi/dehradun-mein-plot/`) with Devanagari `<h1>`/titles/content. Option 2: Devanagari slugs (`/hi/देहरादून-में-प्लॉट/`). ASCII slugs avoid percent-encoded URLs when shared on WhatsApp. | Confirm preference (ASCII transliterated slugs recommended). |
| **OD-11** | **`Flats` vs `Apartments` Hub Consolidation** | Keeping separate URLs risks cannibalization unless clearly differentiated (`Flats` = builder floors/general flats vs `Apartments` = gated high-rise societies). | Confirm differentiation vs merging into one canonical hub at launch. |
| **OD-12** | **Hinglish `hreflang` Tag Verification (`hi-Latn-IN` vs `hi-Latn`)** | `hi-Latn-IN` is standard BCP 47 for Hindi in Latin script targeted at India; monitor in GSC post-launch. | Note for Phase 6 GSC validation. |
| **OD-13** | **Initial Editorial Author / Reviewer Identity** | AI-search readiness & E-E-A-T benefit from real named authors/reviewers (e.g., Ankit Rawat or local editorial team) rather than anonymous "Admin". | Confirm author byline policy for guides. |

---

## 4. Integrations, Security & Analytics Credentials (Future Phases)

| ID | Decision Item | Impact | Owner Action Needed |
|---|---|---|---|
| **OD-14** | **Google Search Console & GA4 Properties** | Required in Phase 6 to collect real Dehradun search volumes, impressions, and key conversion events. | Provide GA4 Measurement ID and GSC access when authorized. |
| **OD-15** | **Anti-Spam Challenge Provider** | Choose between self-hosted PoW (Altcha — zero third-party dependency) vs Cloudflare Turnstile on public enquiry forms. | Confirm preference before Phase 3/4 form build. |
| **OD-16** | **Transactional Email (SMTP) Provider** | Hostinger shared SMTP has strict hourly limits; dedicated SMTP (Resend / Amazon SES / Brevo) ensures reliable lead notifications and password resets. | Confirm preferred transactional email service. |
| **OD-17** | **External Partner Self-Submission Portal Timing** | In Phase 4 MVP, internal staff enter/review all listings. Confirm which later phase should open direct login submission for verified agents/builders. | Confirm Phase 4B vs Phase 5+ timing. |
