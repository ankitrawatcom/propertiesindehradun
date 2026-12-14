# Multilingual Architecture — PropertiesInDehradun.in

**Document Status:** Phase 0 Finalized Strategy  
**Supported Languages:** English (`en-IN`), Hindi (`hi-IN`), Hinglish (`hi-Latn-IN`)

---

## 1. Language Codes & URL Structure

| Language | BCP 47 Tag (`hreflang`) | `<html lang="...">` | URL Prefix | Script |
|---|---|---|---|---|
| **English (India)** | `en-IN` | `en-IN` | `/en/` | Latin |
| **Hindi (India)** | `hi-IN` | `hi-IN` | `/hi/` | Devanagari |
| **Hinglish (Roman Hindi)** | `hi-Latn-IN` | `hi-Latn` | `/hinglish/` | Latin (Romanized Hindi) |

### Root URL `/` Strategy
- `/` acts as a clean, fast, **language-neutral entry portal** (`x-default`) featuring the brand identity ("Properties in Dehradun"), core marketplace overview, and clear one-tap entry cards/links into `/en/`, `/hi/`, and `/hinglish/` (plus optional non-blocking preference recall cookie/localStorage on repeat direct visits—never forced server redirects that block Googlebot from crawling `/`).
- **Rule:** Never mix all three complete language versions onto one page. Each URL serves exactly one language cleanly.

---

## 2. Canonical, Hreflang & Translation Linking Rules

1. **Self-Referencing Canonicals:** Every page in `/en/...`, `/hi/...`, and `/hinglish/...` emits a canonical tag pointing strictly to **its own full HTTPS URL** (e.g., `/hi/dehradun-mein-plot/` canonicalizes to `https://propertiesindehradun.in/hi/dehradun-mein-plot/`, NEVER cross-canonicalizing Hindi or Hinglish to English).
2. **Reciprocal `hreflang` Matrix:** Every page links to itself and all available localized equivalents + `x-default` (pointing to `/en/` for content pages, or `/` on the root/language gateway):
   ```html
   <link rel="alternate" hreflang="en-IN" href="https://propertiesindehradun.in/en/plots-for-sale-in-dehradun/" />
   <link rel="alternate" hreflang="hi-IN" href="https://propertiesindehradun.in/hi/dehradun-mein-plot/" />
   <link rel="alternate" hreflang="hi-Latn-IN" href="https://propertiesindehradun.in/hinglish/dehradun-mein-plots/" />
   <link rel="alternate" hreflang="x-default" href="https://propertiesindehradun.in/en/plots-for-sale-in-dehradun/" />
   ```
   *(Note: `hi-Latn-IN` is valid BCP 47 for Hindi written in Latin script. Should Google Search Console flag any regional nuance during post-launch monitoring, `hi-Latn` is the fallback BCP 47 tag to verify in GSC—logged in `OPEN_DECISIONS.md`.)*
3. **Partial Translation Handling:**
   - If a property or guide is not yet translated into all three languages (`translation_status != 'approved'`), **do NOT publish machine-dumped placeholder text**.
   - Only emit `<link rel="alternate" hreflang="...">` for language versions that actually exist as `published` and `approved` (`200 OK`).
   - In the language switcher UI, unavailable translations show a graceful fallback link to that language's parent category/home page rather than a broken `404`.

---

## 3. Single Canonical Property + Linked Language Variants

- **Content Collection Rule:** One physical property = one canonical file in `src/content/properties/{pid}.yaml` (`id`, price, coordinates, area, status, images). See [CONTENT_ARCHITECTURE.md](CONTENT_ARCHITECTURE.md).
- **Translation Blocks:** Up to 3 localized `translations` sections (`en`, `hi`, `hinglish`) inside that canonical file, each carrying:
  - Localized `slug` (URL-safe ASCII even for Hindi pages if preferred for clean sharing, e.g., `/hi/property/rajpur-road-3bhk-flat-pid-104/`, OR Devanagari slug—see `OPEN_DECISIONS.md`; ASCII-transliterated slugs with Devanagari `<h1>`/title/meta are strongly recommended to avoid ugly `%E0%A4...` percent-encoded copy-paste URLs).
  - Localized `title`, `summary`, `description`, `highlights_json`, `seo_title`, `seo_description`, and localized `alt` text on `property_images`.

---

## 4. Content Quality & Tone Guidelines per Language

| Language | Tone & Vocabulary Rules |
|---|---|
| **English (`en-IN`)** | Clear, professional Indian real-estate English (`Lakhs`, `Crores`, `Sq. Ft.`, `Gaj`, `BHK`). Avoid robotic keyword stuffing. |
| **Hindi (`hi-IN`)** | Natural, respectful Devanagari Hindi used by Dehradun families and buyers (e.g., `देहरादून में आवासीय प्लॉट`, `पूरी जानकारी`, `कीमत`), keeping established real-estate terms (`RERA`, `MDDA`, `BHK`, `Sq. Ft.`) clear and readable. Never use broken literal machine translation. |
| **Hinglish (`hi-Latn-IN`)** | Authentic conversational Roman Hindi as actually searched and spoken in North India (e.g., `"Dehradun mein plot kharidne se pehle MDDA approval zaroor check karein"`). Consistent spelling conventions (`mein`, `kharidein`, `makan`, `kiraye par`, `keemat`). |

---

## 5. Typography, Layout & Language Switcher

- **Devanagari Rendering:** Load `Noto Sans Devanagari` (subsetted/variable with `font-display: swap`) alongside clean Latin sans (`Inter` or `Plus Jakarta Sans`). Set generous line-height (`1.65–1.75` for Devanagari body text) so matras/diacritics never clip inside buttons, cards, or navigation bars.
- **Navigation & Footer:** Fully localized per `/en/`, `/hi/`, `/hinglish/` prefix—zero English navigation leaks on `/hi/` pages except brand/technical acronyms where natural.
- **Language Switcher:** Prominent header switcher mapped 1:1 via precomputed `alternateUrls` map generated by Astro at build time.
- **Sitemaps:** Separate XML sitemaps per locale (`sitemap-en-*.xml`, `sitemap-hi-*.xml`, `sitemap-hinglish-*.xml`) cross-referenced in `sitemap-index.xml` and annotated with `xhtml:link` alternates where helpful.
