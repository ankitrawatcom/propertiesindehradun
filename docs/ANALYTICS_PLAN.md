# Analytics & Measurement Plan — PropertiesInDehradun.in

**Document Status:** Phase 0 Measurement Architecture  
**Authorization Note:** No tracking IDs, GA4 tags, or Search Console verification files are installed in Phase 0. Owner credentials/property IDs must be supplied before Phase 4+ instrumentation.

---

## 1. Measurement Objectives

1. Measure **organic search visibility** across English, Hindi, and Hinglish queries in Dehradun and outstation markets (Delhi-NCR, Uttarakhand, pan-India).
2. Track **page-level SEO performance** (category hubs, locality guides, property detail pages).
3. Attribute **every lead & micro-conversion** (enquiry forms, WhatsApp clicks, click-to-call, site visit requests, buyer/rental requirements) back to landing page, language, property category, locality, and traffic channel.

---

## 2. Google Search Console (GSC) Architecture

- **Property Setup:** Verify **Domain Property** (`sc-domain:propertiesindehradun.in`) via DNS TXT record (preferred so root, `www`, and any future subdomains consolidate cleanly) + optional URL-prefix properties per language (`/en/`, `/hi/`, `/hinglish/`) for segmented reporting!
- **Sitemaps Submitted:** `/sitemap-index.xml` referencing language-segmented child sitemaps.
- **Weekly Monitoring Cadence:**
  - Coverage / Indexing errors (`Excluded`, `404`, `Redirect error`, `Duplicate without user-selected canonical`).
  - Hreflang international targeting & language segment clicks (`en` vs `hi` vs `hinglish`).
  - Core Web Vitals field data (LCP, INP, CLS on mobile).
  - Query cannibalization checks (multiple URLs competing for the same Dehradun keyword).

---

## 3. Google Analytics 4 (GA4) Event Taxonomy

> **Strict Privacy Rule:** NEVER send PII (customer names, phone numbers, email addresses, or private property IDs/addresses) to GA4 parameters or URLs.

| Event Name | Trigger | Required Parameters (Non-PII) | Conversion? |
|---|---|---|---|
| `page_view` | All public pages (deferred/consent-compliant load) | `locale`, `page_type` (`home`,`category`,`locality`,`pdp`,`guide`,`search`), `locality_slug`, `category_slug` | No |
| `language_switch` | User clicks EN/HI/Hinglish switcher | `from_locale`, `to_locale`, `page_type` | No |
| `search_filter_apply` | User submits or refines property search | `locale`, `transaction_type`, `category_slug`, `locality_slug`, `budget_band`, `bhk` | No |
| `listing_impression` | Property card enters viewport (batch/debounced) | `property_code`, `position`, `list_name`, `locale` | No |
| `property_detail_view` | Property Detail Page loaded | `property_code`, `transaction_type`, `category_slug`, `locality_slug`, `source_type`, `is_verified`, `price_band`, `locale` | No |
| `enquiry_submit` | Property enquiry form succeeds (`201`) | `property_code`, `locality_slug`, `category_slug`, `transaction_type`, `source_type`, `locale` | **Key Event** |
| `visit_request_submit` | Site visit form succeeds (`201`) | `property_code`, `locality_slug`, `locale` | **Key Event** |
| `requirement_submit` | Buyer/Rental requirement form succeeds | `intent_type` (`buy`/`rent`), `category_slug`, `locality_slug`, `budget_band`, `locale` | **Key Event** |
| `whatsapp_click` | User clicks WhatsApp CTA (paired with server `/api/v1/events/cta` ping via `sendBeacon`) | `property_code` (or `global`), `locality_slug`, `page_type`, `locale` | **Key Event** |
| `call_click` | User clicks `tel:` CTA (paired with server `/api/v1/events/cta`) | `property_code` (or `global`), `locality_slug`, `page_type`, `locale` | **Key Event** |

---

## 4. Server-Side Lead Attribution (First-Party Truth)

Because ad-blockers drop ~15–30% of client-side GA4 scripts, **server-side attribution in MySQL (`enquiries` table) is the system of record**:
- Capture `locale`, `channel`, `property_id`, `source_page_url`, `referrer_domain`, and `utm_source` / `utm_medium` / `utm_campaign` (preserved via lightweight first-party `sessionStorage` across browsing within the session and attached to form submissions and `navigator.sendBeacon` CTA logs).
- Enables exact ROI reporting in the Admin Dashboard: *Leads per Locality*, *Leads per Language (`en` vs `hi` vs `hinglish`)*, *Leads per Listing Source*, and *Organic vs Direct/Paid Conversion Rate*.

---

## 5. Information Needed from Owner Before Activation

1. Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`) under owner's Google account.
2. Google Search Console access / DNS TXT authorization (when deployment phase is authorized).
3. Decision on cookie/analytics consent banner style (`OPEN_DECISIONS.md`).
4. Official WhatsApp Business phone number and public enquiry phone number(s) for CTA routing.
