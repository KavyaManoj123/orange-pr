# Orange PR — Figma to HTML/CSS/JS Conversion

Pixel-focused, fully responsive implementation of the Orange PR landing page using only **HTML5, CSS3, and vanilla JavaScript (ES Modules)**. No frameworks, no CSS libraries, no build step.

## Quick start

The site uses ES Modules, so it must be served over HTTP (not opened via `file://`):

```bash
# any static server works, e.g.
npx serve .
# or
python3 -m http.server 8080
```

Then open `http://localhost:8080`.

## Replacing the placeholder imagery

Real photography can't be redistributed with this repo, so every image slot ships with a lightweight SVG placeholder in the exact aspect ratio the layout expects. To make the build match the Figma 1:1, export the assets from Figma and drop them in:

| Figma asset                  | Path                                            |
| ---------------------------- | ----------------------------------------------- |
| Hero photos (slides 1–4)     | `assets/images/hero/hero-slide-*.svg` → `.webp` |
| Hero video preview           | `assets/images/hero/video-preview.svg`          |
| About image                  | `assets/images/about/about-team.svg`            |
| Service cards (3)            | `assets/images/services/*.svg`                  |
| Why-choose card thumbs (3)   | `assets/images/backgrounds/why-card-*.svg`      |
| Testimonial collage (12)     | `assets/images/testimonials/person-*.svg`       |
| Testimonial avatars (3)      | `assets/images/testimonials/avatar-*.svg`       |
| Contact side photo           | `assets/images/contact/contact-side.svg`        |
| OG share image               | `assets/images/og/og-image.svg`                 |

Prefer `.webp`/`.avif` exports and update the `src` attributes in `index.html` accordingly (a find-and-replace on the file names is all that's needed). The hero slide 1 image is `preload`ed in `<head>` — keep that in sync.

The showreel video goes in `assets/videos/` and is wired up in `js/modules/video-modal.js` (see the placeholder markup there).

> Note: the "TESTIOMONIALS" heading spelling in the Figma appears to be a typo; this build uses "Testimonials". Change it in `index.html` if the design's spelling must be preserved verbatim.

## Architecture

### CSS — Base → Layout → Components → Utilities

```
css/
├── base/         reset, design tokens (:root), typography, global
├── layout/       header, hero, sections, footer, grid
├── components/   buttons, navigation, slider, cards, forms, newsletter, modal
├── utilities/    helpers, spacing, animations
└── main.css      single entry, @imports in cascade order
```

- All colors, spacing, radii, shadows, z-indices, and motion values are **design tokens** in `css/base/variables.css`.
- BEM-inspired naming (`block__element--modifier`), low specificity, no `!important` (single sanctioned exception: the `prefers-reduced-motion` kill-switch in the reset).
- Fluid sizing via `clamp()`, `min()`, `aspect-ratio`, and `object-fit`; no hardcoded heights outside of intrinsic controls.

### JavaScript — ES Modules

```
js/
├── main.js               entry point, boots every module
└── modules/
    ├── navigation.js     mobile drawer, active-link observer
    ├── scroll.js         sticky header, smooth anchor scrolling
    ├── slider.js         hero slider (fade, dots, arrows, autoplay)
    ├── carousel.js       services track + pagination sync
    ├── testimonials.js   testimonial slider
    ├── animations.js     scroll reveal, counters, button ripple
    ├── contact-form.js   accessible validation + success state
    ├── newsletter.js     email validation + success state
    ├── video-modal.js    hero showreel lightbox
    └── utils.js          shared helpers
```

No globals, no inline JS, `defer`red loading, `IntersectionObserver` for anything scroll-driven.

## Responsive breakpoints

Tested layouts at 1920 / 1600 / 1440 / 1366 / 1280 / 1200 / 1024 / 992 / 768 / 576 / 480 / 390 / 375 / 360 / 320. Major layout shifts happen at **1200px**, **992px**, **768px**, and **576px**; everything between is fluid.

## Accessibility

- Semantic landmarks (`header / nav / main / section / article / footer`), correct heading order (h1 → h2 → h3), skip link.
- Every image has `alt`, `loading="lazy"`, `decoding="async"` (hero slide 1 is eager + `fetchpriority="high"`).
- Forms use real `<label>`s (visually hidden to match the design), `required`, `autocomplete`, inline `role="alert"` errors.
- Full keyboard support with visible `:focus-visible` states; `prefers-reduced-motion` disables all animation, autoplay, and smooth scrolling.

See `docs/accessibility.md` for the full checklist and `docs/performance.md` for the Lighthouse strategy.

## Browser support

Chrome, Edge, Firefox, Safari (current versions). No vendor-specific hacks; `backdrop-filter` and `aspect-ratio` degrade gracefully.
