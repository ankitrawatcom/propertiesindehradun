# Media Management Workflow — PropertiesInDehradun.in

**Document Status:** Phase 3A Operational Media Standard  
**Constraint:** Static Hostinger Business shared hosting (`dist/` uploaded via `public_html/`) with zero custom backend storage APIs.

---

## 1. Core Principles

1. **Preserve Originals Offline:** Owner-supplied raw photographs, drone clips, walkthrough videos, and ZIP archives must **never be discarded or overwritten**. Archive raw inputs in the offline encrypted vault under `PropertiesInDehradun_Vault/PID-DDN-xxxxxx/raw/`.
2. **Never Commit Raw ZIPs or Unprocessed Blobs to Git:** Raw `.zip` archives, 100 MB raw camera `.mov`/`.mp4` dumps, and EXIF/GPS-laden photos must **never** be committed to GitHub or placed inside `public/`.
3. **Zero Fake / Stock Substitutions:** Never use stock photos or another listing's images to fill an empty `draft` gallery. Leave `media.images: []` while raw archives are pending extraction, and record archive provenance in `media.raw_archives[]`.

---

## 2. Image Processing Pipeline (Raw ZIP -> Optimized Static Assets)

When processing photos from an owner-supplied ZIP archive:

1. **Unpack & Inventory (Offline):**
   - Extract the ZIP inside `PropertiesInDehradun_Vault/PID-DDN-xxxxxx/unpacked/` (preserving archive filenames and checksums/manifest).
   - Remove duplicates, blurry frames, and frames containing private faces, vehicle plates, Aadhaar/deed papers, or personal contact watermarks.
2. **Strip Sensitive EXIF / GPS Metadata:**
   - Strip camera EXIF/GPS/owner metadata (preserving orientation/color profile) before copying curated files into the Git workspace.
3. **Standardize Naming & Ordering:**
   - Copy cleared high-resolution source images (`.jpg` / `.png` / `.webp`) to:
     `src/assets/properties/pid-ddn-xxxxxx/`
   - Filename convention (descriptive ASCII kebab-case):
     `pid-ddn-xxxxxx-01-approach-road-view.jpg`, `pid-ddn-xxxxxx-02-land-frontage.jpg`, etc.
   - Set `is_primary: true` on exactly one hero cover image (16:10 or 4:3 landscape preferred) and explicit `sort_order` (`1, 2, 3...`) across the gallery.
4. **Build-Time Optimization (`astro:assets` + Sharp):**
   - Because images are imported via Astro `image()` in `src/content/properties/*.yaml` and rendered via `<Picture />` / `getImage()`, `astro build` automatically generates:
     - Responsive **WebP** variants (`widths={[480, 960]}` on cards; up to `1200` on PDP galleries).
     - Fallback **JPEG** (`1200px`) for `og:image` and `RealEstateListing` schema compatibility.
     - **AVIF note:** In Astro v5 (`sharp@0.34.5`), use WebP + JPEG fallback by default (avoiding unnecessary build-time AVIF encoding unless explicitly enabled later on patched Sharp/Astro v7+, reducing build CPU/inode usage on shared hosting).
5. **Localized Alt Text:**
   - Every image entry requires descriptive `alt.en` (`>= 8 chars`), plus natural `alt.hi` and `alt.hinglish` before publishing.

---

## 3. Video Handling & Poster Images

Because Hostinger Business shared hosting has finite disk, bandwidth, and inode quotas:

1. **Short Walkthrough Clips vs Large Videos:**
   - Raw videos from owner ZIPs remain archived offline in `PropertiesInDehradun_Vault/PID-DDN-xxxxxx/raw/`.
   - **Never** embed multi-hundred-megabyte raw video files inside `dist/` or Git.
   - For published web playback, either:
     - **(A)** Store lightweight, H.264/MP4 compressed, audio-checked, muted-preview clips (strict budget target `<= 15 MB` per clip) at an approved static/CDN path **with an explicit poster image**, OR
     - **(B)** Publish unlisted/curated external video URLs (`video_url` / `media.videos[].playback_url`) paired with a local `astro:assets` `poster_image` (`16:9`) so zero third-party embed scripts slow down mobile LCP.
2. **Schema Fields (`media.videos[]`):**
   - `title`: Localized `{ en, hi?, hinglish? }`
   - `sort_order`: Positive integer (`1, 2, ...`)
   - `original_filename`: Exact source filename from the owner's archive
   - `archive_ref`: Reference to which owner ZIP / offline vault batch holds the master file
   - `poster_image`: Optional `image()` thumbnail for fast LCP preview
   - `playback_url`: Optional verified URL once hosted/compressed
   - `duration_sec`: Optional duration in seconds
   - `verification_status`: Provenance tier (`owner_verified`, `seller_provided`, etc.)
3. **Archive Manifest (`media.raw_archives[]`):**
   - Records `archive_label`, `archive_type` (`owner_zip`, `site_visit_batch`, etc.), `media_contents` (`photos_and_videos`, `photos_only`, `videos_only`), `intake_status` (`pending_extraction`, `curated`, `archived_offline`), and `vault_note`.

---

## 4. Media Validation Rules (Automated)

- **`status: 'draft'` / pre-review:** `media.images` may be `[]` if `media.raw_archives` (or `videos`) documents pending offline assets, preventing premature failure while awaiting ZIP curation.
- **`status: 'published'` / `'under_offer'` / `'sold'` / `'rented'`:**
  - Zod enforces `media.images.length >= 1`.
  - `validate-content.ts` verifies at least one image marks `is_primary: true` (or warns/errors on duplicate `sort_order`).
  - `validate-seo.ts` ensures every built `<img ...>` has non-empty `alt` text and PDP `og:image` resolves cleanly in `dist/_astro/`.
