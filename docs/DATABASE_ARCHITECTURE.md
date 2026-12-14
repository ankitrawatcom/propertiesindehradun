# Database Architecture — PropertiesInDehradun.in

**Document Status:** Phase 0 Preliminary Blueprint  
**Target RDBMS:** MySQL 8.0+ / MariaDB 10.6+ (InnoDB)  
**Character Set / Collation:** `utf8mb4` / `utf8mb4_unicode_ci` (mandatory for Devanagari Hindi + Latin/Hinglish)

---

## 1. Design Principles

1. **Single Canonical Property Entity:** Every physical property has exactly one canonical row in `properties` with a permanent immutable ID (`id`) and human-readable reference code (`public_code`, e.g., `PID-DDN-000104`). Language versions live in `property_translations`—never duplicate `properties` rows for translations.
2. **Strict Separation of Authority Roles:** Owner, Advertiser, Agent, Builder, Business Representative, Listing Authorization, and Verification Evidence are distinct entities so the system always knows *who owns it*, *who submitted it*, and *who is legally authorized to market it*.
3. **Non-Silent Area Measurement Integrity:** Store raw numeric area + declared unit (`sqft`, `sqyd`, `sqm`, `acre`, `bigha`, `biswa`, `nali`). Approximate comparison values (`normalized_area_sqft`) carry an explicit `is_area_approximate` flag and conversion note—never presenting regional `bigha`/`biswa` estimates as exact legal area.
4. **History & SEO Preservation:** Sold, rented, and withdrawn properties remain in the database with lifecycle timestamps and redirect/SEO state (`seo_redirects`) rather than being hard-deleted.
5. **PII & Private Document Isolation:** Sensitive owner KYC, phone numbers, and property deeds are separated from public listing tables and never queried by public page builders.

---

## 2. Entity Relationship Diagram

```mermaid
erDiagram
    property_categories ||--o{ property_categories : "parent_id"
    property_categories ||--o{ property_category_translations : "has"
    property_categories ||--o{ properties : "categorizes"

    localities ||--o{ localities : "parent_locality_id"
    localities ||--o{ locality_translations : "has"
    localities ||--o{ properties : "locates"

    owners ||--o{ properties : "legal_owner"
    builders ||--o{ properties : "developer"
    agents ||--o{ advertisers : "profile"
    owners ||--o{ advertisers : "profile"
    builders ||--o{ advertisers : "profile"
    users ||--o{ advertisers : "business_rep"

    properties ||--o{ listing_authorizations : "authorized_by"
    advertisers ||--o{ listing_authorizations : "holds"
    property_documents ||--o{ listing_authorizations : "evidences"

    properties ||--o{ property_translations : "localized_in"
    properties ||--o{ property_images : "shows"
    properties ||--o{ property_floor_plans : "plans"
    properties ||--o{ property_documents : "private_docs"
    properties ||--o{ verification_records : "verified_via"
    properties ||--o{ property_amenities : "features"
    amenities ||--o{ property_amenities : "assigned"

    properties ||--o{ duplicate_candidates : "property_a"
    properties ||--o{ duplicate_candidates : "property_b"

    leads ||--o{ enquiries : "submits"
    properties ||--o{ enquiries : "receives"

    users ||--o{ user_sessions : "authenticates"
    roles ||--o{ users : "grants"
    roles ||--o{ role_permissions : "has"
    permissions ||--o{ role_permissions : "defines"
    users ||--o{ audit_logs : "performs"
```

---

## 3. Core Table Specifications

### 3.1 Taxonomy & Geography

#### `property_categories`
- `id` BIGINT UNSIGNED PK AUTO_INCREMENT
- `slug` VARCHAR(64) UNIQUE NOT NULL (`plot`, `residential-land`, `flat`, `apartment`, `independent-house`, `duplex`, `villa`, `luxury-home`, `vacation-home`, `holiday-home`)
- `parent_id` BIGINT UNSIGNED NULL FK → `property_categories.id`
- `is_land_category` TINYINT(1) NOT NULL DEFAULT 0
- `supports_bedrooms` TINYINT(1) NOT NULL DEFAULT 1
- `schema_type` VARCHAR(64) NOT NULL (`SingleFamilyResidence`, `Apartment`, `House`, `Landform` / `Product` fallback)
- `sort_order` INT NOT NULL DEFAULT 0
- `is_active` TINYINT(1) NOT NULL DEFAULT 1

