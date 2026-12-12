# Muhammad Tufail — Portfolio

Personal portfolio of Muhammad Tufail — Senior Magento / Adobe Commerce Developer,
co-founder of BeingSoft and YokoTech.

**Live:** https://tufailkaran.github.io/portfolio/

## Stack

- React 19 + Vite
- Framer Motion for scroll, pointer and layout animation
- Plain CSS with design tokens (no UI framework)
- Deployed to GitHub Pages via `gh-pages`

## Sections

- **Hero** — intro with a rotating role line and a pointer-tilted code card
- **Marquee** — scrolling tech ticker
- **Stats** — count-up figures that animate into view
- **Services** — specialized offerings with a pointer-tracked spotlight
- **Projects** — 34 case studies with animated category filters and a detail modal
- **Experience** — career timeline with a scroll-drawn rail, education, certifications
- **Skills** — grouped technical proficiency with staggered reveals
- **Contact** — direct channels

## Interaction layer

| Component | Purpose |
| --- | --- |
| `common/Aurora` | Animated gradient-mesh backdrop with scroll parallax |
| `common/CursorGlow` | Pointer-following spotlight (fine pointers only) |
| `common/ScrollProgress` | Top reading-progress bar |
| `common/Reveal` | Reusable scroll-reveal wrapper |
| `common/Counter` | Count-up numbers on first view |
| `common/Marquee` | Infinite ticker, pauses on hover |
| `common/BackToTop` | Floating scroll-to-top button |
| `hooks/useTilt` | Pointer-driven 3D tilt + spotlight coordinates |

Every animation respects `prefers-reduced-motion`.

## Development

```bash
npm install
npm run dev      # local dev server
npm run build    # production build to dist/
npm run lint     # eslint
npm run deploy   # publish dist/ to GitHub Pages
```

## Content

All portfolio content (projects, skills, experience, services, contact info) lives in
`src/data/content.js` — edit that single file to update the site.

Project cover images live in `public/covers/` (generated SVGs) alongside real
screenshots in `public/`.
