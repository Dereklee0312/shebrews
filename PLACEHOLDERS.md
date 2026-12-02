# Placeholders and things to confirm

Everything below is marked on the page with a dashed outline and a dark label, or a dashed inline
chip, so nothing can ship by accident.

## Brand assets

| Item | Where | Swap for |
| --- | --- | --- |
| Cross-H wordmark (hand-built SVG recreation) | Opening section, `index.html` `<svg class="wordmark">` and `src/wordmark.ts`; mini version in the top bar (`#mini-mark`) and `public/favicon.svg` | Claudia's vector logo (SVG). Keep the draw-in by giving the paths `pathLength="1"` |
| Handwriting font (Caveat) | `--f-hand` in `src/style.css`; every `.hand` / `data-swap="handwriting"` note | A font made from Claudia's handwriting (e.g. Calligraphr), or scanned PNG notes |
| Margin-note wording | Hero note and one note per case study | Drafted by us from the work itself. Claudia should rewrite them in her own words |
| Paper grain (generated SVG noise) | `body::after` in `src/style.css` | A scan or photo of real paper |
| Coffee ring (drawn SVG) | `.ring` above the menu board | A scan of a real cup stain |
| Café corner drawing | Section 10, `.dream__art` | A commissioned illustration or a photo of a real café corner |
| Portrait | Section 9: currently the deck headshot, labelled "interim" | A warm, candid photo (at work, with coffee, in Mauritian light) |

## Case-study facts to confirm

| Item | Where |
| --- | --- |
| Her role on each brand (Bijou, SunWind, Ekozen, Innvisio) | "Role · to confirm" chips |
| Years / dates for each brand | "Years · to confirm" chips |
| Results for SunWind, Ekozen, Innvisio (reach, enquiries, follower growth from Meta Business Suite) | Dashed result boxes |
| Bijou reel views (63K / 39K / 24K) and page size (36K followers) | Public Facebook counts seen on 1 Dec 2026; refresh before launch |
| SunArk teaser reel (2.4K views) and "Another SunWind reel" label | SunWind links; the second reel's subject is unconfirmed |
| SunWind "Your roof" tariff chart | Captioned "illustrative"; replace with sourced CEB tariffs or keep the caption |
| Innvisio customer quote (Andrew Marx) | Retyped from the testimonial post with "there" corrected to "their". Confirm it's OK to quote |
| Innvisio app post | Not shown, because its artwork reads "EV charging at **you** fingertips". Re-export as "your fingertips" to add it |
| Story copy | Section 9 is adapted from her 24 Nov 2026 LinkedIn post. She should approve the wording, including "Damn right, I was." |

## Contact and form

| Item | Where |
| --- | --- |
| Formspree form id | `action="https://formspree.io/f/TODO_FORM_ID"` in `index.html` |
| WhatsApp number | "+230 number · to confirm" (the deck lists +230 5501 3015) |
| Email | "hello@ email · to confirm" (the deck lists claudialnt40@gmail.com; a sHeBrews domain address would be stronger) |
| Budget ranges | The four options in the ticket's Budget select are guesses in Mauritian rupees |
| Reply promise | "I'll reply within two working days" in section 11 |

## Testimonials

| Item | Where |
| --- | --- |
| Two testimonials about working with Claudia | Section 8, both dashed placeholders |

## Deliberately left out

- FMCG, automotive and hospitality: claimed in the deck but no work is shown, so the site does not
  mention them. Add a case study if she has the work.
- The Innvisio testimonial post image (typos baked into the artwork) and the "you fingertips" post.
