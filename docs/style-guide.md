# Style Guide — Orange PR

All values live as CSS custom properties in `css/base/variables.css`. Use tokens — never raw values — in component CSS.

## Color

| Token                  | Value     | Usage                                    |
| ---------------------- | --------- | ---------------------------------------- |
| `--color-primary`      | `#f4795b` | Coral accent, "02" card, hovers          |
| `--color-primary-soft` | `#f6a97e` | "03" card                                |
| `--color-primary-tint` | `#fbc4a2` | Decorative dots, soft accents            |
| `--color-hero-from/to` | gradient  | Hero overlay gradient stops              |
| `--color-ink`          | `#111111` | Headings, dark buttons                   |
| `--color-body`         | `#4a4a4a` | Body copy                                |
| `--color-muted`        | `#8a8a8a` | Pagination, secondary text               |
| `--color-steel`        | `#9aa5ae` | "01" card                                |
| `--color-accent-blue`  | `#45708e` | "We build brands.", stat labels/icons    |
| `--color-surface`      | `#ffffff` | Page background, cards                   |
| `--color-surface-alt`  | `#f1f1f1` | "Why choose" section background          |
| `--color-surface-dark` | `#0b0b0b` | Contact/newsletter/footer background     |

## Typography

- Family: **Inter** (variable, self-hosted, `font-weight: 100–900`), fallback Segoe UI / Helvetica / Arial.
- Scale (fluid, via `clamp()`):
  - Hero display: `--fs-hero` — 52px → 120px, weight 800 (300 for the "Fresh" line), uppercase
  - Section titles (h2): `--fs-h2` — 30px → 44px, weight 700
  - Card titles (h3): `--fs-h3` — 20px → 26px
  - Body: 16px / small 14px / tiny 12px, line-height 1.7
- Nav & buttons: 12px, weight 500–600, `letter-spacing: 0.08em`, uppercase.

## Spacing & layout

- 4px-based scale: `--space-1` (4) … `--space-9` (96).
- Section rhythm: `--section-gap` = `clamp(4rem, 8vw, 7rem)`.
- Container: `--container-max` 1240px with `clamp()` side padding.

## Radius, shadow, z-index

- Radius: `sm` 4px (buttons, inputs), `md` 10px (cards), `pill` for circles.
- Shadows: `sm/md/lg` tokens; `lg` reserved for floating cards (hero video, contact form).
- Z-index scale: base 1 → overlay 10 → nav drawer 90 → header 100.

## Motion

- Easing: `--ease-out` (`cubic-bezier(0.22, 0.61, 0.36, 1)`).
- Durations: fast 180ms (hovers), base 320ms (state changes), slow 600ms (slides, reveals).
- Every animation is disabled under `prefers-reduced-motion`.

## Naming

BEM-inspired: `.block__element--modifier`, state classes `.is-active`, `.is-open`, `.is-visible`, `.has-error`. JS hooks use `data-*` attributes only — never style classes.
