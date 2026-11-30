# Cardiff Catering Co. — website redesign

A fresh, static redesign of cardiffcateringcompany.co.uk, built with plain HTML/CSS/JS (no
build step, no backend).

Content (menus, services, about, FAQ) was sourced from the live site; the finger buffet
menu tiers and prices on [finger-buffet-menus.html](finger-buffet-menus.html) are reproduced
faithfully. Visual design, color theme, layout and the logo mark are new.

## Running locally

No build step is needed — just open `index.html` in a browser, or serve the folder:

```powershell
npx serve .
```

## Structure

- `index.html`, `menus.html`, `finger-buffet-menus.html`, `about.html`, `contact.html`
- `css/styles.css` — design tokens (color theme) and all styling
- `js/main.js` — mobile nav toggle, footer year
- `assets/logo.svg` — new wordmark logo
