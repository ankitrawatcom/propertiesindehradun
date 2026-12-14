# Prompt-Driven Content Workflows — PropertiesInDehradun.in

**Document Status:** Phase 1 Operations Playbook (Google Antigravity + Git)  
**Rule:** Every workflow operates strictly on structured Git files (`src/content/`, `src/assets/`, `src/data/`). Never invent unverified property facts, prices, approvals, or PII.

---

## Standard Verification & Git Gate (Applies to All Workflows)

Before committing ANY content change:
1. Run `npm run validate:content` (Zod schema + unique ID/slug + translation completeness + non-silent unit checks).
2. Run `npm run check:duplicates` (for property additions/edits).
3. Run `npm run build` (`astro check` + `astro build` + SEO/canonical/hreflang/sitemap audit).
4. Review `git status` and `git diff` with the owner (verifying zero PII, zero private deeds, zero secrets).
5. Commit on a descriptive feature branch; merge to `main` only after owner approval.

---

## 1. Adding a New Property

**Owner Prompt Template:**
> *"Add a new [sale/rent] [category] property in [locality], Dehradun. Listing source: [business_owned / directly_represented / owner_listed / builder_project / agent_listed] ([attribution name]). Price/Rent: [INR]. Area: [value + unit]. Specs: [BHK, bathrooms, facing, road width, furnishing, parking, possession]. Regulatory facts: [UKRERA/MDDA/land-use]. Verification status: [verified on YYYY-MM-DD with scopes OR unverified]. Images located at [local folder]. Create English, Hindi, and Hinglish versions and validate."*

**Antigravity Execution Steps:**
1. Check for any missing mandatory fields (`price`, `area + unit`, `source_type`, `authorization_confirmed`). Ask the owner if missing—**never fabricate**.
2. Scan `src/content/properties/` for the highest existing `PID-DDN-xxxxxx` and allocate `next_id`.
3. Run duplicate heuristics against existing properties in the same `locality_slug` & `category`. Report any candidate match to the owner before proceeding.
4. Strip EXIF metadata from supplied photos and place clean files in `src/assets/properties/pid-ddn-xxxxxx/`.
5. Write `src/content/properties/pid-ddn-xxxxxx.yaml` with `en`, `hi`, and `hinglish` blocks + localized `alt` text.
6. Run validation + `astro build`, show `git diff` summary + local preview paths, and wait for owner commit approval.

---

## 2. Updating an Existing Property

**Owner Prompt Template:**
> *"Update `PID-DDN-xxxxxx`: change [asking_price_inr / description / verification / specs] to [new verified facts]. Update EN, HI, and Hinglish copy consistently and validate."*

**Execution Steps:**
1. Read `src/content/properties/pid-ddn-xxxxxx.yaml` completely.
2. Preserve `id` and existing canonical `slug`s (changing slugs on live pages requires adding a `301` entry in `src/data/redirects.json`).
3. Update modified facts across **all active language blocks** (`en`, `hi`, `hinglish`) so price/area numbers never drift across languages.
4. Update `last_verified_at` only if the owner explicitly re-verified the property.
5. Run validation + build + inspect `git diff`.

---

## 3. Marking a Property Sold

**Owner Prompt Template:**
> *"Mark `PID-DDN-xxxxxx` as `sold` effective [YYYY-MM-DD]. Keep SEO page with Sold notice [OR redirect to locality page]."*

**Execution Steps:**
1. Set `status: "sold"` (never delete the file).
2. Confirm build rules remove the card from all active sale/featured/locality grids and update `Offer.availability` to `SoldOut` (or emit a `301` redirect in `src/data/redirects.json` if owner chooses sunset redirect).
3. Update localized status banner if custom wording is requested; run `validate:content` + `astro build` + inspect `git diff`.

---

## 4. Marking a Property Rented

**Owner Prompt Template:**
> *"Mark `PID-DDN-xxxxxx` as `rented` effective [YYYY-MM-DD]."*

**Execution Steps:**
1. Set `status: "rented"`.
2. Confirm exclusion from active rental inventory grids and XML active-inventory sitemaps (or redirect rule if chosen).
3. Run validation + build + inspect `git diff`.

---

## 5. Withdrawing a Property

**Owner Prompt Template:**
> *"Withdraw `PID-DDN-xxxxxx` from public visibility (reason: owner withdrew). Redirect old URLs to parent locality/category pages."*

