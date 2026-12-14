# Property Lifecycle, Verification & Duplicate Guardrails — PropertiesInDehradun.in

**Document Status:** Phase 0 Revised Governance & Prompt-Driven Workflow  

---

## 1. Property Status State Machine

Every property file (`src/content/properties/pid-ddn-xxxxxx.yaml`) carries an explicit `status` field validated by Zod. **Only `published` (and optionally `under_offer` labeled clearly) appear in active inventory listings.**

```mermaid
stateDiagram-v2
    [*] --> draft
    draft --> pending_review: Owner submits details to Antigravity
    pending_review --> verification_pending: Mandatory fields validated
    pending_review --> rejected: Incomplete / invalid / duplicate
    verification_pending --> approved: Offline verification completed by owner
    verification_pending --> rejected: Failed ownership / legal check
    approved --> published: Included in Astro static build & sitemaps
    published --> under_offer: Active offer in progress
    under_offer --> published: Offer fell through
    published --> sold: Sale completed
    under_offer --> sold: Sale completed
    published --> rented: Property leased
    under_offer --> rented: Property leased
    published --> suspended: Owner hold / stale info
    suspended --> verification_pending: Re-verified by owner
    published --> withdrawn: Owner/advertiser withdrew
    sold --> archived: Sunset archive
    rented --> archived: Sunset archive
    withdrawn --> archived: Sunset archive
    rejected --> archived: Record retained in Git history
```

### Static Build & SEO Rules by Status

| Status | Rendered in Active Category/Locality Grids? | Static Page Generated? | SEO / Redirect Handling |
|---|---|---|---|
| `draft`, `pending_review`, `verification_pending`, `approved`, `rejected`, `suspended`, `archived` | **No** | **No** | Excluded from build output and sitemaps (`dist/` contains no HTML or sitemap entry). |
| `published` | **Yes** | **Yes** (`200 OK`) | `index, follow` (unless `is_synthetic_demo: true`); included in language sitemap; `Offer.availability = InStock`. |
| `under_offer` | Configurable (labeled "Under Offer") | **Yes** (`200 OK`) | `Offer.availability = LimitedAvailability` + visible notice. |
| `sold` / `rented` | **No** (excluded from active homepage/category/locality/search inventory grids) | **Yes** (`200 OK`, with clear Sold/Rented banner + `SoldOut` schema + similar active properties) | **Indexable & in sitemap only while `keep_indexed: true`** and the page retains useful, maintained locality/spec context; set `keep_indexed: false` (`noindex, follow` + excluded from sitemap) once stale. |
| `withdrawn` | **No** | **No** (excluded from build output & removed from sitemaps) | **`301` in `dist/.htaccess` (`src/data/redirects.json`) ONLY when a genuine equivalent replacement exists (`has_equivalent_replacement: true` + distinct target listing); otherwise `410 Gone`.** Build-time validation forbids redirecting withdrawn listings to `/`, locale homepages, or unrelated generic category hubs. |

---

## 2. Prompt-Driven Property Addition & Update Workflow (Google Antigravity)

Because there is no backend admin UI, all inventory updates flow through a disciplined **Prompt → Validate → Build → Review → Commit** loop:

1. **Owner Prompt Input:** Owner provides property facts, listing source (`business_owned`, `directly_represented`, `owner_listed`, `builder_project`, `agent_listed`), photos, and any verified regulatory details.
2. **Missing-Fact & Honesty Gate:** Antigravity checks all mandatory schema fields. **If price, area unit, approval status, or verification status is missing, Antigravity asks the owner or marks it `unverified`/`draft`—never guessing or inventing values.**
3. **Duplicate Check:** Validation script scans existing `src/content/properties/*.yaml` for matching `(locality_slug + category + transaction_type + area ±5% + price ±10%)` or identical image perceptual hashes/filenames and flags potential duplicates for owner confirmation.
4. **Canonical File & Media Preparation:**
   - Assign next sequential permanent `PID-DDN-xxxxxx` ID.
   - Strip EXIF metadata and optimize photos into `src/assets/properties/pid-ddn-xxxxxx/`.
   - Author natural, non-machine-duplicated `en`, `hi` (Devanagari), and `hinglish` copy + localized `alt` text.
5. **Pre-Commit Validation:** Run `npm run validate` (Zod schema + unique ID/slug + translation completeness + duplicate scan) and `npm run build` (`astro check` + `astro build` + canonical/hreflang/sitemap check).
6. **Git Review & Publish:** Commit to feature branch → owner reviews diff & local preview → merge to `main` → deploy `dist/` when authorized.

---

## 3. Offline Verification & Regulatory Rules (Dehradun / Uttarakhand)

**Zero-Assumption Rule:** Never publish "Verified", "MDDA Approved", "UKRERA Registered", or "Residential / Buildable" unless the owner has verified the underlying evidence offline and explicitly authorized setting those fields.

- **Ownership & Authorization:** Owner retains *Khatauni*, sale deed, or signed mandate **offline** (never in GitHub). Only `attribution` and `verification.verified_scopes` metadata go into YAML.
- **MDDA Check:** Inside MDDA planning limits, confirm permit/layout approval via `mddaonline.in` before marking `mdda_status: 'approved_verified'`. Outside MDDA limits, explicitly mark `'outside_mdda_limits'`.
- **UKRERA Check:** Projects > **500 sq.m** or > **8 units/plots** must have a verified `ukrera_reg_no` (`ukrera.uk.gov.in`) before marking `'registered'`.
- **Land-Use & Bhoo Kanoon Disclosure:** Flag rural/agricultural-adjacent plots with `land_use_status` and display non-legal-advice buyer guidance (Section 143 requirement and Uttarakhand's 250 sq.m outer non-domicile residential cap).
- **Staleness Audits:** Include `last_verified_at` in every verified listing; a build-time warning script flags active listings older than 60 days (Rent) or 90 days (Sale) for owner re-confirmation.