#### `property_category_translations`
- `id` BIGINT UNSIGNED PK
- `category_id` BIGINT UNSIGNED FK NOT NULL
- `locale` ENUM('en-IN','hi-IN','hi-Latn-IN') NOT NULL
- `name` VARCHAR(100) NOT NULL
- `plural_name` VARCHAR(100) NOT NULL
- `UNIQUE (category_id, locale)`

#### `localities`
- `id` BIGINT UNSIGNED PK
- `slug` VARCHAR(100) UNIQUE NOT NULL (e.g., `rajpur-road`, `sahastradhara-road`, `purkul`, `doiwala`)
- `parent_locality_id` BIGINT UNSIGNED NULL FK → `localities.id`
- `zone_classification` ENUM('dehradun_municipal','mdda_planning_area','dehradun_district_outer','nearby_corridor') NOT NULL
- `city` VARCHAR(80) NOT NULL DEFAULT 'Dehradun'
- `district` VARCHAR(80) NOT NULL DEFAULT 'Dehradun'
- `state` VARCHAR(80) NOT NULL DEFAULT 'Uttarakhand'
- `postal_code` VARCHAR(12) NULL
- `center_lat` DECIMAL(9,6) NULL
- `center_lng` DECIMAL(9,6) NULL
- `is_indexable` TINYINT(1) NOT NULL DEFAULT 0 (enabled only when editorial value + inventory threshold met)
- `min_listings_to_index` SMALLINT UNSIGNED NOT NULL DEFAULT 3

#### `locality_translations`
- `id` BIGINT UNSIGNED PK
- `locality_id` BIGINT UNSIGNED FK NOT NULL
- `locale` ENUM('en-IN','hi-IN','hi-Latn-IN') NOT NULL
- `name` VARCHAR(120) NOT NULL
- `short_summary` VARCHAR(320) NOT NULL
- `guide_body_md` MEDIUMTEXT NULL
- `faq_json` JSON NULL
- `seo_title` VARCHAR(160) NULL
- `seo_description` VARCHAR(320) NULL
- `UNIQUE (locality_id, locale)`

---

### 3.2 Marketplace Parties & Authority Chain

#### `owners`
- `id` BIGINT UNSIGNED PK
- `full_name` VARCHAR(150) NOT NULL
- `owner_type` ENUM('individual','joint','corporate','trust','business_self') NOT NULL
- `phone_encrypted` VARBINARY(255) NOT NULL
- `phone_hash` CHAR(64) NOT NULL (HMAC-SHA256 for duplicate detection without plaintext exposure)
- `email_encrypted` VARBINARY(255) NULL
- `domicile_declared` ENUM('uttarakhand','non_uttarakhand','unknown') NOT NULL DEFAULT 'unknown'
- `kyc_status` ENUM('unverified','pending','verified','rejected') NOT NULL DEFAULT 'unverified'
- `notes_internal` TEXT NULL
- `created_at`, `updated_at` TIMESTAMP

#### `agents`
- `id` BIGINT UNSIGNED PK
- `full_name` VARCHAR(150) NOT NULL
- `agency_name` VARCHAR(180) NULL
- `phone_encrypted` VARBINARY(255) NOT NULL
- `phone_hash` CHAR(64) NOT NULL
- `email_encrypted` VARBINARY(255) NULL
- `ukrera_agent_reg_no` VARCHAR(100) NULL
- `operating_localities_json` JSON NULL
- `status` ENUM('active','suspended','blacklisted') NOT NULL DEFAULT 'active'
- `created_at`, `updated_at` TIMESTAMP

#### `builders`
- `id` BIGINT UNSIGNED PK
- `company_name` VARCHAR(180) NOT NULL
- `slug` VARCHAR(180) UNIQUE NOT NULL
- `contact_person` VARCHAR(150) NULL
- `phone_encrypted` VARBINARY(255) NULL
- `phone_hash` CHAR(64) NULL
- `website_url` VARCHAR(255) NULL
- `ukrera_promoter_id` VARCHAR(100) NULL
- `verification_status` ENUM('unverified','verified','flagged') NOT NULL DEFAULT 'unverified'
- `created_at`, `updated_at` TIMESTAMP

