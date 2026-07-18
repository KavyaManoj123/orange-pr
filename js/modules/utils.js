/**
 * Shared utilities.
 */

/** Query a single element, scoped to an optional root. */
export const qs = (selector, root = document) => root.querySelector(selector);

/** Query all elements as a real array. */
export const qsa = (selector, root = document) => [...root.querySelectorAll(selector)];

/** True when the user prefers reduced motion. */
export const prefersReducedMotion = () =>
  window.matchMedia("(prefers-reduced-motion: reduce)").matches;

/** Zero-pad a number to two digits ("1" -> "01"). */
export const pad2 = (value) => String(value).padStart(2, "0");

/** Simple email format check. */
export const isValidEmail = (value) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim());

/** Debounce a callback. */
export const debounce = (fn, wait = 150) => {
  let timer;
  return (...args) => {
    clearTimeout(timer);
    timer = setTimeout(() => fn(...args), wait);
  };
};

/**
 * Render a "01 / 02 / 03" pagination string where the active
 * index is wrapped in <strong>.
 */
export const renderPagination = (element, activeIndex, total) => {
  if (!element) return;
  const parts = Array.from({ length: total }, (_, i) =>
    i === activeIndex ? `<strong>${pad2(i + 1)}</strong>` : pad2(i + 1)
  );
  element.innerHTML = parts.join(" / ");
};
