# Detailer – Car Detailing Website Design Spec

## Overview

Professional car detailing business website with a focused single-service brand: **Detailer – Premium Fahrzeugpflege**. The site presents pricing packages, a gallery, service details, and contact functionality.

## Site Structure & Routes

| Route | Page | Description |
|-------|------|-------------|
| `/` | Home | Hero, USP highlights, pricing teaser, detailing link, CTA |
| `/detailing` | Detailing | Detailed service descriptions |
| `/preise` | Pricing | 3-tier packages, feature comparison, add-ons, CTA |
| `/galerie` | Galerie | Masonry gallery with category filters and lightbox |
| `/contact` | Contact | Contact form with service dropdown |
| `/impressum` | Impressum | Legal notice |
| `/datenschutz` | Datenschutz | Privacy policy |

## Navigation

**Desktop navbar:** Fixed top bar (`rounded-2xl`, glass effect, `backdrop-blur`) with hover pill animation (`layoutId="nav-pill"`, spring physics). Links: Start | Fahrzeug | Preise | Galerie. Right side: ThemeToggle + "Kontakt" CTA button with arrow slide.

**Mobile navbar:** Hamburger → full-screen overlay (`AnimatePresence`) with staggered link animations, active indicator bar (`layoutId="mobile-nav-indicator"`), focus trap, escape-to-close.

## Design Tokens

- **Accent:** `#F56A6A` (light), `primary-container` (dark)
- **Typography:** `font-headline` (Space Grotesk), `font-label-caps`, `font-body`
- **Surfaces:** `glass-panel` / `glass-panel-strong` with `bg-white/50 dark:bg-surface-container/50`
- **Layout:** `max-w-container` (1200px), `px-margin-edge`, `gap-gutter`, `gap-stack-lg`

## Home Page (`/`)

1. **Hero:** Full-viewport with background image, gradient overlay, accent glow blob. Text: "PREMIUM FAHRZEUGPFLEGE" / "Ihr Fahrzeug. Unser Anspruch." / TextRotator cycling "Fahrzeugaufbereitung", "Paint Correction", "Keramikbeschichtung". Two CTAs: "Pakete ansehen" → `/preise`, "Leistungen entdecken" → `/detailing`.

2. **USP Highlights:** 3-column grid (Sparkles/Shield/Eye icons). Titles: "Showroom-Finish", "Keramikschutz", "Detailverliebt". Hover-lift animation.

3. **Pricing Teaser:** 3 compact glass-panel cards (Essential/Performance/Prestige) with prices. "BELIEBT" badge on Performance (pulsing animation). "Alle Pakete ansehen" CTA → `/preise`.

4. **Detailing Link Section:** Split layout (image left, text+checklist+CTA right). Checklist items: Paint Correction, Keramikbeschichtung, Innenraumreinigung, Bring & Abholservice.

5. **CTA:** Glass-panel-strong with accent glow. "Bereit für Premium-Fahrzeugpflege?" → `/contact`.

## Pricing Page (`/preise`)

1. **Hero:** Text-only (no package cards). "PREISE & PAKETE" / "Investition in Perfektion." / "Transparente Preise. Premium-Leistungen." Two CTAs: "Pakete entdecken" → `#pakete`, "Kontakt aufnehmen" → `/contact`.

2. **Package Comparison (`#pakete`):**
   - **Mobile:** Swipeable `PackageCarousel` with touch drag (50px threshold), spring animation, dots + arrow navigation.
   - **Desktop:** 3-column grid of `PackageCard` components with `AnimatedPriceSmall` (count-up animation via `useCountUp` + IntersectionObserver), staggered feature checkmarks, "BELIEBT" badge with pulse animation.

3. **Add-on Services:** 2x2 grid with icons (Shield/Sparkles/Armchair/CircleDot), price badges, "Anfragen" links.

4. **CTA:** Glass-panel-strong with disclaimer: "Alle Preise sind Richtwerte."

## Gallery Page (`/galerie`)

1. **Hero:** "GALERIE" / "Ergebnisse. Die sprechen." with background image.

2. **Category Filter:** Pill buttons (Alle / Exterieur / Interieur / Vorher & Nachher). `AnimatePresence mode="popLayout"` for smooth transitions.

3. **Masonry Layout:** CSS `columns-1 sm:columns-2 lg:columns-3` with `break-inside-avoid`. Hover overlay ("Ansehen") and category badge per image. Click opens `Lightbox` component.

4. **CTA:** "Ihr Fahrzeug als nächstes?" → `/contact`.

## Gallery Data (`src/data/gallery.js`)

- `categories`: `all`, `exterieur`, `interieur`, `vorher-nachher`
- `galleryImages`: 12 images with `id`, `src`, `width`, `height`, `alt`, `category`

## Pricing Data (`src/data/pricing.js`)

- `packages`: Essential (€149), Performance (€349, popular), Prestige (€799) — each with `features` array of `{name, included}` booleans
- `addOns`: 4 individual services with Lucide icon references and descriptions

## Services Data (`src/data/services.js`)

- `services`: Single detailing entry
- `serviceOptions`: `['Essential – Basis-Aufbereitung', 'Performance – Vollaufbereitung', 'Prestige – Premium-Paket', 'Individuelle Anfrage']` (for ContactForm dropdown)

## Animation Patterns

- **Entry animations:** `whileInView` with staggered delays, `viewport={{ once: true }}`
- **Hover effects:** Lift (`y: -4`), scale (`scale: 1.05`), color transitions
- **Price counter:** `useCountUp` hook with IntersectionObserver, eased cubic progression
- **Navbar pill:** `layoutId="nav-pill"` spring animation (`stiffness: 400, damping: 30`)
- **Mobile nav:** Staggered slide-in, `layoutId="mobile-nav-indicator"` for active bar
- **Badge pulse:** `animate={{ scale: [1, 1.05, 1] }}` with `repeat: Infinity`
- **Carousel drag:** Touch/mouse drag with 50px threshold, spring slide
- **Gallery filter:** `AnimatePresence mode="popLayout"` for crossfade
- **Accessibility:** All animations gated by `useReducedMotion` hook

## Pages Not Changed

- `/detailing` — Existing Detailing page (untouched)
- `/contact` — Contact form (service dropdown updated via `serviceOptions`)
- `/impressum` / `/datenschutz` — Legal pages (untouched)

## Deleted Pages

- `/transport` — Transport page (removed)
- `/moving` — Moving page (removed)

_Last updated: 2026-04-25_