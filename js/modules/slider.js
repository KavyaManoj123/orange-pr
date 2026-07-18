/**
 * Hero slider: fade transitions, arrows, generated pagination
 * dots, and gentle autoplay that pauses on interaction.
 */
import { qs, qsa, prefersReducedMotion } from "./utils.js";

const AUTOPLAY_DELAY = 6000;

export const initHeroSlider = () => {
  const root = qs("[data-hero-slider]");
  if (!root) return;

  const slides = qsa("[data-hero-slide]", root);
  const dotsWrap = qs("[data-hero-dots]", root);
  const prev = qs("[data-hero-prev]", root);
  const next = qs("[data-hero-next]", root);

  if (slides.length < 2) return;

  let current = 0;
  let timer = null;

  /* Build dots to match the number of slides */
  const dots = slides.map((_, index) => {
    const dot = document.createElement("button");
    dot.type = "button";
    dot.className = "slider-controls__dot";
    dot.setAttribute("role", "tab");
    dot.setAttribute("aria-label", `Go to slide ${index + 1}`);
    dot.setAttribute("aria-selected", String(index === 0));
    dot.addEventListener("click", () => goTo(index));
    dotsWrap?.appendChild(dot);
    return dot;
  });

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;

    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.toggleAttribute("hidden", !active);
    });
    dots.forEach((dot, i) => dot.setAttribute("aria-selected", String(i === current)));
    restartAutoplay();
  };

  const restartAutoplay = () => {
    if (prefersReducedMotion()) return;
    clearInterval(timer);
    timer = setInterval(() => goTo(current + 1), AUTOPLAY_DELAY);
  };

  prev?.addEventListener("click", () => goTo(current - 1));
  next?.addEventListener("click", () => goTo(current + 1));
  root.addEventListener("pointerenter", () => clearInterval(timer));
  root.addEventListener("pointerleave", restartAutoplay);

  restartAutoplay();
};
