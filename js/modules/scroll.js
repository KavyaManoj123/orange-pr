/**
 * Scroll behaviours: sticky header state and smooth
 * anchor scrolling with a header offset.
 */
import { qs, qsa, prefersReducedMotion } from "./utils.js";

export const initScroll = () => {
  const header = qs("[data-header]");
  if (!header) return;

  /* --- Sticky header background --- */
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  };

  onScroll();
  window.addEventListener("scroll", onScroll, { passive: true });

  /* --- Smooth anchor scrolling with offset --- */
  qsa('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", (event) => {
      const target = qs(anchor.getAttribute("href"));
      if (!target) return;

      event.preventDefault();
      const offset = header.offsetHeight;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({
        top,
        behavior: prefersReducedMotion() ? "auto" : "smooth",
      });
      target.setAttribute("tabindex", "-1");
      target.focus({ preventScroll: true });
    });
  });
};
