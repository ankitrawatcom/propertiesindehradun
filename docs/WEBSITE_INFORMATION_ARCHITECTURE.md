# Website Information Architecture & Sitemap — PropertiesInDehradun.in

**Document Status:** Phase 1 Complete Sitemap & URL Specification  
**Root Gateway:** `https://propertiesindehradun.in/` (`x-default`)  
**Language Prefixes:** `/en/` (`en-IN`), `/hi/` (`hi-IN`), `/hinglish/` (`hi-Latn-IN`)

---

## 1. Navigation Architecture

### Primary Header Navigation (Max 6 Top-Level Items)
1. **Buy** (Dropdown/Landing: All Sale, Plots, Flats & Apartments, Independent Houses, Villas, Vacation Homes)
2. **Rent** (Dropdown/Landing: All Rentals, Flats for Rent, Houses for Rent)
3. **Localities** (Hub index + Wave 1–3 Dehradun locality pages)
4. **Guides** (Buying, Rental, Seller/Owner, MDDA/UKRERA/Documentation guides)
5. **About**
6. **Contact**

*(Plus inline Header Language Switcher `[EN | हिं | Hinglish]` and primary `WhatsApp / Call` utility button on desktop.)*

### Footer Navigation Groups
- **Column 1 (Brand & Legal):** Brand summary, non-advisory disclaimer, `About`, `Contact`, `Privacy Policy`, `Terms of Use`, `Legal Disclaimer`.
- **Column 2 (Buy & Rent):** All 10 commercial category pages for the active language.
- **Column 3 (Dehradun Localities):** Indexable locality pages grouped by Municipal Core vs Foothill/Outer Belts.
- **Column 4 (Guides & Languages):** Buyer Guide, Rental Guide, Seller Guide, Documentation Guide, plus direct `/en/`, `/hi/`, `/hinglish/` links.

---

## 2. Complete Trilingual Sitemap & Canonical URL Matrix

All URLs enforce trailing slashes (`/`) consistently via Astro (`trailingSlash: 'always'`) and self-referencing canonicals (`https://propertiesindehradun.in/...`). Hindi (`/hi/`) uses clean ASCII-transliterated slugs (pending final owner confirmation in `OPEN_DECISIONS.md` `OD-10`) with full Devanagari `<title>`, `<h1>`, and body copy.

