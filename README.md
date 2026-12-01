# Cardiff Catering Co. — website redesign

A fresh redesign of cardiffcateringcompany.co.uk, built with Next.js (App Router).

Content (menus, services, about, FAQ) was sourced from the live site; the finger buffet
menu tiers and prices on [app/finger-buffet-menus/page.js](app/finger-buffet-menus/page.js)
are reproduced faithfully. Food photography in `public/photos/` was also sourced from the
live site's own gallery. Visual design, color theme, layout and the logo mark are new.

## Running locally

```powershell
npm install
npm run dev
```

Open http://localhost:3000.

## Structure

- `app/` — pages (`/`, `/menus`, `/finger-buffet-menus`, `/about`, `/contact`) and `globals.css`
  (design tokens, color theme, all styling, animation tokens)
- `components/Header.js`, `components/Footer.js` — shared chrome; `Header` handles the mobile nav
- `components/Reveal.js` — scroll-triggered fade/lift-in used across sections (respects
  `prefers-reduced-motion`)
- `public/photos/` — real catering photography sourced from the original site
- `public/logo.svg` — new wordmark logo

## Motion

Subtle, restrained animation only: a one-time hero fade/lift on load, a scroll-reveal for
section content (with a light stagger on grids), a hover/press state on buttons and links,
and a fade/slide for the mobile nav. Durations stay under ~700ms, easing uses
`cubic-bezier(0.23, 1, 0.32, 1)`, and everything degrades to a simple opacity fade under
`prefers-reduced-motion: reduce`.
