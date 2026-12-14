# Homepage Blueprint & Information Architecture — PropertiesInDehradun.in

**Document Status:** Phase 1 Wireframe & Section Evaluation  
**Applies To:** `/en/`, `/hi/`, `/hinglish/` (plus `/` Language Gateway specification)

---

## 1. Root Entry `/` vs Localized Homepages

- **`/` (Root URL):** Minimal, ultra-fast language-neutral gateway (`x-default`) displaying the **Properties in Dehradun** brand identity, short trilingual welcome, and three prominent 44px+ entry cards (`English`, `हिन्दी`, `Hinglish`), with zero forced server redirects so bots crawl cleanly.
- **`/en/`, `/hi/`, `/hinglish/`:** Full localized commercial homepages structured per the wireframe and 16-section evaluation below.

---

## 2. Desktop & Mobile Homepage Wireframe

```text
+-----------------------------------------------------------------------------+
| [1] HEADER: Properties in Dehradun | Buy | Rent | Plots | Localities | Guides|
|     [2] Language: [EN | हिं | Hinglish]                 [WhatsApp / Call]    |
+-----------------------------------------------------------------------------+
| [3] HERO: Transparent Property Discovery in Dehradun, Uttarakhand           |
|     Subcopy: Verified attribution & local clarity across Sale & Rentals     |
|  +-----------------------------------------------------------------------+  |
|  | [4] [ Buy ]  [ Rent ]                                                 |  |
|  | [5] Category (Plots / Flats / Houses / Villas / Vacation Homes)       |  |
|  | [6] Locality (15+ Areas)   | Budget Band   | [Browse Matching Page ->]|  |
|  +-----------------------------------------------------------------------+  |
+-----------------------------------------------------------------------------+
| [7] FEATURED / RECENTLY VERIFIED PROPERTIES (3-col grid, 6 cards max)       |
|     [Card 1]  [Card 2]  [Card 3]   -->  [View All Sale / Rent Properties]   |
+-----------------------------------------------------------------------------+
| [8] EXPLORE BY CATEGORY (Plots | Flats & Apts | Houses | Villas | Vacation)  |
+-----------------------------------------------------------------------------+
| [9] POPULAR DEHRADUN LOCALITIES (Municipal Core vs Foothill vs Outer Belt)  |
|     Rajpur Rd | Sahastradhara Rd | Jakhan | Dalanwala | Mussoorie Rd | ...  |
+-----------------------------------------------------------------------------+
| [10] WHY PROPERTIES IN DEHRADUN (4 factual trust pillars — zero hype)       |
| [11] FOR BUYERS & PROPERTY OWNERS (Dual-card action block)                  |
+-----------------------------------------------------------------------------+
| [12] DEHRADUN BUYER & REGULATORY GUIDES (MDDA, UKRERA, Bhoo Kanoon, Units)  |
| [13] LATEST MARKET NOTES & AREA UPDATES (2–3 dated editorial cards)         |
+-----------------------------------------------------------------------------+
| [14] FREQUENTLY ASKED QUESTIONS (5–6 accordion items, FAQPage JSON-LD)      |
+-----------------------------------------------------------------------------+
| [15] FINAL ENQUIRY CTA (WhatsApp | Click-to-Call | Email Enquiry)           |
+-----------------------------------------------------------------------------+
| [16] FOOTER (Categories | Localities | Guides | Legal & Disclaimers | Lang) |
+-----------------------------------------------------------------------------+
```

---

## 3. Evaluation of All 16 Sections (Purpose, Layout, CTA, Mobile, SEO & Consolidation)

> **Anti-Bloat Principle:** No section exists merely to fill vertical space. Sections **4, 5, and 6** are unified inside a single Hero Discovery Console (preventing 3 stacked search bars), and **12 vs 13** serve distinct intents (evergreen regulatory guides vs dated market dispatches—with Section 13 hidden automatically until ≥ 2 dated articles exist).