| Page Type | English Canonical (`/en/...`) | Hindi Canonical (`/hi/...`) | Hinglish Canonical (`/hinglish/...`) | Index Rule |
|---|---|---|---|---|
| **Root Gateway** | `/` (`x-default`) | — | — | `index, follow` |
| **Homepage** | `/en/` | `/hi/` | `/hinglish/` | `index, follow` |
| **Properties for Sale** | `/en/properties-for-sale-in-dehradun/` | `/hi/dehradun-mein-property-sale/` | `/hinglish/dehradun-mein-property-sale/` | `index, follow` |
| **Properties for Rent** | `/en/properties-for-rent-in-dehradun/` | `/hi/dehradun-mein-kiraye-par-property/` | `/hinglish/dehradun-mein-rent-property/` | `index, follow` |
| **Plots for Sale** | `/en/plots-for-sale-in-dehradun/` | `/hi/dehradun-mein-plot/` | `/hinglish/dehradun-mein-plots/` | `index, follow` |
| **Flats for Sale** | `/en/flats-for-sale-in-dehradun/` | `/hi/dehradun-mein-flat/` | `/hinglish/dehradun-mein-flats/` | `index, follow` |
| **Apartments (Gated)** | `/en/apartments-in-dehradun/` | `/hi/dehradun-mein-apartments/` | `/hinglish/dehradun-mein-apartments/` | `index, follow` *(subject to OD-11)* |
| **Independent Houses** | `/en/houses-for-sale-in-dehradun/` | `/hi/dehradun-mein-makan/` | `/hinglish/dehradun-mein-makan-sale/` | `index, follow` |
| **Villas & Luxury Homes** | `/en/villas-for-sale-in-dehradun/` | `/hi/dehradun-mein-villa/` | `/hinglish/dehradun-mein-villas/` | `index, follow` |
| **Vacation & Second Homes** | `/en/vacation-homes-in-dehradun/` | `/hi/dehradun-mein-vacation-homes/` | `/hinglish/dehradun-mein-vacation-homes/` | `index, follow` |
| **Flats for Rent** | `/en/flats-for-rent-in-dehradun/` | `/hi/dehradun-mein-kiraye-par-flat/` | `/hinglish/dehradun-mein-flat-rent/` | `index, follow` |
| **Houses for Rent** | `/en/houses-for-rent-in-dehradun/` | `/hi/dehradun-mein-kiraye-par-makan/` | `/hinglish/dehradun-mein-ghar-rent/` | `index, follow` |
| **Localities Hub** | `/en/localities/` | `/hi/localities/` | `/hinglish/localities/` | `index, follow` |
| **Locality Landing Page** | `/en/localities/{locality-slug}/` | `/hi/localities/{locality-slug}/` | `/hinglish/localities/{locality-slug}/` | **Threshold-gated** (`index` if editorial + min inventory met, else `noindex`) |
| **Property Detail Page** | `/en/property/{en-slug}-{pid}/` | `/hi/property/{hi-slug}-{pid}/` | `/hinglish/property/{hinglish-slug}-{pid}/` | `index, follow` when `published`/`under_offer`; `SoldOut` or `301` when closed |
| **Guides Hub** | `/en/guides/` | `/hi/guides/` | `/hinglish/guides/` | `index, follow` |
| **Buyer Guide** | `/en/guides/buying-property-in-dehradun/` | `/hi/guides/dehradun-mein-property-kaise-kharide/` | `/hinglish/guides/dehradun-mein-property-buying-guide/` | `index, follow` |
| **Seller / Owner Guide** | `/en/guides/selling-listing-property-in-dehradun/` | `/hi/guides/dehradun-mein-property-kaise-beche/` | `/hinglish/guides/dehradun-mein-property-selling-guide/` | `index, follow` |
| **Rental Guide** | `/en/guides/renting-property-in-dehradun/` | `/hi/guides/dehradun-mein-kiraye-par-ghar-guide/` | `/hinglish/guides/dehradun-mein-rent-guide/` | `index, follow` |
| **Documentation Guide** | `/en/guides/dehradun-property-documents-mdda-rera/` | `/hi/guides/dehradun-property-documents-mdda-rera/` | `/hinglish/guides/dehradun-property-documents-mdda-rera/` | `index, follow` |
| **About** | `/en/about/` | `/hi/about/` | `/hinglish/about/` | `index, follow` |
| **Contact** | `/en/contact/` | `/hi/contact/` | `/hinglish/contact/` | `index, follow` |
| **Privacy Policy** | `/en/privacy-policy/` | `/hi/privacy-policy/` | `/hinglish/privacy-policy/` | `index, follow` |
| **Terms of Use** | `/en/terms/` | `/hi/terms/` | `/hinglish/terms/` | `index, follow` |
| **Legal Disclaimer** | `/en/disclaimer/` | `/hi/disclaimer/` | `/hinglish/disclaimer/` | `index, follow` |

---

## 3. Locality Landing Page Rollout Waves

1. **Wave 1 (Launch Priority):** `rajpur-road`, `sahastradhara-road`, `jakhan`, `dalanwala`, `gms-road`, `vasant-vihar`, `mussoorie-road`.
2. **Wave 2 (Secondary Expansion):** `purkul`, `prem-nagar`, `clement-town`, `shimla-bypass`, `maldevta`.
3. **Wave 3 (District Corridors):** `selaqui`, `doiwala`, `jolly-grant`.

*(Zero thin locality pages: any locality lacking original researched copy or meeting threshold criteria remains `noindex, follow` or unpublished until ready.)*
