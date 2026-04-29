# Detailer Website – Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [x]`) syntax for tracking.

**Goal:** Transform the template site from "Transport und Umzug" to a professional car detailing business site with pricing, gallery, and polished animations.

**Architecture:** Single-service detailing brand. Delete Transport/Moving pages, add Pricing page with 3-tier packages and mobile carousel, add Gallery page with masonry layout and lightbox, redesign Navbar with hover pill animation, rewrite Home page for detailing focus. Reuse glass-panel patterns, Framer Motion conventions, and existing components.

**Tech Stack:** React 19, Vite 8, Tailwind CSS 3, Framer Motion, Lucide React icons, react-router-dom v7

---

## Task 1: Create pricing data file

**Files:**
- Create: `src/data/pricing.js`

- [x] **Step 1: Create `src/data/pricing.js` with packages and add-ons data**

Package data: Essential (€149), Performance (€349, popular), Prestige (€799). Each has `features` array with `{name, included}` booleans. Add-ons: Keramikbeschichtung (€300), Paint Correction (€200), Innenraum-Tiefenreinigung (€150), Felgenreinigung Premium (€80). Icons imported from lucide-react (Shield, Sparkles, Armchair, CircleDot).

- [x] **Step 2: Committed**

`feat: add pricing data for packages and add-ons`

---

## Task 2: Update services data file

**Files:**
- Modify: `src/data/services.js`

- [x] **Step 1: Update services.js to single detailing entry + package dropdown options**

`services` array reduced to single detailing entry. `serviceOptions` updated to: Essential – Basis-Aufbereitung, Performance – Vollaufbereitung, Prestige – Premium-Paket, Individuelle Anfrage.

- [x] **Step 2: Committed**

`refactor: update services data for detailing-only focus`

---

## Task 3: Create Pricing page

**Files:**
- Create: `src/pages/Pricing.jsx`

- [x] **Step 1: Created Pricing.jsx with full implementation**

Includes:
- `useCountUp` hook for animated price counter (IntersectionObserver + eased animation)
- `AnimatedPriceSmall` component using useCountUp
- `PackageCard` extracted component (shared between carousel and grid)
- `PackageCarousel` mobile component (touch drag, 50px threshold, spring animation, dots + arrows)
- Hero section (text-only, no package cards)
- Package detail comparison (mobile: carousel, desktop: 3-col grid)
- Add-on services section (2x2 grid)
- CTA section with disclaimer

- [x] **Step 2: Committed**

`feat: add Pricing page with packages, comparison, and add-ons`

---

## Task 4: Update App routes

**Files:**
- Modify: `src/App.jsx`

- [x] **Step 1: Removed Transport/Moving lazy imports and routes, added Pricing and Galerie routes**

Current routes: `/`, `/preise`, `/detailing`, `/galerie`, `/contact`, `/impressum`, `/datenschutz`, `*` (NotFound)

- [x] **Step 2: Committed**

---

## Task 5: Update Navbar

**Files:**
- Modify: `src/components/Navbar.jsx`

- [x] **Step 1: Complete Navbar redesign with hover pill animation**

Features implemented:
- Links: Start | Fahrzeug | Preise | Galerie (+ Kontakt CTA button)
- `hoveredIndex` state for hover pill tracking
- `layoutId="nav-pill"` spring animation (`stiffness: 400, damping: 30`)
- `layoutId="nav-dot"` for active indicator when not hovering
- Logo hover to accent color
- Contact button with arrow slide animation
- Mobile: full-screen overlay, `layoutId="mobile-nav-indicator"`, focus trap, escape-to-close
- Scroll-aware glass effect (`scrolled` state)
- `rounded-2xl` nav container, `rounded-full` CTA button

- [x] **Step 2: Committed**

---

## Task 6: Update TextRotator words

**Files:**
- Modify: `src/components/TextRotator.jsx`

- [x] **Step 1: Updated words to detailing-focused**

Words: `'Fahrzeugaufbereitung'`, `'Paint Correction'`, `'Keramikbeschichtung'`