**Execution Steps:**
1. Set `status: "withdrawn"`.
2. Add `301` rules for the property's `/en/`, `/hi/`, and `/hinglish/` slugs in `src/data/redirects.json` pointing to the matching locality or category hub (or `410` if owner requests permanent removal).
3. Confirm property page is no longer emitted in `dist/` and no longer in sitemaps, and `.htaccess` includes the generated redirect rule.
4. Run validation + build + inspect `git diff`.

---

## 6. Adding a New Locality Guide

**Owner Prompt Template:**
> *"Create a Dehradun locality guide for [Locality Name] (`[slug]`) classified as `[dehradun_municipal / mdda_planning_area / dehradun_district_outer / nearby_corridor]`. Include researched character, connectivity, regulatory considerations, and FAQs in EN, HI, and Hinglish."*

**Execution Steps:**
1. Add metadata record in `src/content/localities/_index/{slug}.yaml` with `zone_classification` and `min_listings_to_index`.
2. Author original, non-boilerplate localized guides (`en/{slug}.md`, `hi/{slug}.md`, `hinglish/{slug}.md`) with clear municipal vs district distinction and honest caveats.
3. Verify `is_indexable` gating: if active listings < threshold and owner has not flagged `allow_guide_index: true`, ensure `<meta name="robots" content="noindex, follow">` is emitted automatically.
4. Run validation + build + inspect `git diff`.

---

## 7. Updating Translations

**Owner Prompt Template:**
> *"Complete/revise the [Hindi / Hinglish] translation for `[PID-DDN-xxxxxx or guide/locality slug]` and mark `translation.status` as `approved`."*

**Execution Steps:**
1. Check `npm run check:translations` to list all `draft` or missing locale sections.
2. Author natural, culturally idiomatic Hindi (Devanagari) or Hinglish (Roman Hindi) matching the verified source facts—never literal machine-translated dumps.
3. Update localized `alt` text on all images and `seo_title`/`seo_description`.
4. Set `status: "approved"` only after review; run build and verify reciprocal `<link rel="alternate" hreflang="...">` tags appear in `dist/`.

---

## 8. Adding Editorial Content (Buyer / Seller / Regulatory Guides)

**Owner Prompt Template:**
> *"Draft a new [buyer / rental / documentation] guide on `[topic]` in EN, HI, and Hinglish with visible author `[name]`, verified official references, comparison table, and FAQs."*

**Execution Steps:**
1. Create localized Markdown files under `src/content/guides/{en,hi,hinglish}/{slug}.md` with `published_at`, `updated_at`, `author`, `reviewer`, `sources`, and `faqs`.
2. Verify zero unverified legal claims and include standard non-legal-advice disclaimer.
3. Cross-link relevant commercial hubs and localities; run build + Schema (`Article` + `FAQPage`) check + inspect `git diff`.

---

## 9. Running Duplicate Checks

**Owner Prompt Template:**
> *"Run the duplicate property check across all listings and report any potential matches."*

**Execution Steps:**
1. Execute `npm run check:duplicates`.
2. Inspect output pairs flagged by: same `locality_slug` + `category` + `transaction_type`, area within `±5%`, price within `±10%`, matching sub-locality tokens, or image hash similarity.
3. Present flagged pairs side-by-side to the owner for human decision—never auto-delete or auto-merge.

---

## 10. Validating SEO

**Owner Prompt Template:**
> *"Run the full static SEO & multilingual integrity check across the built site."*

**Execution Steps:**
1. Execute `npm run build` followed by `npm run validate:seo` on `dist/`.
2. Confirm: single `<h1>` per page, title/description length boundaries, self-referencing canonicals, 100% reciprocal `hreflang` URLs returning `200`, valid JSON-LD matching visible text, zero missing image `alt`s, valid `sitemap-index.xml` (no `draft`/`sold`/`noindex` leaks), and clean `robots.txt`.

---

## 11. Generating the Static Build

**Owner Prompt Template:**
> *"Run full validation and generate a clean production static build (`dist/`) for review."*

**Execution Steps:**
1. Run `npm run validate:content` → `npm run check:translations` → `npm run check:duplicates` → `npx astro check` → `npm run build` → `npm run validate:seo`.
2. Report build page count, sitemap URL count, total `dist/` size and file/inode count (verifying safe margin under Hostinger's 600,000 inode limit), and `git status`.
3. **Stop before deployment** unless the owner provides separate explicit written authorization for Phase 6 deployment.
