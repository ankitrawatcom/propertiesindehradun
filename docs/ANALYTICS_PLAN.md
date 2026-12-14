# Analytics & Measurement Plan — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Measurement Architecture (Zero-Backend)  
**Authorization Note:** No tracking IDs, GA4 tags, or Search Console verification files are installed in Phase 0. Owner credentials/property IDs must be supplied before Phase 5 instrumentation.

---

## 1. Measurement Objectives

1. Measure **organic search visibility** across English, Hindi, and Hinglish queries in Dehradun and outstation markets (Delhi-NCR, Uttarakhand, pan-India).
2. Track **page-level SEO performance** (category hubs, locality guides, property detail pages).
3. Measure **zero-backend enquiry intent** (WhatsApp enquiry clicks, click-to-call `tel:` clicks, `mailto:` enquiry clicks, and optional client-side filter interactions) by language, locality, and property category.

---

## 2. Google Search Console (GSC) Architecture

- **Property Setup:** Verify **Domain Property** (`sc-domain:propertiesindehradun.in`) via DNS TXT record (when production deployment is authorized) + optional URL-prefix views per language (`/en/`, `/hi/`, `/hinglish/`).
- **Sitemaps Submitted:** `/sitemap-index.xml` referencing language-segmented static XML sitemaps.
- **Weekly Monitoring Cadence:**
  - Coverage / Indexing status (`Excluded`, `404`, `Redirect error`, `Duplicate without user-selected canonical`).
  - Hreflang targeting & clicks across `en`, `hi`, and `hinglish`.
  - Core Web Vitals field data (LCP, INP, CLS on mobile).
  - Query cannibalization checks across category and locality pages.

---

## 3. Google Analytics 4 (GA4) Event Taxonomy

> **Strict Privacy Rule:** NEVER send PII (names, phone numbers, email addresses) to GA4 parameters or URLs.

Because there is no custom backend database or server API, conversion tracking relies on **client-side GA4 event measurement** paired with **structured Property ID codes inside WhatsApp/Email pre-filled messages**:

| Event Name | Trigger | Required Parameters (Non-PII) | Key Event? |
|---|---|---|---|
| `page_view` | Public pages (deferred/consent-compliant load) | `locale`, `page_type` (`home`,`category`,`locality`,`pdp`,`guide`), `locality_slug`, `category_slug` | No |
| `language_switch` | User clicks EN/HI/Hinglish switcher | `from_locale`, `to_locale`, `page_type` | No |
| `client_filter_apply` | *(If optional client-side filtering is enabled)* | `locale`, `transaction_type`, `category_slug`, `locality_slug`, `budget_band`, `bhk` | No |
| `listing_impression` | Property card enters viewport (debounced) | `property_code`, `position`, `list_name`, `locale` | No |
| `property_detail_view` | Property Detail Page loaded | `property_code`, `transaction_type`, `category_slug`, `locality_slug`, `source_type`, `is_verified`, `price_band`, `locale` | No |
| `whatsapp_click` | User clicks WhatsApp CTA (`wa.me`) | `property_code` (or `global`), `locality_slug`, `category_slug`, `page_type`, `locale` | **Key Event** |
| `call_click` | User clicks `tel:` CTA | `property_code` (or `global`), `locality_slug`, `category_slug`, `page_type`, `locale` | **Key Event** |
| `email_enquiry_click` | User clicks `mailto:` CTA | `property_code` (or `global`), `locality_slug`, `page_type`, `locale` | **Key Event** |

---

## 4. Zero-Backend Lead Attribution via Pre-Filled Reference Codes

Without a backend CRM, the owner still knows **exactly which property, language, and page generated each WhatsApp or Email enquiry** by embedding a structured non-PII reference in pre-filled CTA templates:
- Example English WhatsApp text: `"Hi, I am interested in PID-DDN-000104 (3 BHK Flat in Sahastradhara Road) listed on propertiesindehradun.in/en/..."`
- Example Hindi WhatsApp text: `"नमस्ते, मैं देहरादून में प्रॉपर्टी PID-DDN-000104 के बारे में जानकारी चाहता/चाहती हूँ..."`
- Example Hinglish WhatsApp text: `"Hi, mujhe PID-DDN-000104 (Sahastradhara Road) ke baare mein details chahiye..."`

---

## 5. Information Needed from Owner Before Activation

1. Google Analytics 4 Measurement ID (`G-XXXXXXXXXX`).
2. Google Search Console verification authorization (at deployment phase).
3. Official WhatsApp Business phone number and public call number for CTA links.
4. Decision on lightweight analytics consent notice (`OPEN_DECISIONS.md`).
