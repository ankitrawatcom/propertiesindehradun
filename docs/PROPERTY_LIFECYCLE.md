# Property Lifecycle, Verification & Duplicate Detection — PropertiesInDehradun.in

**Document Status:** Phase 0 Governance & Workflow Spec  

---

## 1. Property Status State Machine

Every property in `properties` moves through an explicit, audited lifecycle. **Only `published` properties appear as available inventory in public search and active category grids.**

```mermaid
stateDiagram-v2
    [*] --> draft
    draft --> pending_review: Submit for review
    pending_review --> verification_pending: Initial check passed
    pending_review --> rejected: Invalid / spam / incomplete
    verification_pending --> approved: Verification & authority checks passed
    verification_pending --> rejected: Failed ownership / legal check
    approved --> published: Static build / fallback live
    published --> under_offer: Buyer/tenant offer active
    under_offer --> published: Offer fell through
    published --> sold: Sale completed
    under_offer --> sold: Sale completed
    published --> rented: Rental leased
    under_offer --> rented: Rental leased
    published --> suspended: Admin hold / stale / discrepancy
    suspended --> verification_pending: Re-verification required
    published --> withdrawn: Owner/advertiser withdrew
    sold --> archived: Retention window
    rented --> archived: Retention window
    withdrawn --> archived: Retention window
    rejected --> archived: Retention window
```

### Public Visibility & SEO Rules by Status

| Status | Appears in Search / Active Inventory? | Direct URL Behavior | SEO / Schema Handling |
|---|---|---|---|
| `draft`, `pending_review`, `verification_pending`, `approved` | **No** | `404` publicly | Excluded from sitemaps |
| `published` | **Yes** | `200 OK` | `index, follow`; `Offer.availability = InStock` |
| `under_offer` | Configurable (marked "Under Offer" — excluded from default "Available Now" filter if desired) | `200 OK` | `Offer.availability = LimitedAvailability` + visible banner |
| `sold` / `rented` | **No** (excluded from active inventory immediately!) | `200 OK` with clear "Sold / Rented" banner + similar active properties OR `301` after sunset | `Offer.availability = SoldOut`; removed from active-inventory feed; optional `noindex` after sunset window |
| `withdrawn` | **No** | `301` to parent locality/category page (or `410 Gone` if sensitive) | Removed from sitemap; redirect preserved in `seo_redirects` |
| `suspended` / `rejected` / `archived` | **No** | `404` / `410` (or `301` if former high-equity slug) | Excluded from sitemap |

---

## 2. Verification & Regulatory Workflow (Uttarakhand / Dehradun)

**Zero-Assumption Rule:** Never display "Verified", "MDDA Approved", "RERA Registered", or "Residential / Buildable" unless the corresponding check in `verification_records` is `verified` with logged evidence.

### Verification Scopes
1. **Identity & Listing Authorization (`listing_authorization`):**
   - Confirm submitter (`owner`, `agent`, `builder`, or `business_rep`).
   - Require signed mandate/consent or direct ownership match before publishing third-party properties.
2. **Ownership Record (`ownership`):**
   - Review *Khatauni* (`bhulekh.uk.gov.in`), registered Sale Deed / Conveyance Deed, or Builder Allotment/Possession documents stored in `property_documents` (private storage).
3. **MDDA Layout / Building Plan (`mdda_approval`):**
   - For properties inside MDDA planning areas, verify Khasra/village/permit number against official MDDA approved layout/plan lists (`mddaonline.in`).
   - If outside MDDA limits, explicitly classify `not_applicable_outside_mdda`—never label as "MDDA Approved".
4. **UKRERA Status (`ukrera_status`):**
   - Projects/colonies > **500 sq. metres** or > **8 units/plots** require valid `ukrera_reg_no` checked against `ukrera.uk.gov.in`.
   - Smaller standalone resales/single plots marked `exempt_under_threshold` or `not_applicable`.
5. **Land-Use & Bhoo Kanoon Flag (`section_143_land_use`):**
   - For plots/land, check whether revenue land has formal **Section 143** non-agricultural declaration, and flag agricultural/rural parcels with mandatory buyer-eligibility disclaimers (including Uttarakhand's non-domicile agricultural ban and 250 sq.m outer residential ceiling).
6. **Physical / Media Check (`physical_inspection`):**
   - Optional field visit or live video verification; records `last_verified_at`.

### Unclear / Missing Information Rule
- If any legal or regulatory document is missing or ambiguous, the reviewer marks that scope `flagged` or `pending` and routes it for human review—never guessing or publishing unverified approval claims.

---

## 3. Duplicate Detection Mechanism (Human-in-the-Loop)

When a listing is saved or submitted for review, an automated scoring check scans active/recent properties and inserts flagged pairs into `duplicate_candidates`:

| Signal | Detection Method | Weight / Trigger |
|---|---|---|
| **Owner / Agent Contact** | Exact match on `owners.phone_hash` or `agents.phone_hash` | High signal when paired with same locality/category |
| **Normalized Address** | Exact/fuzzy match on `address_normalized_hash` (normalized street/colony/khasra tokens) | High signal |
| **Geo-Proximity** | Haversine distance ≤ 100 metres on `(approx_lat, approx_lng)` + same `category_id` | Medium-High signal |
| **Photographic Similarity** | Hamming distance ≤ 6 on 64-bit `property_images.perceptual_hash` | Very High signal (catches re-uploaded broker photos!) |
| **Attribute Signature** | Same `locality_id` + `category_id` + `transaction_type` + `bedrooms` + area within ±5% + price within ±10% | Supporting signal |

**Mandatory Governance Rule:** Duplicate candidates are **never auto-merged**. A human `Operations Manager` or `Super Admin` inspects side-by-side records in the Verification Queue and marks them `confirmed_duplicate` (rejecting/linking the duplicate submission) or `dismissed_distinct` (e.g., two different flats in the same apartment tower).

---

## 4. Staleness & Re-Verification Cadence

- Published listings automatically trigger a **Re-Verification Reminder** in Admin after **60 days (Rent)** and **90 days (Sale)** via daily PHP Cron.
- Unconfirmed listings past the grace period move to `suspended` or `verification_pending` so buyers never encounter stale "ghost inventory".
