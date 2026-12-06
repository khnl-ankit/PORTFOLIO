# Ankit Khanal — Portfolio Website

A dark minimalist, editorial-style portfolio built with pure **HTML5**, **CSS3**, and **Vanilla JavaScript** (zero build tools or dependencies required).

## Files

- `index.html` — Semantic page structure, bespoke SVG project previews, approach, about/experience ledger, and contact form.
- `styles.css` — Dark obsidian & warm champagne (`#dfc496`) editorial theme, `Instrument Serif` + `Inter` + `JetBrains Mono` typography, responsive grid layouts, and reduced-motion support.
- `script.js` — Scroll progress bar, intersection-observer reveal animations, project category filtering, accessible case study modal, clipboard copy, and form validation.

## Quick Start

Open `index.html` directly in any modern browser, or serve it locally:

```bash
python -m http.server 8080
```

## Customizing Content

1. **Personal Info & Email**: Update your name, bio, metrics, experience timeline, social URLs, and email (`hello@ankitkhanal.dev`) in `index.html`.
2. **Projects & Case Studies**:
   - Edit the project cards inside `#projectsGrid` in `index.html` (and set `data-category` to `uiux`, `frontend`, or `systems`).
   - Update the matching entries inside `CASE_STUDIES` at the top of `script.js`.
3. **Contact Form Backend**: Hook the `submit` handler in `script.js` up to Formspree, Web3Forms, or your own API endpoint to receive live emails.
