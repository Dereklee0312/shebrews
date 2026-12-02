# sHeBrews · one-page portfolio (first draft)

Claudia Lee Nen That's freelance marketing site. Direction: **First Light** — warm paper, the
new coffee/cream/gold logo palette, page tone that follows the time in Mauritius, handwritten
margin notes on each case study, and an order-ticket contact form.

> Draft status: every missing asset is shown on the page as a dashed, labelled placeholder and is
> listed in [PLACEHOLDERS.md](PLACEHOLDERS.md).

## Run it on your laptop

You need Node.js 20 or newer (https://nodejs.org).

```bash
cd shebrews-site
npm install
npm run dev          # opens a live dev server, usually http://localhost:5173
```

Build the static site:

```bash
npm run build        # type-checks, then writes static files to dist/
npm run preview      # serves dist/ at http://localhost:4173
```

`dist/` (and the ready-made copy in `site-build/`) is plain HTML, CSS, JS, fonts and images with
relative paths, so any static server works, for example:

```bash
npx serve site-build          # or
python3 -m http.server -d site-build 8080
```

Opening `index.html` straight from the file system (double-click) mostly works, but browsers block
some font loading on `file://`, so use one of the servers above to judge the design.

## Preview the time-of-day tones

The page colours follow Mauritius time (UTC+4): dawn 05:00–07:00, day 07:00–17:00,
dusk 17:00–19:00, night 19:00–05:00. To preview a tone, add `?time=` to the URL:

- `http://localhost:5173/?time=dawn`
- `http://localhost:5173/?time=day`
- `http://localhost:5173/?time=dusk`
- `http://localhost:5173/?time=night`

## What's where

| Path | What |
| --- | --- |
| `index.html` | All page content and sections (copy lives here) |
| `src/style.css` | Design system: tone tokens, type, layout, placeholders, responsive, reduced motion |
| `src/tone.ts` | Mauritius-time tone logic and the `?time=` override |
| `src/wordmark.ts` | Builds the placeholder cross-H wordmark and its draw-in animation |
| `src/main.ts` | Fonts, scroll reveals, number count-up, order-ticket form |
| `public/img/` | Client work extracted from the PDF deck, optimised to WebP |
| `site-build/` | Latest built copy of `dist/` (kept outside `dist/` so it survives box resets) |
| `screenshots-review/` | Headless Chromium review shots, desktop 1440 px and mobile 375 px |
| `PLACEHOLDERS.md` | Everything still to swap or confirm |

## Design notes

- **Fonts** are self-hosted through Fontsource (no Google requests): Fraunces (variable, with the
  SOFT and WONK axes) for display, Instrument Sans for text, Caveat as a stand-in for Claudia's
  own handwriting.
- **Palette**: brown `#65380F`, cream `#FDF2E0`, gold `#D29B4A` from the new logo, plus a tiny
  lavender `#B28BC7` (focus rings, text selection, tape on photos, the line under “He”) as a nod to
  her original deck.
- **Accessibility**: skip link, labelled form fields, alt text on every image, visible focus
  rings, body text at 4.5:1 or better in all four tones, and `prefers-reduced-motion` turns off the
  draw-in, reveals, steam, blinds and count-up.
- **The form** posts to Formspree once `TODO_FORM_ID` in `index.html` is replaced. Until then it
  shows a "not connected yet" message and sends nothing.

## Deploying later

`site-build/` can be dropped onto any static host (Netlify drop, Cloudflare Pages, GitHub Pages,
Vercel). No server code is needed.