#### `advertisers`
Unifies who submits/advertises a property without conflating them with the owner:
- `id` BIGINT UNSIGNED PK
- `advertiser_role` ENUM('business_rep','owner','agent','builder') NOT NULL
- `owner_id` BIGINT UNSIGNED NULL FK
- `agent_id` BIGINT UNSIGNED NULL FK
- `builder_id` BIGINT UNSIGNED NULL FK
- `business_user_id` BIGINT UNSIGNED NULL FK → `users.id`
- `display_name_public` VARCHAR(150) NOT NULL
- `is_active` TINYINT(1) NOT NULL DEFAULT 1

#### `listing_authorizations`
- `id` BIGINT UNSIGNED PK
- `property_id` BIGINT UNSIGNED FK NOT NULL
- `owner_id` BIGINT UNSIGNED NULL FK
- `advertiser_id` BIGINT UNSIGNED FK NOT NULL
- `business_rep_user_id` BIGINT UNSIGNED NULL FK → `users.id`
- `authorization_type` ENUM('business_owned','direct_exclusive_mandate','direct_non_exclusive','owner_direct_consent','builder_project_mandate','agent_sub_mandate') NOT NULL
- `evidence_document_id` BIGINT UNSIGNED NULL FK → `property_documents.id`
- `valid_from` DATE NULL
- `valid_until` DATE NULL
- `status` ENUM('pending','active','expired','revoked') NOT NULL DEFAULT 'pending'
- `created_at`, `updated_at` TIMESTAMP

---

### 3.3 Core Property Entities

