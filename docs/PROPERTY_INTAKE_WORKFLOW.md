# Property Intake Workflow — PropertiesInDehradun.in

**Document Status:** Phase 3A Operational Specification  
**Architecture:** Static-First Astro Content Collections (`src/content/properties/*.yaml`) + Build-Time Zod Validation  
**Zero-Backend Rule:** No database, PHP, Node API, or admin CMS is used. All inventory intake is Git-versioned and validated locally.

---

## 1. Objective & 21-Field Intake Standard

Every genuine Dehradun/Uttarakhand property entered into the marketplace uses one canonical YAML record keyed by an immutable sequential ID (`PID-DDN-000001`, `PID-DDN-000002`, …; `PID-DDN-900xxx` is permanently reserved for synthetic demo fixtures).

A complete property intake record covers these 21 domains:

| # | Domain | Schema Block / Fields | Draft vs Publish Rule |
|---|---|---|---|
| 1 | Unique Property ID | `id` (`^PID-DDN-[0-9]{6}$`) | Immutable; assigned sequentially at intake |
| 2 | Property Title | `translations.{en,hi,hinglish}.title` | Non-empty `en` draft required minimum; all active locales approved before publish |
| 3 | Transaction Type | `transaction_type` (`sale` / `rent`) | Required at intake |
| 4 | Property Category | `category` (`plot`, `residential-land`, `flat`, `apartment`, `independent-house`, `duplex`, `villa`, `luxury-home`, `vacation-home`, `holiday-home`) | Required at intake |
| 5 | Locality & Landmark | `location.locality_slug`, `sub_locality`, `nearest_landmark`, `unverified_locality_note` | `locality_slug` optional in `draft` (never invent!); required verified slug before `published` |
| 6 | Latitude & Longitude | `location.coordinates.lat`, `location.coordinates.lng` (plus `approx_coordinates`) | Decimal degrees recorded verbatim; never altered to hide ambiguity |
| 7 | Google Maps Coordinate Formats | `location.coordinates.dms`, `location.coordinates.google_maps_url`, `precision` | Supports DMS (e.g., `30°23'46.5"N 78°08'34.9"E`) and decimal format together |
| 8 | Asking Price & Price Type | `pricing.asking_price_inr` / `rent_monthly_inr`, `price_type`, `negotiable` | Supports `total_price`, `per_sqyd`, `per_sqft`, `per_bigha`, `per_acre`, `monthly_rent`, `on_request` |
| 9 | Area Value & Original Unit | `measurements.plot_area` / `carpet_area` / `builtup_area` (`value`, `unit`, `is_approximate`) | Original seller/document unit preserved (`bigha`, `biswa`, `nali`, `sqyd`, `sqft`, `sqm`, `acre`) |
| 10 | Converted Area (Basis-Gated) | `measurements.converted_area` (`value`, `unit`, `conversion_basis`, `is_approximate`) | **Forbidden unless `conversion_basis` is explicitly known and documented** |
| 11 | Road Access | `road_access` (`width_ft`, `surface`, `access_type`, `verification_status`, `notes`) | Unknown until measured/verified; never invent road widths |
| 12 | Land / Property Characteristics | `characteristics` (`topography`, `frontage_ft`, `boundary_status`, `shape`, `surrounding_context`, `notes`) | Optional descriptive observations with provenance |
| 13 | Electricity & Water Availability | `utilities` (`electricity`, `water`, `verification_status`, `notes`) | Defaults to `unverified` until checked |
| 14 | Ownership & Document Info | `ownership_docs` (`ownership_type`, `available_documents`, `title_verification_status`, `notes`) | Stores sanitized summary only — **NEVER** Khatauni scans, PAN, Aadhaar, or owner phone PII |
| 15 | Permitted Uses & Verification | `permitted_uses[]` (`use`, `status`, `basis_note`) | Every proposed use (e.g., hotel/resort/hospitality) carries its own verification status |
| 16 | Seller vs Owner-Verified Facts | `fact_provenance` (`seller_provided`, `owner_verified`, `independently_documented`, `pending_verification`) | Keeps third-party claims separate from owner/platform checks |
| 17 | Photo Gallery | `media.images[]` (`src`, `is_primary`, `sort_order`, `original_filename`, `alt.{en,hi,hinglish}`) | Optional empty `[]` while `status: 'draft'` and unpacking ZIPs; `>= 1` optimized image required to publish |
| 18 | Video Gallery | `media.videos[]` (`title`, `poster_image`, `source_ref`, `duration_sec`, `sort_order`, `verification_status`) | Supports poster image, ordering, and offline/archive tracking |
| 19 | Multilingual Copy | `translations.{en,hi,hinglish}` (`status`, `slug`, `title`, `summary`, `description`, `highlights`) | Natural English, Devanagari Hindi, and Roman Hinglish; zero machine-cloned thin copies |
| 20 | SEO Metadata | `translations.*.seo_title`, `seo_description`, `keep_indexed` | Apex URL `https://propertiesindehradun.in/`; `draft` excluded from build & sitemaps |
| 21 | Lifecycle & Publication Status | `status` (`draft`, `pending_review`, `verification_pending`, `approved`, `published`, `under_offer`, `sold`, `rented`, `withdrawn`, `archived`) | Only `published` / `under_offer` appear in active public inventory |

