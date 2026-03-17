# Worldhome SOBO – Claude Code Project Guide

## Project at a glance
- **Type**: Astro 4 static microsite (Cloudflare Pages)
- **Purpose**: Real estate lead generation for luxury project in Worli, Mumbai
- **Stack**: Astro · Tailwind CSS · Alpine.js · Swiper.js · GLightbox
- **Dev server**: `npm run dev` → http://localhost:4321
- **Build**: `npm run build` → `dist/` folder → deploy to Cloudflare Pages

## Critical rule — content lives in ONE file
> **`src/data/project.js`** is the single source of truth for ALL content.
> Never hardcode prices, names, images, RERA numbers, or copy in component files.
> Always edit `project.js` first, then components pull from it automatically.

## Typography system (DO NOT change without reason)
| Role | Font | CSS class |
|---|---|---|
| Large display headings | Italiana | `font-display` |
| Section headings + italic cursive accents | Cormorant Garamond | `font-heading italic` |
| Body copy, labels, buttons, forms | DM Sans | `font-body` |

## Colour palette
| Token | Hex | Use |
|---|---|---|
| `gold` / `#C49A2A` | Burnished gold | CTAs, borders, accents, icons |
| `charcoal` / `#1A1A1A` | Deep charcoal | Dark backgrounds, headings |
| `charcoal-900` / `#0A0A0A` | Near-black | Full dark sections |
| `cream-100` / `#FAF7F2` | Warm cream | Light section backgrounds |
| `stone` / `#6B6B6B` | Mid grey | Body text on light bg |

## Animation classes (defined in global.css)
- `.reveal` – fade up from below (most common, used on text blocks)
- `.reveal-left` – slide from left (left column in split layouts)
- `.reveal-right` – slide from right (right column in split layouts)
- `.reveal-scale` – scale in (images, cards)
- `.reveal-clip` – wipe from bottom (best for images)
- `.reveal-delay-1` through `.reveal-delay-6` – stagger (0.08s increments)
- `.float-element` – perpetual floating (decorative cards/badges)
- `.hero-text-enter` + `.hero-delay-1/2/3/4` – hero entrance only (not scroll-triggered)
- `data-count="N"` `data-suffix="+"` `data-decimal="0"` – rolling counter (JS in Layout.astro)

## Component map
```
src/
├── data/project.js          ← EDIT HERE for all content changes
├── styles/global.css        ← Design system, animation classes
├── layouts/Layout.astro     ← HTML shell, SEO, all CDN scripts, animation JS engine
├── pages/index.astro        ← Section order (reorder by moving component tags)
└── components/
    ├── Header.astro          – Sticky nav, transparent→dark on scroll
    ├── HeroSlider.astro      – Swiper fade slider, 3 slides, Ken Burns
    ├── AboutProject.astro    – Split layout, counter stats, floating badges
    ├── Highlights.astro      – Dark section, 6 feature cards, stagger grid
    ├── Amenities.astro       – Alpine.js category filter tabs
    ├── NearbyLocations.astro – Category-filtered location cards, dark bg
    ├── FloorPlans.astro      – Alpine.js tabs, lifestyle images, room specs
    ├── Gallery.astro         – CSS masonry grid, GLightbox on click
    ├── AboutDeveloper.astro  – Split layout, counter stats, awards badge
    ├── RERA.astro            – Maharashtra compliance section
    ├── Footer.astro          – Dark footer, quick links, project details
    ├── StickyForm.astro      – Bottom bar (desktop only), Alpine validation
    └── EnquirePopup.astro    – Floating button + modal, Alpine validation
```

## TODOs before launch
- [ ] Replace `P51900XXXXXX` with actual MahaRERA number globally
- [ ] Replace `+91 22 0000 0000` with actual sales phone number
- [ ] Replace `sales@worldhomesobo.com` with actual email
- [ ] Replace Unsplash hero images with actual project photography
- [ ] Replace lifestyle floor plan images with actual floor plan drawings
- [ ] Add actual Google Maps embed in NearbyLocations.astro
- [ ] Wire forms to Salesforce Web-to-Lead endpoint (search `TODO: Replace with actual Salesforce`)
- [ ] Add actual World Home logo image (currently text-based)
- [ ] Set actual production domain in Layout.astro canonicalURL
- [ ] Set up Cloudflare Pages deployment pipeline

## Form integration (Salesforce)
Search for `TODO: Replace with actual Salesforce` in:
- `src/components/StickyForm.astro`
- `src/components/EnquirePopup.astro`

Replace the simulated `await new Promise(...)` with:
```js
const formData = new FormData(this.$el);
formData.append('oid', 'YOUR_ORG_ID');         // Salesforce Org ID
formData.append('retURL', window.location.href);
formData.append('lead_source', 'Web - SOBO Microsite');
await fetch('https://webto.salesforce.com/servlet/servlet.WebToLead?encoding=UTF-8', {
  method: 'POST', body: formData
});
```

## Dev commands
```bash
npm run dev      # Start dev server at localhost:4321
npm run build    # Production build → dist/
npm run preview  # Preview production build locally
```

## Deployment (Cloudflare Pages)
1. Push to GitHub
2. Cloudflare Pages → Connect repo → Build command: `npm run build` → Output dir: `dist`
3. No adapter needed — Astro output is `static`