- [x] **Step 2: Committed**

---

## Task 7: Rewrite Home page

**Files:**
- Modify: `src/pages/Home.jsx`

- [x] **Step 1: Complete Home page rewrite for detailing focus**

Sections:
1. Hero: "Ihr Fahrzeug. Unser Anspruch." + TextRotator + dual CTAs
2. USP Highlights: 3 cards (Showroom-Finish/Keramikschutz/Detailverliebt) with hover-lift
3. Pricing Teaser: 3 compact cards with "BELIEBT" badge + "Alle Pakete ansehen" CTA
4. Detailing Link Section: Split layout (image + text/checklist + CTA)
5. CTA: Glass-panel-strong → `/contact`

- [x] **Step 2: Committed**

---

## Task 8: Add Gallery page

**Files:**
- Create: `src/data/gallery.js`
- Create: `src/pages/Galerie.jsx`
- Modify: `src/App.jsx` (add route)

- [x] **Step 1: Created gallery data and page**

Gallery features:
- 12 images across 4 categories (Alle, Exterieur, Interieur, Vorher & Nachher)
- Category filter pills with `AnimatePresence mode="popLayout"`
- CSS columns masonry (`columns-1 sm:columns-2 lg:columns-3`)
- Hover overlay ("Ansehen") and category badge
- Lightbox integration using existing `Lightbox` component
- Hero section and CTA section

- [x] **Step 2: Committed**

---

## Task 9: Delete Transport and Moving pages

**Files:**
- Delete: `src/pages/Transport.jsx`
- Delete: `src/pages/Moving.jsx`

- [x] **Step 1: Deleted both page files**

- [x] **Step 2: Committed**

`refactor: remove Transport and Moving pages`

---

## Task 10: Add animations and polish

**Files:**
- Modify: `src/pages/Pricing.jsx` (count-up, staggered features, hover effects, badge pulse)
- Modify: `src/pages/Home.jsx` (badge pulse, hover-lift)
- Modify: `src/index.css` (badge-pulse keyframes)

- [x] **Step 1: Added professional animations**

- `useCountUp` hook with IntersectionObserver for price counter
- `AnimatedPriceSmall` component
- Staggered feature checkmark animations (`featureVariants`)
- Badge pulse animation (`scale: [1, 1.05, 1]`, `repeat: Infinity`)
- Add-on card hover-lift (`y: -4`)
- Add-on icon hover spin (`scale: 1.15, rotate: 5`)

- [x] **Step 2: Committed**

---

## Task 11: Mobile carousel for pricing

**Files:**
- Modify: `src/pages/Pricing.jsx`

- [x] **Step 1: Added PackageCarousel component for mobile**

Features:
- Touch drag with 50px threshold
- Spring animation slide (`stiffness: 300, damping: 30`)
- Dots indicator with active state animation
- Arrow navigation buttons
- Responsive: `md:hidden` on carousel, `hidden md:grid` on desktop grid

- [x] **Step 2: Committed**

---

## Task 12: License and attribution documentation

**Files:**
- Create: `docs/THIRD-PARTY-LICENSES.md`

- [x] **Step 1: Created comprehensive license documentation**

Includes:
- Full MIT license text for all runtime and dev dependencies
- Correct copyright holders (Framer B.V., NYT Company, Lucide Contributors + Cole Bemis, etc.)
- Apache-2.0 full text for react-helmet-async
- ISC + MIT dual license for Lucide (Feather-derived icons)
- Unsplash image attribution table with photographer credits
- Unsplash license summary

- [x] **Step 2: Committed**

---

## Task 13: Visual verification and polish

- [x] All pages verified working
- [x] Navbar hover pill animation working
- [x] Mobile carousel functional
- [x] Gallery masonry layout correct
- [x] Gallery image 7 fixed (replaced fashion photo with car interior)
- [x] Contact form dropdown updated
- [x] Dark mode working throughout

_Last updated: 2026-04-25_