# Accessibility Notes

## Structure
- Landmarks: one `<header>`, `<nav aria-label="Primary">`, `<main>`, section elements with `aria-labelledby`, `<footer>`.
- Heading order: single `h1` (hero) → `h2` per section → `h3` for cards/stats. No skipped levels.
- Skip link is the first focusable element and jumps to `#main`.

## Keyboard
- Every interactive element is a real `<button>` or `<a>` and reachable in DOM order.
- Visible focus via `:focus-visible` (2px primary outline, offset 3px).
- Mobile drawer: `aria-expanded` on the toggle, Escape closes, focus is not trapped since the page behind is inert visually but short.
- Video modal: focus moves to the close button on open and returns to the trigger on close; Escape and backdrop click both close it.

## Forms
- Every input has a `<label>` (visually hidden to match the design's placeholder-only look) plus `placeholder`, `required`, `autocomplete`, and `inputmode` where relevant.
- Errors render inline in `role="alert"` containers, tied by proximity and set with `aria-invalid` on the field. Submit focuses the first invalid field.
- Success messages use `role="status"` so screen readers announce them without interrupting.

## Media
- Informative images have descriptive `alt`; the decorative testimonial collage is `aria-hidden="true"` with empty `alt`.
- Sliders: arrows are labelled buttons; hero dots are generated with `aria-label` and `aria-selected`; the testimonial viewport is `aria-live="polite"`.

## Motion & contrast
- `prefers-reduced-motion: reduce` kills all transitions/animations, slider autoplay, counter animation, ripple, and smooth scrolling.
- Text over imagery always sits on a gradient/scrim to keep contrast ≥ 4.5:1; verify again after dropping in the real photography.
