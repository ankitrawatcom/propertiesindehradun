# Mobile-First UX Specification — PropertiesInDehradun.in

**Document Status:** Phase 1 Mobile Design Standard  
**Baseline Viewport:** `360px` width (tested up to `430px` mobile, `768px` tablet, `1280px+` desktop)

---

## 1. Core Mobile Ergonomics & Performance Constraints

- **Touch Targets:** Minimum `44×44px` interactive hitbox with `>= 8px` gap between adjacent buttons/links.
- **No Horizontal Overflow:** Zero horizontal document scrolling (`overflow-x: hidden` never masking broken layout—fix grid tracks directly).
- **Devanagari Legibility:** Minimum `16px` body text, `1.75` line-height on `/hi/` pages so stacked Devanagari characters remain airy on 360px screens.
- **Zero Blocking Popups:** No full-screen newsletter modals, chat widgets obscuring content, or intrusive interstitials.

---

## 2. Mobile Component Specifications (8 Core Areas)

### 2.1 Header & Navigation
- **Single-Row Sticky/Clean Top Bar (`56px–60px` height):**
  - Left: Compact brand wordmark (`Properties in Dehradun`).
  - Right: Compact inline Language Pill (`EN | हिं | Hng` or active-locale trigger opening clean 3-item popover) + Hamburger Menu Button (`44×44px`, `aria-expanded`, `aria-controls`).
- **Slide-Over / Full-Height Mobile Drawer:**
  - Large `48px` tap rows for `Buy` (expandable sub-links), `Rent` (expandable sub-links), `Localities`, `Guides`, `About`, `Contact`.
  - Bottom of drawer includes direct `WhatsApp` & `Call Now` action buttons.
  - ESC key & backdrop click close cleanly with focus restoration.

### 2.2 Property Discovery / Search Console
- On mobile (`< 768px`), the Hero Discovery Console stacks cleanly in 4 compact rows:
  1. `[ Buy ]` | `[ Rent ]` segmented toggle (`48px` height).
  2. Category `<select>` (`48px` native mobile picker for fast OS-level selection).
  3. Locality `<select>` (grouped into Municipal Core, Foothill, Outer Corridors).
  4. Budget Band `<select>` + Full-width `#143D32` Submit CTA (`Explore Properties`).
- **Category Pages:** Quick horizontal scrollable locality/sub-category pill strip (`scroll-snap-type: x proximity`, subtle fade edge, no hidden scrollbar trap).

### 2.3 Property Cards
- **1-Column Full-Width Stack** on mobile (`< 640px`), `16px` gap.
- `16:10` image frame with max 2 crisp corner badges (`For Sale`/`For Rent` + `Verified` if verified).
- Price (`20px` bold tabular-nums) directly below image, followed by Title (`17px`, max 2 lines), Location, 3-item key specs row (Area+Unit, BHK, Category), Attribution badge, and a split bottom row:
  - Left (`55%`): `View Details` outline button (`44px`).
  - Right (`45%`): `WhatsApp` solid `#15803D` button (`44px`).

### 2.4 Property Image Gallery
- Main `4:3` aspect-ratio stage supporting touch swipe (`scroll-snap-type: x mandatory` CSS snap slider—requires **almost zero JS** and works smoothly on low-end Android phones!).
- Clear `1 / 6` image counter pill bottom-right + previous/next accessible buttons (`44×44px`) + tap-to-open full-screen `<dialog>` lightbox.
- Thumbnail strip scrolls horizontally below (`64×48px` thumbnails) with active border highlight.

### 2.5 Property Detail Page (PDP) Mobile Stack
- Follows the **exact 14-step sequential order** defined in [PAGE_TEMPLATE_SPECIFICATIONS.md](PAGE_TEMPLATE_SPECIFICATIONS.md):
  - Specifications render as a clean 2-column compact key-value grid (`14px` labels / `15px` bold values) so users scan Area, BHK, Facing, and Road Width without endless scrolling.
  - Regulatory Disclosures & Verification Info sit in clearly bordered full-width cards before Similar Properties.
  - Footer includes `pb-20` (`80px`) clearance on mobile PDPs so the sticky bottom enquiry bar never covers legal links.

### 2.6 Enquiry Buttons (Thumb-Zone Sticky Bar)
- On mobile PDPs (`< 1024px`), a lightweight **fixed bottom action bar** (`64px` height + safe-area inset `env(safe-area-inset-bottom)`) stays anchored in the thumb zone:
  - Left (`50%`): **Call Now** (`tel:`, high-contrast `#143D32` outline/solid button, `48px` height).
  - Right (`50%`): **WhatsApp** (`wa.me`, `#15803D` white text, `48px` height).
- Inline `Email Enquiry` (`mailto:`) sits cleanly inside the main PDP enquiry section so the sticky bar never crowds >2 buttons on a 360px screen.

### 2.7 Language Switching
- Always reachable within **1–2 taps** in the header (not hidden 3 levels deep).
- Clear labels: `English`, `हिन्दी`, `Hinglish` (using native script for `हिन्दी` so Hindi speakers recognize it immediately).
- Switches directly to the localized equivalent of the current page (or parent category if a specific translation is `draft`).

### 2.8 Mobile Footer
- Clean single-column vertical stack with collapsible `<details>/<summary>` link groups (`Categories`, `Localities`, `Guides & Legal`) to keep footer height manageable while preserving every crawlable `<a>` link in DOM.
- Visible Copyright, Brand Disclaimer, and Language Links always expanded at the bottom.