| # | Section | Purpose | Content | Layout | CTA | Mobile Behavior | SEO Relevance |
|---|---|---|---|---|---|---|---|
| **1** | **Header & Primary Nav** | Site-wide wayfinding & instant contact | Brand wordmark + 5–6 top links (`Buy`, `Rent`, `Plots`, `Localities`, `Guides`, `About`) + Call/WhatsApp | Sticky or clean top bar (`64px` height), single row | Primary nav + `Contact` | Brand + Language badge + Hamburger drawer (`44px` tap targets) | Clean crawlable `<nav>` anchor text to tier-1 hubs |
| **2** | **Language Selector** | Switch between `en`, `hi`, `hinglish` without friction | `EN \| हिं \| Hinglish` segmented toggle/links | Top-right utility slot in Header + repeated in Footer | Direct `<a href>` to equivalent localized homepage | Visible compact pill in mobile top bar (not buried inside menu!) | Strengthens internal crawl paths across `/en/`, `/hi/`, `/hinglish/` |
| **3** | **Hero Section** | Communicate brand positioning & Dehradun focus in <3s | Localized `<h1>` (*Properties in Dehradun — Transparent Local Discovery*), 1–2 line value statement | Clean limestone-and-pine band (`py-10`/`py-14`), subtle valley visual or clean architectural grid—no heavy video | Discovery console below `<h1>` | Compact above-the-fold framing so Discovery box fits without excessive scrolling | Primary `<h1>` targets `Properties in Dehradun` intent cleanly |
| **4** | **Sale / Rent Selector** | Primary transaction split inside Hero Console | Two-tab segmented control: `Buy` / `Rent` (updates category/budget options statically in JS, or links directly) | Top tab row inside Hero Discovery box | Switch tab (`Buy` default) | Full-width 2-column segmented button (`48px` height) | Links directly to `/properties-for-sale-in-dehradun/` and `/properties-for-rent-in-dehradun/` |
| **5** | **Property Category Selector** | Route buyers straight to Plots, Flats, Houses, Villas, Vacation Homes | Dropdown or quick-pill selector inside Hero Console (mapped 1:1 to category URLs) | Integrated row 2 of Hero Console | Select category | Native `<select>` or scrollable pill row (`min-height: 44px`) | Funnel equity to commercial category hubs |
| **6** | **Location & Budget Discovery** | Narrow discovery by Dehradun belt & INR budget without needing a backend | Locality `<select>` (grouped: Municipal / Foothill / Outer) + Budget band `<select>` (navigates to best matching static hub or optional client-side filtered view!) | Integrated row 3 of Hero Console + primary `#143D32` Submit button | `Explore Properties` | Stacked full-width selects + prominent submit button | Avoids generating crawlable query-parameter bloat |
| **7** | **Featured Properties** | Showcase real, active inventory immediately | Up to 6 active `published` cards (mix of sale/rent, verified source labels) | 3-column desktop / 2-col tablet / 1-col mobile grid | Card click → PDP; `WhatsApp`; `View All Sale` / `View All Rent` | 1-col stack (or horizontal snap carousel option tested for accessibility) | Deep-links to canonical PDPs; fresh internal signals |
| **8** | **Explore by Category** | Visual grid of all core property types for browsers | 6–8 clean category cards (Plots, Flats & Apts, Independent Houses, Villas, Vacation Homes, Rentals) with active counts computed at build time | 3×2 or 4×2 clean bordered grid | `Explore Plots ->`, etc. | 2-column compact tile grid | Anchor-rich internal links to all commercial hubs |
| **9** | **Popular Dehradun Localities** | Highlight Dehradun geography & market diversity | Curated Wave 1 localities (Rajpur Rd, Sahastradhara Rd, Jakhan, Dalanwala, GMS Rd, Vasant Vihar, Mussoorie Rd) explicitly tagged *Municipal* vs *Foothill/Outer* | 3–4 column card/chip grid linking only to indexable locality pages | `View Locality Guide ->` | 2-column chip grid or horizontal scroll row | Passes internal PageRank to high-value locality hubs |
| **10** | **Why Choose Properties in Dehradun** | Establish trust & differentiation without fake claims | 4 factual pillars: (1) Honest 5-Role Attribution, (2) Evidence-Based Verification Only, (3) Dehradun Regulatory Clarity (MDDA/RERA/Sec 143), (4) Native EN/HI/Hinglish | 4-column icon+text grid on `#F2EDE3` subtle band | Link to `/about/` | 1-column clean stack | Supports E-E-A-T & brand differentiation signals |
| **11** | **Buyer & Seller / Owner Info** | Serve both demand (buyers/tenants) and supply (owners/builders/agents) | 2-column split card: **Looking to Buy or Rent?** (WhatsApp/Checklist) \| **List Your Property?** (Verification & transparent submission steps via Contact) | 2-column balanced card | `Send Requirement` / `Submit Property Details` | Stacked 1-column cards | Captures seller/owner intent & routes to `/contact/` |
| **12** | **Local Property Market Guides** | Address Dehradun-specific legal & pricing questions | 4 evergreen guides: *MDDA Plot Approval Check*, *UKRERA Verification*, *Uttarakhand Bhoo Kanoon (250 sq.m)*, *Bigha/Biswa/Nali/Sq.Ft Guide* | 2×2 or 4-card horizontal grid | `Read Guide ->` | 1-col stack with clear read-time & updated date | Captures informational & AI-search answer traffic |
| **13** | **Latest Editorial Content** | Keep homepage fresh with dated market dispatches | 2–3 newest dated articles/updates (*conditional: render ONLY when ≥ 2 editorial posts exist so no placeholder block appears!*) | 3-column article strip | `Read All Guides` | 1-col compact list | Freshness signals + author/date metadata |
| **14** | **Frequently Asked Questions** | Answer high-friction local buyer/tenant doubts concisely | 5–6 localized Q&As (MDDA verification, non-domicile limits, rental deposits, how verification badges work) | Clean `<details>/<summary>` accordion (zero heavy JS!) | Link inside answers to full guides | Full-width 48px accordion rows | Eligible for `FAQPage` JSON-LD & direct AI snippet extraction |
| **15** | **Final Enquiry CTA** | Capture visitors who scrolled to bottom without clicking a listing | Clear invitation to share buying/rental criteria + 3 zero-backend buttons: **WhatsApp**, **Call Now**, **Email** | High-contrast `#143D32` band with white text & accessible buttons | `Chat on WhatsApp`, `Call Us` | Stacked full-width CTA buttons | Improves conversion without intrusive popups |
| **16** | **Footer & Important Links** | Full secondary navigation, legal compliance & language links | 4 columns: Brand & Disclaimer \| Property Categories \| Key Localities \| Guides & Legal (`About`, `Contact`, `Privacy`, `Terms`, `Disclaimer`) + Language links | Dark pine or warm subtle footer with clear contrast | All static legal/hub links | Stacked accordion or clean 2-col mobile grid | Site-wide crawl reachability & legal trust signals |