#### `properties`
- `id` BIGINT UNSIGNED PK
- `public_code` VARCHAR(24) UNIQUE NOT NULL (permanent e.g. `PID-DDN-000001`)
- `category_id` BIGINT UNSIGNED FK NOT NULL
- `transaction_type` ENUM('sale','rent') NOT NULL
- `source_type` ENUM('business_owned','directly_represented','owner_listed','builder_project','agent_listed') NOT NULL
- `owner_id` BIGINT UNSIGNED NULL FK
- `advertiser_id` BIGINT UNSIGNED NOT NULL FK
- `builder_id` BIGINT UNSIGNED NULL FK
- `business_rep_user_id` BIGINT UNSIGNED NULL FK
- `status` ENUM('draft','pending_review','verification_pending','approved','published','rejected','suspended','under_offer','sold','rented','withdrawn','archived') NOT NULL DEFAULT 'draft'
- `asking_price_inr` DECIMAL(15,2) NULL (nullable if rent-only)
- `rent_monthly_inr` DECIMAL(12,2) NULL
- `security_deposit_inr` DECIMAL(12,2) NULL
- `price_negotiable` TINYINT(1) NOT NULL DEFAULT 0
- `locality_id` BIGINT UNSIGNED FK NOT NULL
- `sub_locality_text` VARCHAR(120) NULL
- `address_line_private` VARCHAR(255) NULL (NEVER exposed publicly)
- `address_normalized_hash` CHAR(64) NULL (for duplicate detection)
- `city` VARCHAR(80) NOT NULL DEFAULT 'Dehradun'
- `district` VARCHAR(80) NOT NULL DEFAULT 'Dehradun'
- `state` VARCHAR(80) NOT NULL DEFAULT 'Uttarakhand'
- `postal_code` VARCHAR(12) NULL
- `approx_lat` DECIMAL(9,6) NULL
- `approx_lng` DECIMAL(9,6) NULL
- `location_precision` ENUM('locality_centroid','corridor_approx','street_approx') NOT NULL DEFAULT 'locality_centroid'
- `carpet_area` DECIMAL(12,2) NULL
- `carpet_area_unit` ENUM('sqft','sqyd','sqm') NULL
- `builtup_area` DECIMAL(12,2) NULL
- `builtup_area_unit` ENUM('sqft','sqyd','sqm') NULL
- `plot_area` DECIMAL(12,4) NULL
- `plot_area_unit` ENUM('sqft','sqyd','sqm','acre','bigha','biswa','nali') NULL
- `normalized_area_sqft` DECIMAL(14,2) NULL (computed strictly for search sorting; NULL or flagged when approximate)
- `is_area_approximate` TINYINT(1) NOT NULL DEFAULT 0
- `area_conversion_note` VARCHAR(255) NULL
- `bedrooms` TINYINT UNSIGNED NULL
- `bathrooms` TINYINT UNSIGNED NULL
- `balconies` TINYINT UNSIGNED NULL
- `furnishing_status` ENUM('unfurnished','semi_furnished','fully_furnished','not_applicable') NOT NULL DEFAULT 'not_applicable'
- `parking_spaces` TINYINT UNSIGNED NULL
- `parking_type` ENUM('none','open','covered','stilt','garage') NOT NULL DEFAULT 'none'
- `facing` ENUM('north','south','east','west','north_east','north_west','south_east','south_west','unknown') NOT NULL DEFAULT 'unknown'
- `road_width_ft` DECIMAL(6,2) NULL
- `construction_status` ENUM('ready_to_move','under_construction','new_launch','resale','open_plot') NOT NULL
- `possession_status` ENUM('immediate','within_3_months','within_6_months','within_1_year','over_1_year','custom_date') NOT NULL
- `possession_date` DATE NULL
- `is_vacation_home` TINYINT(1) NOT NULL DEFAULT 0
- `is_luxury` TINYINT(1) NOT NULL DEFAULT 0
- `ukrera_applicable` ENUM('yes','no','exempt_under_threshold','unknown') NOT NULL DEFAULT 'unknown'
- `ukrera_reg_no` VARCHAR(100) NULL
- `mdda_approval_status` ENUM('approved_verified','not_applicable_outside_mdda','unverified','pending','unknown') NOT NULL DEFAULT 'unknown'
- `mdda_permit_no` VARCHAR(100) NULL
- `land_use_status` ENUM('residential_sanctioned','sec_143_converted','agricultural_restricted','mixed_use','unknown') NOT NULL DEFAULT 'unknown'
- `is_verified` TINYINT(1) NOT NULL DEFAULT 0 (computed/guarded: 1 ONLY when active `verification_records` verify ownership/authority)
- `last_verified_at` DATETIME NULL
- `listed_at` DATETIME NULL
- `published_at` DATETIME NULL
- `closed_at` DATETIME NULL
- `created_by_user_id` BIGINT UNSIGNED NOT NULL FK
- `created_at`, `updated_at` TIMESTAMP

#### `property_translations`
- `id` BIGINT UNSIGNED PK
- `property_id` BIGINT UNSIGNED FK NOT NULL
- `locale` ENUM('en-IN','hi-IN','hi-Latn-IN') NOT NULL
- `slug` VARCHAR(190) NOT NULL
- `title` VARCHAR(180) NOT NULL
- `summary` VARCHAR(320) NOT NULL
- `description` TEXT NOT NULL
- `highlights_json` JSON NULL
- `seo_title` VARCHAR(160) NULL
- `seo_description` VARCHAR(320) NULL
- `translation_status` ENUM('draft','in_review','approved') NOT NULL DEFAULT 'draft'
- `translated_by_user_id` BIGINT UNSIGNED NULL
- `reviewed_by_user_id` BIGINT UNSIGNED NULL
- `UNIQUE (property_id, locale)`
- `UNIQUE (locale, slug)`

#### `amenities` & `property_amenities`
- `amenities`: `id`, `slug` UNIQUE, `group_name` (`basic`, `security`, `lifestyle`, `utilities`), `name_en`, `name_hi`, `name_hinglish`, `icon_key`
- `property_amenities`: `(property_id, amenity_id)` PK

#### `property_images`
- `id` BIGINT UNSIGNED PK
- `property_id` BIGINT UNSIGNED FK NOT NULL
- `base_path` VARCHAR(255) NOT NULL (e.g. `media/properties/104/img-01`)
- `variants_json` JSON NOT NULL (exact widths & `webp`/`jpg`/`avif` filenames)
- `width` SMALLINT UNSIGNED NOT NULL
- `height` SMALLINT UNSIGNED NOT NULL
- `perceptual_hash` CHAR(16) NULL (64-bit hex dHash/pHash for duplicate photo detection)
- `alt_en` VARCHAR(200) NOT NULL
- `alt_hi` VARCHAR(200) NULL
- `alt_hinglish` VARCHAR(200) NULL
- `is_primary` TINYINT(1) NOT NULL DEFAULT 0
- `sort_order` SMALLINT UNSIGNED NOT NULL DEFAULT 0
- `created_at` TIMESTAMP

