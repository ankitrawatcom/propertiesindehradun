# Open Decisions & Owner Input Required — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Escalation Register  
**Rule:** Unresolved business, branding, legal, or static-hosting integration decisions are recorded here rather than invented.

---

## 1. Static Hosting & Deployment Decisions (Blocking Phase 1 / Phase 6)

| ID | Decision / Verification Item | Why It Matters | Owner Action Needed |
|---|---|---|---|
| **OD-01** | **Hostinger Static `public_html/` & Inode Verification** | Confirm exact `public_html/` path, current inode usage, and active SSL configuration before deployment automation. | Verify in hPanel or authorize read-only SSH check when ready for deployment prep. |
| **OD-02** | **Static Deployment Method (`dist/` to `public_html/`)** | Choose between: (A) GitHub Actions building `dist/` and deploying via SSH/rsync, (B) Hostinger hPanel Git Astro static build preset, or (C) Manual/local build upload of `dist/`. | Confirm preferred deployment workflow prior to Phase 6. |
| **OD-03** | **Canonical Host (`propertiesindehradun.in` vs `www`)** | **RESOLVED (Phase 2C Owner Decision):** Permanent canonical URL is `https://propertiesindehradun.in/` (apex without `www`). `www.propertiesindehradun.in` permanently `301`-redirects to apex HTTPS in `dist/.htaccess`, and all canonical tags, hreflang, sitemaps, OG URLs, and JSON-LD emit apex URLs. | Locked — no further action needed. |

---

## 2. Business, Branding & Lead-Routing Decisions

| ID | Decision Item | Options / Impact | Owner Action Needed |
|---|---|---|---|
| **OD-04** | **Visual Brand Identity & Logo Direction** | Need logo assets (or authorization to craft a clean typographic wordmark/monogram for "Properties in Dehradun") and color palette direction before Phase 2. | Provide brand assets or design direction before Phase 2. |
| **OD-05** | **Public Contact Channels (WhatsApp, Phone, Email, Address)** | Static CTAs (`wa.me`, `tel:`, `mailto:`) and `Organization`/`RealEstateAgent` schema require verified business contact channels. | Confirm official WhatsApp number, call number, support email, and whether a physical office address will be shown publicly. |
| **OD-06** | **Third-Party Listing Contact Policy** | On `agent_listed` or `owner_listed` properties, confirm whether all WhatsApp/call CTAs route to Properties in Dehradun's business desk (recommended for PII protection & lead tracking) or display partner contacts directly. | Confirm contact-routing policy. |
| **OD-07** | **Optional Static Contact Form vs Pure CTA Links** | Pure `wa.me` + `tel:` + `mailto:` requires zero external services. Alternatively, an HTML enquiry form could use a third-party static form service (e.g., Formspree/Web3Forms) without a custom backend. | Confirm whether CTA links alone are sufficient or if a third-party static form endpoint should be evaluated. |
| **OD-08** | **Legal Disclaimers & Privacy / Terms Text** | Plot/land pages (MDDA/UKRERA/Bhoo Kanoon) and any analytics cookies require approved disclaimer, Privacy Policy, and Terms of Use pages. | Approve legal disclaimer drafts or supply lawyer-reviewed copy prior to launch. |
| **OD-09** | **Vacation / Holiday Rentals Scope** | Confirm that vacation/holiday rentals remain enquiry-based residential/seasonal leases rather than nightly hospitality bookings. | Confirm rental scope boundary. |

---

## 3. SEO, Multilingual & Discovery Decisions

| ID | Decision Item | Options / Impact | Owner Action Needed |
|---|---|---|---|
| **OD-10** | **Hindi (`/hi/`) URL Slug Format** | Option 1: ASCII-transliterated slugs (e.g., `/hi/dehradun-mein-plot/`) with Devanagari headings/titles (cleaner when shared on WhatsApp). Option 2: Devanagari slugs. | Confirm preference (ASCII transliterated slugs recommended). |
| **OD-11** | **`Flats` vs `Apartments` Hub Consolidation** | Decide whether to differentiate (`/flats-...` = builder floors/general flats vs `/apartments-...` = gated society complexes) or consolidate into one canonical hub at launch to avoid cannibalization. | Confirm hub split vs consolidation. |
| **OD-12** | **Optional Client-Side Filtering UI** | Evaluate whether adding a progressive client-side JS filter (over static build-time JSON) on browse pages adds value beyond static category/locality links. | Confirm preference before Phase 3. |
| **OD-13** | **Editorial Author / Reviewer Byline** | Named local authors/reviewers (e.g., Ankit Rawat) strengthen E-E-A-T and AI-search trust compared to generic brand-only bylines. | Confirm author attribution policy for guides. |

---

## 4. Analytics & Off-GitHub Backup Decisions

| ID | Decision Item | Impact | Owner Action Needed |
|---|---|---|---|
| **OD-14** | **Google Search Console & GA4 Measurement ID** | Needed in Phase 5/6 to capture real Dehradun search volumes, impressions, and WhatsApp/call conversion events. | Provide GA4 Measurement ID (`G-XXXXXXXXXX`) and GSC access when ready. |
| **OD-15** | **Analytics Consent Banner Preference** | Decide whether GA4 loads behind a minimal consent banner or standard privacy notice. | Confirm preference before Phase 5. |
| **OD-16** | **Off-GitHub Storage for Private Verification Docs** | Since private ownership deeds and ID proofs must NEVER live in GitHub, owner should designate a private encrypted folder/drive outside the repo for verification records. | Confirm internal offline/cloud vault process. |
