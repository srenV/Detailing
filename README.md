# Detailer

Premium-Fahrzeugaufbereitung & Mobilitätsdienstleistungen — Concept Page.

## Übersicht

Konzept-Seite (SPA) für einen Fahrzeugaufbereitungs- und Mobilitätsdienstleister. Die Seite präsentiert Dienstleistungen, Preispakete, eine Bildergalerie und ein Kontaktformular. Es handelt sich um ein Design-Konzept, keine produktive Website.

**Live-Seiten:**
- `/` — Startseite mit Hero-Carousel und Service-Übersicht
- `/preise` — Preispakete (Essential, Performance, Prestige)
- `/detailing` — Detailseite zur Fahrzeugaufbereitung
- `/galerie` — Bildergalerie mit Lightbox
- `/contact` — Kontaktformular
- `/impressum` — Weiterleitung auf srenv.vercel.app/impressum (Demo-Projekt)
- `/datenschutz` — Weiterleitung auf srenv.vercel.app/legal (Demo-Projekt)

## Tech-Stack

| Bereich | Technologie |
|---|---|
| Framework | React 19 |
| Build-Tool | Vite 8 |
| Routing | React Router v7 |
| Styling | Tailwind CSS 3 (Dark Mode via `class`) |
| Animationen | Framer Motion |
| Icons | Lucide React |
| SEO | React Helmet Async |
| Linting | ESLint 9 (Flat Config) |
| Fonts | Space Grotesk, Work Sans (Google Fonts) |

## Projektstruktur

```
src/
├── components/     # Wiederverwendbare UI-Komponenten
├── data/           # Statische Daten (Services, Pricing, Gallery)
├── hooks/          # Custom Hooks (useReducedMotion)
├── pages/          # Seiten-Komponenten (Lazy-loaded)
├── App.jsx         # Routing & Layout
├── main.jsx        # Entry-Point
└── index.css       # Tailwind + Custom Styles
```

## Entwicklung

```bash
# Abhängigkeiten installieren
npm install

# Dev-Server starten (mit HMR)
npm run dev

# Produktions-Build
npm run build

# Build-Vorschau lokal testen
npm run preview

# Linting
npm run lint
```

**Voraussetzungen:** Node.js ≥ 20

## Build

- Code-Splitting: `framer-motion` wird in einen separaten Chunk ausgelagert
- Sourcemaps sind im Produktions-Build aktiviert
- `@`-Alias für `/src`-Imports verfügbar

## Deployment

Der `build`-Ordner (`dist/`) kann auf jedem Static-File-Hoster deployed werden (Netlify, Vercel, Cloudflare Pages, nginx, etc.). Für SPA-Routing muss sichergestellt sein, dass alle Pfade auf `index.html` fallen — die `404.html` im `public/`-Ordner dient als Fallback.
