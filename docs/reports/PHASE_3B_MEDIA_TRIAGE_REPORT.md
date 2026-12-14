# Phase 3B Report — Media Triage & Locality Verification Preparation (`PID-DDN-000001`)

**Project:** PropertiesInDehradun.in (`https://propertiesindehradun.in/`)  
**Property ID:** `PID-DDN-000001`  
**Branch:** `phase-0/foundation-architecture`  
**Status:** `draft` (Unpublished; zero public pages or sitemap entries generated)

---

## 1. Original ZIP Archive Inventory & Integrity Check

Both owner-supplied archives were located in `C:\Users\Ankit\Downloads` and extracted read-only into the private off-bundle triage workspace (`<appDataDir>\brain\9bb69789-88a3-4a61-9fcb-ca6f345ed179\scratch\pid-ddn-000001-triage\originals\`). Both original `.zip` files remain untouched.

| Archive | Original Filename | Size (Bytes) | SHA-256 Checksum | Path / Safety Audit | Contents |
|---|---|---|---|---|---|
| **Archive 1** | `WhatsApp Unknown 2026-12-14 at 15.35.37.zip` | `11,004,045` | `08DD94876A93D449BA5480022993B6AC569D54B9DC687EF465938911D43A9B96` | Clean flat filenames; zero traversal/executables | 1 JPEG photograph + 4 MP4 videos |
| **Archive 2** | `WhatsApp Unknown 2026-12-14 at 15.35.42.zip` | `12,215,784` | `E86C7259C3ABE8E38C6CC3290E1BF9AE979E907C5762F775B6A65CC8A3BFF3C8` | Clean flat filenames; zero traversal/executables | 9 JPEG photographs + 2 MP4 videos |

- **Total Media Found:** **10 JPEG photographs** + **6 MP4 videos** (`16` files total).
- **Binary Duplicate / Corrupt Files Check:** All `16` extracted files have **16 distinct SHA-256 hashes** (`0` corrupt files, `0` unsupported formats). Because both archives reused identical WhatsApp filenames (`WhatsApp Image 2026-12-14 at 15.31.15.jpeg`, etc.), extracting into separate `archive-01/` and `archive-02/` vault subdirectories prevented collisions.

---

## 2. Photograph Review, Classification & Gallery Order

Contact sheet generated outside public bundle at:  
`<appDataDir>\brain\9bb69789-88a3-4a61-9fcb-ca6f345ed179\scratch\pid-ddn-000001-triage\previews\contact-sheet-photos.png`

| ID | Archive & Original Filename | Dimensions | Bytes | Format | SHA-256 | Sharpness Proxy / Notes | Classification & Gallery Order |
|---|---|---|---|---|---|---|---|
| **P01** | `archive-01 / WhatsApp Image 2026-12-14 at 15.31.15.jpeg` | `1280×960` | `155,931` | JPEG | `C99B32D777519B32D6F8BCAB48F4289E70EBB3D5F18F29C1CCABE450B5DBD489` | Wide valley ridge panorama under overcast sky; clean landscape framing | **APPROVED — Gallery #1 (Primary)** |
| **P08** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (7).jpeg` | `1600×721` | `217,092` | JPEG | `B5DD05DCB08592A2AD483D83397F51E3E61B496A8EFAC626B0C8898E016F649F` | Bright daylight valley overlook framed by hillside greenery; zero people | **APPROVED — Gallery #2** |
| **P03** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (2).jpeg` | `1600×721` | `306,741` | JPEG | `9E0D78C543416FFF8E77D17E2960A6D812D4A5599D4F239EBFB69578866EBD4B` | Terraced clearing with camp tents, water tank, cut earth ledges (`53.63`) | **APPROVED — Gallery #3** |
| **P05** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (4).jpeg` | `1600×721` | `316,881` | JPEG | `59DE88CBAB4E70DDDF55A030702185ED40D13EAAC0562B14FFA7BF7433B35A5B` | Unpaved dirt approach track alongside stone retaining wall + valley backdrop (`45.02`) | **APPROVED — Gallery #4** |
| **P10** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15.jpeg` | `1600×721` | `367,673` | JPEG | `09A87D3111CC596DC891075C85FD3486C42AC024E73248D1808BB694E7DDC840` | Upper terrace earth slope, banana plants, and small hillside structure (`52.84`) | **APPROVED — Gallery #5** |
| **P09** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (8).jpeg` | `1600×721` | `369,003` | JPEG | `6081FF67E5F7967C54B6846213420F450282CF971F689554E24B286F92CC2154` | Earthen/rocky slope terrain and natural vegetation (`53.95`) | **APPROVED — Gallery #6** |
| **P02** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (1).jpeg` | `1600×721` | `273,704` | JPEG | `F694D82CCB29DD7D4FAE1300557349B50DF1C82DACD38384398EC902E7856B6A` | Dense natural green hillside canopy toward mountain ridges (`45.34`) | **APPROVED — Gallery #7** |
| **P04** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (3).jpeg` | `1600×721` | `104,887` | JPEG | `DA632715FC23F1C965F47F26FCEBA863152CE94D96CD67E5DA746842CB6C724D` | Overexposed / hazy distant valley shot (`19.14`), near-duplicate angle to P01/P08 (`Hamming d=6`) | **FLAGGED / EXCLUDED (Low contrast & redundant)** |
| **P06** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (5).jpeg` | `1600×721` | `302,123` | JPEG | `C5A6241E496BCB27505EC718F0DD4DCEC2E07FB1298575BBEAB153AC7B9A1ADE` | Identifiable person standing at right edge; scene covered cleanly by P02 | **FLAGGED / EXCLUDED (Bystander PII & redundant)** |
| **P07** | `archive-02 / WhatsApp Image 2026-12-14 at 15.31.15 (6).jpeg` | `1600×721` | `206,868` | JPEG | `98780AABB41A4AEE2549BD16E36482C86CDECCEDCB19076F393C66D95F22E5BC` | Two people visible in lower foreground; clearing shown cleanly in P03 | **FLAGGED / EXCLUDED (Bystander PII & redundant)** |

---

## 3. Video Review, Frame Previews & Hosting Compatibility

Video frame preview grid generated outside public bundle at:  
`<appDataDir>\brain\9bb69789-88a3-4a61-9fcb-ca6f345ed179\scratch\pid-ddn-000001-triage\previews\contact-sheet-videos.png`

All 6 files use MP4 (`h264`, `yuv420p`, `aac`), compatible with standard HTML5 static playback without paid video services.

| ID | Archive & Original Filename | Duration | Resolution | Bytes | SHA-256 | Suggested Poster & Assessment | Suitability |
|---|---|---|---|---|---|---|---|
| **V01** | `archive-01 / WhatsApp Video 2026-12-14 at 15.31.15 (1).mp4` | `52.28s` | `1024×576` | `7,925,818` | `09A89005B652A7B3FE42DA77D3E004D4F697C1DF2D1BFAC03BED97F5C722744A` | `V01-frame-2.jpg` (`26.14s`). Full site track & terraced clearing tour; clean of bystanders. | **SUITABLE — Primary Video (`sort_order: 1`)** |
| **V04** | `archive-01 / WhatsApp Video 2026-12-14 at 15.31.15.mp4` | `13.52s` | `1024×576` | `2,368,717` | `DE6AA9E7EC351AF4BCD7472F5E398D9E895E3A76AD005691C2741A2DA91F8F99` | `V04-frame-1.jpg` (`2.03s`). Smooth Dehradun valley skyline pan from hillside ridge. | **SUITABLE — Secondary Video (`sort_order: 2`)** |
| **V05** | `archive-02 / WhatsApp Video 2026-12-14 at 15.31.15 (1).mp4` | `17.83s` | `848×480` | `4,039,776` | `67D2CCE3BEF1B5A78AA30A14FD996805B7F9FBF901884E381EF4C0C4422E3D43` | `V05-frame-2.jpg` (`8.91s`). Mountain valley notch & hillside slope sweep (`480p`). | **SUITABLE — Tertiary Video (`sort_order: 3`)** |
| **V06** | `archive-02 / WhatsApp Video 2026-12-14 at 15.31.15.mp4` | `46.68s` | `1024×576` | `5,709,186` | `3F2C0C9DA1BE80A950EE073F69024D30CA3E3D20A705DB7F79E04A27940AD036` | Shows track & cityscape, but bystander head enters frame at `~23.3s` + zoomed haze (`~39.7s`). | **FLAGGED FOR OWNER TRIM / REVIEW** |
| **V02** | `archive-01 / WhatsApp Video 2026-12-14 at 15.31.15 (2).mp4` | `1.10s` | `1024×576` | `289,682` | `A8B5AE96D3BD0F5D63D2B5AC488E7645FBA5A7721FB243F323ED35BB0BE20395` | `1.1s` micro-clip of distant hazy skyline; covered cleanly by V04. | **EXCLUDED (Too short / Redundant)** |
| **V03** | `archive-01 / WhatsApp Video 2026-12-14 at 15.31.15 (3).mp4` | `1.11s` | `1024×576` | `263,059` | `6F4BAEDDFF53656F8F66109FEE0D753ED179C0563AC34BFD4921436DCB0201A8` | `1.1s` micro-clip of distant hazy skyline; covered cleanly by V04. | **EXCLUDED (Too short / Redundant)** |

*Static video playback rule:* No raw `.mp4` files were placed inside `public/` or `dist/` during draft staging. Once approved for publishing, `V01` (`7.9 MB`), `V04` (`2.4 MB`), and `V05` (`4.0 MB`) can be served directly via muted-first static `<video poster="..." preload="none" controls>` without third-party subscriptions (keep optional audio-strip check if owner desires silent clips).

---

## 4. Optimized Derivative Inventory & EXIF Verification

All `7` approved photographs and `3` clean video poster frames were processed via Sharp (`rotate()`, `resize({ width: 1600, withoutEnlargement: true })`, `mozjpeg` Q84 without `.withMetadata()`) into `src/assets/properties/pid-ddn-000001/`, and verified with `sharp(file).metadata()` and simulated WebP (`960w`) / JPEG (`1200w`) pipeline transforms:

| Source | Derivative Filename (`src/assets/properties/pid-ddn-000001/`) | Dims | Source Bytes | `960w` WebP Bytes | `1200w` JPEG Bytes | EXIF / ICC / XMP Present? |
|---|---|---|---|---|---|---|
| `P01` | `pid-ddn-000001-01-dehradun-valley-ridge-panorama.jpg` | `1280×960` | `162,798` | `82,996` | `166,712` | `false / false / false` |
| `P08` | `pid-ddn-000001-02-daylight-valley-horizon-view.jpg` | `1600×721` | `224,824` | `85,848` | `154,638` | `false / false / false` |
| `P03` | `pid-ddn-000001-03-terraced-clearing-site-platform.jpg` | `1600×721` | `317,771` | `137,012` | `228,749` | `false / false / false` |
| `P05` | `pid-ddn-000001-04-hillside-approach-track-retaining-wall.jpg` | `1600×721` | `329,836` | `134,524` | `227,155` | `false / false / false` |
| `P10` | `pid-ddn-000001-05-upper-terrace-cut-slope-foliage.jpg` | `1600×721` | `380,900` | `156,420` | `258,190` | `false / false / false` |
| `P09` | `pid-ddn-000001-06-natural-ridge-terrain-soil-profile.jpg` | `1600×721` | `382,246` | `154,362` | `259,046` | `false / false / false` |
| `P02` | `pid-ddn-000001-07-dense-green-hillside-tree-canopy.jpg` | `1600×721` | `282,620` | `118,740` | `201,886` | `false / false / false` |
| `V01` poster | `pid-ddn-000001-video-01-site-walkthrough-poster.jpg` | `1024×576` | `105,358` | `85,078` | `112,834` | `false / false / false` |
| `V04` poster | `pid-ddn-000001-video-02-valley-horizon-pan-poster.jpg` | `1024×576` | `71,527` | `45,708` | `75,273` | `false / false / false` |
| `V05` poster | `pid-ddn-000001-video-03-hillside-slope-pan-poster.jpg` | `848×480` | `57,440` | `48,548` | `61,262` | `false / false / false` |

- **EXIF Removal Result:** **0** derivatives retain EXIF, GPS, ICC, or XMP metadata (`hasExif: false`, `hasIcc: false`, `hasXmp: false`).
- **Draft Bundle Isolation (`staged_images` / `staged_videos`):** Because Astro's `image()` Content Collection loader emits any referenced `media.images` into `dist/_astro/` even for `draft` entries, curated assets for `PID-DDN-000001` are held in `media.staged_images` and `media.staged_videos` (validated on disk by `validate-content.ts`) with `media.images: []`, ensuring **zero** `000001` files enter `dist/_astro/` until owner promotion to `published`.

---

## 5. Locality Verification Preparation (`30.396244, 78.143028`)

- **Submitted Coordinates:** `30.396244, 78.143028` (`30°23'46.5"N 78°08'34.9"E`)
- **Google Maps URL:** `https://www.google.com/maps?q=30.396244,78.143028`

| Verification Layer | Findings | Sources Checked | Confidence & Limitations |
|---|---|---|---|
| **Geographic / Valley Corridor** | Coordinates lie in the northeastern foothill belt east/northeast of **Sahastradhara** toward **Maldevta**, transitioning from Dehradun valley fringe into rural forested hill slopes. | `macaulaylibrary.org`, `mapcarta.com` | **Medium-High** for general geographical corridor; **not** legal proof of postal address or planning zone. |
| **Candidate Village / Revenue Mauza** | Closest matched named settlement is **Bhaiswargaon (Bheswargaon)** (`~30.3970° N, 78.1413° E`, ~180 m northwest of pin), Census 2011 Village Code `045164`, **Raipur Block, Dehradun Tehsil, Dehradun District, Uttarakhand**, PIN `248179`. Nearby forest/road records cite the PMGSY *Maldevta–Sherkashila to Bheswargaon Motor Road*. | `mapsofindia.com`, `euttaranchal.com`, `forestsclearance.nic.in` | **Candidate only (Unverified).** Must check Khasra/Khatauni Mauza boundary on `https://bhulekh.uk.gov.in/`. |
| **Administrative / Planning Authority** | Falls in Dehradun District / Dehradun Tehsil (`Raipur` block). Neighbouring Sahastradhara–Maldevta belt appears near outer eco-sensitive / rural-urban boundaries of the MDDA Master Plan (Draft Master Plan 2041). | `mddaonline.in`, `bhulekh.uk.gov.in` | **Unverified.** Requires Mauza-level zoning check and owner record review before stating MDDA inclusion or exemption. |

- **Decision Applied:** `location.locality_slug` remains **UNSET** in `src/content/properties/pid-ddn-000001.yaml`. No locality, road width, or revenue boundary was guessed.

---

## 6. Unresolved Owner Verification Checklist

1. Supply *Khatauni* / Khasra reference (offline vault) to confirm exact revenue village (Bhaiswargaon vs adjoining Mauza) via `bhulekh.uk.gov.in`.
2. Confirm exact revenue settlement *bigha* conversion benchmark before adding any square-foot equivalent.
3. Confirm approach track legal width, public vs private right-of-way, water source (tank source vs permanent supply), and electricity meter availability.
4. Verify MDDA zone / eco-sensitive zone / Section 143 or commercial CLU applicability via `mddaonline.in` before mentioning buildability or commercial/hotel permissions publicly.
5. Review excluded media (`P04`, `P06`, `P07`, `V02`, `V03`, `V06`) and approve the `01`–`07` gallery order and whether to include `V01`, `V04`, `V05` for future publication.
6. Confirm verified ownership/authorization details and Hindi/Hinglish translations prior to promoting from `status: draft`.

---

## 7. Files Created & Modified in Phase 3B

- Created: `docs/reports/PHASE_3B_MEDIA_TRIAGE_REPORT.md`
- Created (public-ready EXIF-clean image derivatives & posters): `src/assets/properties/pid-ddn-000001/*.jpg` (`10` files)
- Modified: `src/content/properties/pid-ddn-000001.yaml` (updated fact provenance, Google Maps URL, visual road/utility triage notes, gallery & video metadata; retained strictly in `status: draft`)
- Private working files preserved outside repository/public bundle: `<appDataDir>\brain\9bb69789-88a3-4a61-9fcb-ca6f345ed179\scratch\pid-ddn-000001-triage\`
