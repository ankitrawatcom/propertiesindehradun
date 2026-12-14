# Design System Specification — PropertiesInDehradun.in

**Document Status:** Phase 1 Specification (Direction A: *Doon Editorial & Valley Heritage*)  
**Implementation Target:** Tailwind CSS design tokens + CSS custom properties (Phase 2)  

---

## 1. Color Palette & Accessibility Tokens

All foreground/background pairs meet **WCAG 2.1 AA** minimum contrast (`>= 4.5:1` for normal text, `>= 3.0:1` for large text & UI controls).

| Token | Hex Value | Usage | Contrast Notes |
|---|---|---|---|
| `--color-bg-canvas` | `#FBF9F5` | Primary page background (warm limestone paper) | Base light surface |
| `--color-bg-surface` | `#FFFFFF` | Property cards, comparison tables, form containers | Clean lift over `#FBF9F5` |
| `--color-bg-subtle` | `#F2EDE3` | Secondary section bands, specification table alternating rows, callout boxes | Subtle warm tint |
| `--color-border` | `#DED8CC` | Card hairlines, dividers, input borders | Crisp 1px structural definition |
| `--color-brand-primary` | `#143D32` | Primary brand (Doon Pine Green): primary buttons, active nav, key headings/accents | `12.6:1` contrast with `#FFFFFF` |
| `--color-brand-primary-hover` | `#0E2D25` | Hover/active state for primary buttons | High contrast |
| `--color-brand-secondary` | `#A94B26` | Secondary warm terracotta accent (e.g., active sale/highlight pill, subtle editorial eyebrow) | `5.4:1` contrast with `#FFFFFF` |
| `--color-ink-primary` | `#18221E` | Body text, property titles, primary prices | `15.4:1` on `#FBF9F5` |
| `--color-ink-secondary` | `#4A5550` | Secondary metadata, breadcrumbs, helper text | `7.3:1` on `#FBF9F5` |
| `--color-ink-muted` | `#636E69` | Captions, timestamps (never below AA on `#FFFFFF`) | `4.8:1` on `#FFFFFF` |
| `--color-status-verified-bg` | `#E8F5EE` | Background for **only** verified property badge (`is_verified: true`) | Paired with `#14532D` text (`7.9:1`) |
| `--color-status-offer-bg` | `#FEF3C7` | "Under Offer" status pill | Paired with `#78350F` text (`8.5:1`) |
| `--color-status-closed-bg` | `#F3F4F6` | "Sold" / "Rented" closed banner | Paired with `#374151` text (`9.8:1`) |
| `--color-status-warn-bg` | `#FFF7ED` | Regulatory caveat / non-verified disclosure box | Paired with `#9A3412` border/text (`6.6:1`) |
| `--color-cta-whatsapp` | `#15803D` | WhatsApp enquiry CTA (deep accessible green, NOT neon `#25D366` with white text) | `5.1:1` contrast with `#FFFFFF` |

---

## 2. Typography System (English, Hindi Devanagari & Hinglish)

### 2.1 Font Stack (Open-Source / Self-Hosted or Fontsource)
- **Latin (English & Hinglish):** `'Plus Jakarta Sans', 'Inter', system-ui, -apple-system, sans-serif`
- **Devanagari (Hindi `/hi/`):** `'Noto Sans Devanagari', 'Plus Jakarta Sans', system-ui, sans-serif`
- **Loading Strategy:** Self-host subsetted WOFF2 files (or `@fontsource`) with `font-display: swap` to eliminate external font waterfall latency and protect Core Web Vitals.

### 2.2 Multilingual Typography Rules
1. **Devanagari Line-Height:** On `<html lang="hi-IN">`, default body `line-height` increases from `1.6` to `1.75` and headings from `1.2` to `1.35` so upper/lower matras (`ि`, `ी`, `ु`, `ू`, `ं`, `ँ`) never clip or collide across lines.
2. **Letter Spacing:** Never apply negative tracking (`tracking-tight`) or wide uppercase tracking to Devanagari text (`letter-spacing: 0` strictly on `hi-IN`).
3. **Tabular Numerals:** Apply `font-variant-numeric: tabular-nums` to all prices (`₹78.5 Lakhs`), monthly rents (`₹22,000/mo`), and area values (`1,450 Sq. Ft.`).

### 2.3 Type Scale

| Role | Desktop Size | Mobile Size | Weight | Line Height (EN/Hinglish \| HI) |
|---|---|---|---|---|
| `Display / H1 (Hero)` | `2.5rem` (`40px`) | `1.75rem` (`28px`) | `700` | `1.18` \| `1.32` |
| `Page H1 (PDP/Guide)` | `2rem` (`32px`) | `1.5rem` (`24px`) | `700` | `1.22` \| `1.35` |
| `Section H2` | `1.5rem` (`24px`) | `1.25rem` (`20px`) | `700` | `1.28` \| `1.38` |
| `Card Title / H3` | `1.125rem` (`18px`) | `1.0625rem` (`17px`) | `600` | `1.35` \| `1.45` |
| `Body Large (Intro)` | `1.125rem` (`18px`) | `1rem` (`16px`) | `400` | `1.65` \| `1.75` |
| `Body Default` | `1rem` (`16px`) | `1rem` (`16px`) | `400` | `1.6` \| `1.75` |
| `Metadata / Label` | `0.875rem` (`14px`) | `0.875rem` (`14px`) | `500` | `1.4` \| `1.55` |
| `Micro Badge / Caption` | `0.75rem` (`12px`) | `0.75rem` (`12px`) | `600` | `1.3` \| `1.45` |

