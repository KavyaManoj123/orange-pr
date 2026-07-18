# Performance Notes

Target: Lighthouse Performance 95+, Accessibility 100, SEO 100, Best Practices 100.

## Loading strategy
- `InterVariable.woff2` is `preload`ed with `crossorigin`; `font-display: swap` avoids FOIT. One variable file covers all weights (no per-weight requests).
- The first hero image is `preload`ed and marked `fetchpriority="high"` + `decoding="async"`; every other image is `loading="lazy"`.
- JS is one `type="module"` entry with `defer` semantics; no render-blocking scripts.
- No third-party requests of any kind.

## Layout stability (CLS)
- Every image slot has a fixed `aspect-ratio` (or explicit box), so nothing reflows on load.
- The sticky header is `position: fixed` from the start — no jump when it changes state.
- Scroll-reveal animates `opacity`/`transform` only (compositor-friendly, no layout).

## Runtime
- Scroll work uses passive listeners and `IntersectionObserver` (active nav link, reveals, counters) — no scroll-linked layout thrash.
- The services track pagination handler is debounced.
- Counters run on `requestAnimationFrame` and stop at completion.

## Before shipping with real assets
1. Export photography as WebP/AVIF at 2 sizes (1x/2x) and add `srcset`/`sizes` to the hero and service cards.
2. Compress the hero image below ~180KB; it is the LCP element.
3. If a real video is added, keep `preload="none"` and load it only when the modal opens.
4. Re-run Lighthouse in an incognito window over HTTP with cache disabled.