---

## 2. Step-by-Step Intake Pipeline

1. **Assign Sequential ID & Vault Folder:**
   - Allocate the next unused `PID-DDN-xxxxxx` ID (`PID-DDN-000001` onwards).
   - Create an **off-GitHub private vault folder** (e.g. encrypted local/cloud directory `PropertiesInDehradun_Vault/PID-DDN-xxxxxx/`) to store raw seller ZIP archives, raw deeds, identity proofs, and private seller contacts.
2. **Create `draft` YAML From Template:**
   - Copy [PROPERTY_INTAKE_TEMPLATE.yaml](PROPERTY_INTAKE_TEMPLATE.yaml) to `src/content/properties/pid-ddn-xxxxxx.yaml`.
   - Set `status: "draft"` and `is_synthetic_demo: false`.
   - Populate **only known, factual inputs**. Leave unconfirmed fields `unverified` or omitted—never guess locality, square-foot equivalents of `bigha`, road width, or regulatory approvals.
3. **Separate Fact Provenance Immediately:**
   - Record every seller claim under `fact_provenance.seller_provided` (and mark `permitted_uses[].status: "seller_provided"` or `"not_yet_verified"`).
   - Leave `owner_verified` and `independently_documented` empty until physical checks or official portal lookups (`ukrera.uk.gov.in`, `mddaonline.in`, `bhulekh.uk.gov.in`) complete.
4. **Media Triage (See [MEDIA_MANAGEMENT_WORKFLOW.md](MEDIA_MANAGEMENT_WORKFLOW.md)):**
   - Keep original ZIP archives intact offline.
   - Extract, inspect, strip EXIF/GPS metadata, rename descriptively, and copy only cleared publication assets into `src/assets/properties/pid-ddn-xxxxxx/`.
5. **Multilingual Drafting & Pre-Publication Gate:**
   - Author localized `en`, `hi`, and `hinglish` blocks plus localized image `alt` attributes.
   - Verify `locality_slug` against `src/content/localities/` before promoting from `draft` to `published`.
6. **Automated Validation & Review:**
   - Run `npm run validate` (`validate:content`, `check:duplicates`, `check:translations`, `check`, `build`, `validate:seo`, `test:phase2`).
   - Confirm zero PII/secrets in `git diff`, review built preview locally, commit on a feature branch, and merge/deploy only when owner-authorized.

---

## 3. Anti-Fabrication Rules During Intake

- **No invented localities:** If an intake begins only with latitude/longitude or a landmark outside mapped localities, leave `location.locality_slug` unset in `draft` and describe only the verified coordinates/landmark in `unverified_locality_note`.
- **No silent area conversions:** Uttarakhand/Dehradun `bigha` conversions vary by settlement/tehsil benchmark (~6,800 sq.ft to ~9,000+ sq.ft depending on kachha vs pakka bigha convention). Never compute `converted_area` or `comparable_sqft_estimate` without citing the confirmed `conversion_basis`.
- **No inferred regulatory claims:** Never mark commercial/hospitality permissibility, RERA registration, MDDA approval, road ownership, or freehold status as verified unless backed by documented evidence per [PROPERTY_VERIFICATION_POLICY.md](PROPERTY_VERIFICATION_POLICY.md).