---

## 3. Spacing, Layout Grid & Elevation

### 3.1 Spacing Scale (Base `4px` / `0.25rem`)
- **Container Max Width:** `1200px` (`max-w-[1200px]`) for listing grids & homepage; `760px` (`max-w-[760px]`) optimal reading measure for long-form buyer/locality guides.
- **Horizontal Gutters:** `16px` (`px-4`) on mobile (`< 640px`), `24px` (`px-6`) on tablet (`640px–1023px`), `32px` (`px-8`) on desktop.
- **Section Vertical Rhythm:** `40px` (`py-10`) mobile, `64px` (`py-16`) desktop.
- **Grid Gaps:** `16px` mobile / `24px` desktop.

### 3.2 Border Radius & Shadows
- **Cards & Containers:** `12px` (`rounded-xl`) with `1px solid #DED8CC` border.
- **Buttons & Inputs:** `8px` (`rounded-lg`).
- **Status Pills / Tags:** `6px` (`rounded-md`) — crisp structured tags rather than bubbly rounded-full chips everywhere.
- **Shadows (Restrained):**
  - Default card: `0 1px 2px rgba(24, 34, 30, 0.04)` (rely primarily on border contrast).
  - Hover card / floating sticky bar: `0 6px 16px -4px rgba(24, 34, 30, 0.08)`.

---

## 4. Core Component Specifications

### 4.1 Buttons (Minimum Touch Target `44px` Height)
- **Primary (`bg-[#143D32] text-white`):** Main navigation/discovery actions (`Explore Plots`, `View Properties`).
- **WhatsApp CTA (`bg-[#15803D] text-white`):** Pre-filled WhatsApp enquiry action with WhatsApp icon + clear label (`Enquire on WhatsApp`).
- **Call CTA (`bg-white border border-[#143D32] text-[#143D32]`):** Direct `tel:` action (`Call Now` / phone label).
- **Secondary / Outline (`bg-white border border-[#DED8CC] text-[#18221E]`):** Category links, language switch, secondary actions.

### 4.2 Property Card Specification
Every property card enforces a **strict visual ceiling** so Hindi/Hinglish text never wraps awkwardly or looks cluttered:
1. **Media Frame (`16:10` aspect ratio):** Main photo + max **2 corner badges** top-left (Transaction: `For Sale` / `For Rent`; Status if applicable: `Verified` ONLY when `is_verified === true`, or `Under Offer`).
2. **Price Row:** Prominent formatted INR price (`₹85 Lakhs` or `₹24,000/month`) + optional `Negotiable` micro-label.
3. **Title (`H3`, max 2 lines clamp):** Clear, factual title in active language.
4. **Location Line:** `Sub-locality, Locality, Dehradun` (with map-pin icon).
5. **Key Specs Strip (max 3–4 items):** Area + declared unit verbatim (e.g., `200 Sq. Yd.` or `1,420 Sq. Ft.`), Bedrooms (`3 BHK` where applicable), Category (`Residential Plot`, `Flat`).
6. **Footer Attribution & Action Row:** Explicit Listing Source pill (`Direct Owner` / `Directly Represented` / `Owner` / `Builder` / `Agent`) + `View Details` link and direct `WhatsApp` icon/button.

### 4.3 Icons & Image Aspect Ratios
- **Icons:** Open-source `Lucide` SVG icons (`1.5px` stroke, `16px`/`20px` inline, decorative icons `aria-hidden="true"`).
- **Image Ratios:**
  - Property Card thumbnail: `16:10` (`object-cover`)
  - Property Detail Gallery main frame: `16:9` desktop / `4:3` mobile (explicit `width` & `height` attributes for zero CLS)
  - Locality / Guide Card: `3:2` (`object-cover`)

---

## 5. Mobile-First Design Rules (Summary)
- Design every component for **`360px` minimum viewport width** first, scaling up via `sm:` (`640px`), `md:` (`768px`), `lg:` (`1024px`).
- All interactive controls (nav links, language switcher options, filter chips, pagination, WhatsApp/Call CTAs) must maintain **≥ 44×44px** tap area and **≥ 8px** spacing between adjacent targets.
- Never hide critical specifications behind hover-only tooltips (mobile has no hover).
- Reserve bottom padding (`pb-20` on mobile PDP) whenever the sticky mobile enquiry bar is present so footer links are never obscured.