#### `property_floor_plans` & `property_videos`
- `property_floor_plans`: `id`, `property_id` FK, `file_path`, `label_en`, `label_hi`, `label_hinglish`, `sort_order`
- `property_videos`: `id`, `property_id` FK, `provider` (`youtube`,`vimeo`,`self_hosted`), `video_url`, `caption_en`, `sort_order`

---

### 3.4 Private Documents, Verification & Duplicate Detection

#### `property_documents` (PRIVATE — NEVER EXPOSED PUBLICLY)
- `id` BIGINT UNSIGNED PK
- `property_id` BIGINT UNSIGNED FK NOT NULL
- `doc_type` ENUM('khatauni','sale_deed','mdda_layout_sanction','ukrera_certificate','section_143_order','encumbrance_cert','owner_id_proof','authorization_letter','other') NOT NULL
- `storage_key` VARCHAR(255) UNIQUE NOT NULL (non-guessable UUID path under `../private_storage/`)
- `original_filename` VARCHAR(255) NOT NULL
- `mime_type` VARCHAR(100) NOT NULL
- `file_size_bytes` INT UNSIGNED NOT NULL
- `sha256_hash` CHAR(64) NOT NULL
- `uploaded_by_user_id` BIGINT UNSIGNED NOT NULL FK
- `retention_until` DATE NULL
- `created_at` TIMESTAMP

#### `verification_records`
- `id` BIGINT UNSIGNED PK
- `property_id` BIGINT UNSIGNED FK NOT NULL
- `verification_scope` ENUM('ownership','listing_authorization','mdda_approval','ukrera_status','section_143_land_use','physical_inspection') NOT NULL
- `outcome` ENUM('pending','verified','flagged','rejected','not_applicable') NOT NULL
- `authority_reference_no` VARCHAR(120) NULL
- `evidence_document_id` BIGINT UNSIGNED NULL FK → `property_documents.id`
- `evidence_notes_internal` TEXT NOT NULL
- `verified_by_user_id` BIGINT UNSIGNED NOT NULL FK
- `verified_at` DATETIME NULL
- `next_review_at` DATETIME NULL
- `created_at` TIMESTAMP

#### `duplicate_candidates`
- `id` BIGINT UNSIGNED PK
- `property_a_id` BIGINT UNSIGNED FK NOT NULL
- `property_b_id` BIGINT UNSIGNED FK NOT NULL
- `match_signals_json` JSON NOT NULL (e.g. `{"phone_hash": true, "geo_meters": 45, "image_phash_dist": 3, "attr_match": 0.9}`)
- `confidence_score` DECIMAL(4,3) NOT NULL
- `review_status` ENUM('open','confirmed_duplicate','dismissed_distinct') NOT NULL DEFAULT 'open'
- `reviewed_by_user_id` BIGINT UNSIGNED NULL FK
- `reviewed_at` DATETIME NULL
- `resolution_note` TEXT NULL
- `UNIQUE (property_a_id, property_b_id)` (enforced `property_a_id < property_b_id`)

---

### 3.5 Leads, Enquiries, RBAC, SEO & Audit Logs

#### `leads` & `enquiries`
- `leads`: `id`, `full_name`, `phone_encrypted`, `phone_hash` INDEX, `email_encrypted`, `preferred_locale`, `intent_type` (`buy`,`rent`,`sell_list`,`general`), `budget_min_inr`, `budget_max_inr`, `preferred_localities_json`, `consent_given` TINYINT(1), `consent_timestamp`, `assigned_to_user_id`, `lead_stage` (`new`,`contacted`,`qualified`,`site_visit_scheduled`,`negotiation`,`won`,`closed_lost`,`spam`), `created_at`, `updated_at`
- `enquiries`: `id`, `lead_id` FK, `property_id` NULL FK, `channel` (`web_form`,`whatsapp_click`,`call_click`,`visit_request`,`buyer_req_form`,`rental_req_form`), `locale`, `message`, `source_page_url`, `utm_source`, `utm_medium`, `utm_campaign`, `ip_hash`, `user_agent_short`, `created_at`

#### `users`, `roles`, `permissions`, `role_permissions`, `user_sessions`
- `users`: `id`, `email` UNIQUE, `full_name`, `password_hash` (Argon2id), `role_id` FK, `is_active`, `totp_secret_encrypted`, `last_login_at`, `created_at`, `updated_at`
- `roles`: `id`, `slug` (`super_admin`,`ops_manager`,`verification_reviewer`,`seo_editor`,`lead_coordinator`), `name`
- `permissions`: `id`, `permission_key` UNIQUE (`property.publish`, `verification.approve`, `private_doc.read`, `lead.read_pii`, `seo.edit`, `audit.read`, etc.)
- `user_sessions`: `id`, `user_id` FK, `token_hash` CHAR(64) UNIQUE, `ip_hash`, `user_agent_hash`, `expires_at`, `revoked_at`, `created_at`

#### `seo_metadata`, `seo_redirects`, `editorial_contents`, `editorial_translations`
- `seo_metadata`: `id`, `entity_type` (`landing_page`,`locality`,`property`,`editorial`), `entity_id`, `locale`, `canonical_url`, `robots_directive` (`index,follow`,`noindex,follow`,`noindex,nofollow`), `schema_override_json`, `updated_at`
- `seo_redirects`: `id`, `source_path` UNIQUE, `target_path` NULL, `http_status` SMALLINT (`301`,`302`,`410`), `reason`, `is_active`, `created_at`

#### `audit_logs` (Append-Only)
- `id` BIGINT UNSIGNED PK
- `actor_user_id` BIGINT UNSIGNED NULL FK
- `actor_role` VARCHAR(64) NULL
- `ip_hash` CHAR(64) NULL
- `action` VARCHAR(100) NOT NULL (e.g., `property.status_changed`, `private_doc.viewed`, `verification.approved`, `auth.login_failed`)
- `entity_type` VARCHAR(64) NOT NULL
- `entity_id` BIGINT UNSIGNED NULL
- `before_json` JSON NULL
- `after_json` JSON NULL
- `created_at` TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP

---

## 4. Indexing Strategy (For Fast Shared-Hosting Queries)

- **Public Search Composite Index on `properties`:**
  - `IDX_pub_search (status, transaction_type, category_id, locality_id, asking_price_inr)`
  - `IDX_pub_rent (status, transaction_type, locality_id, rent_monthly_inr)`
  - `IDX_pub_bhk (status, transaction_type, bedrooms, normalized_area_sqft)`
  - `IDX_pub_verified_date (status, is_verified, published_at DESC)`
- **Duplicate Detection Indexes:**
  - `owners(phone_hash)`, `agents(phone_hash)`, `properties(address_normalized_hash)`, `properties(approx_lat, approx_lng)`, `property_images(perceptual_hash)`
- **Localization & Routing Index:**
  - `property_translations(locale, slug)` UNIQUE
- **Audit & Lead Queries:**
  - `enquiries(property_id, created_at DESC)`, `leads(lead_stage, created_at DESC)`, `audit_logs(entity_type, entity_id, created_at DESC)`

---

## 5. Data Retention & Privacy Policy Alignment

| Data Class | Retention Rule | Rationale |
|---|---|---|
| Sold / Rented / Withdrawn Properties | Retain metadata indefinitely (or anonymize owner link if requested after statutory window); preserve URL & `seo_redirects` | Historical market transparency & SEO equity |
| Private KYC / Ownership Documents | Purge/archive within 90 days after rejected submission or owner removal request (unless legal hold) | Minimize sensitive data liability on shared server |
| Enquiry / Lead PII | Active lifecycle + 24 months inactivity → anonymize/purge PII unless active client consent | Data minimization & privacy hygiene |
| Audit Logs | Minimum 3 years (immutable, append-only) | Security accountability & compliance |
| User Sessions | Expired sessions purged daily via Cron | Prevent table bloat |
