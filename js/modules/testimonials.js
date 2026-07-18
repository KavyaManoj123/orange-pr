/**
 * Testimonials slider: prev/next arrows, "01 / 02 / 03"
 * pagination, and keyboard-friendly slide switching.
 */
import { qs, qsa, renderPagination } from "./utils.js";

export const initTestimonials = () => {
  const root = qs("[data-testimonial-slider]");
  if (!root) return;

  const slides = qsa("[data-testimonial-slide]", root);
  const prev = qs("[data-testimonial-prev]", root);
  const next = qs("[data-testimonial-next]", root);
  const pagination = qs("[data-testimonial-pagination]", root);

  if (slides.length < 2) return;

  let current = 0;

  const goTo = (index) => {
    current = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      const active = i === current;
      slide.classList.toggle("is-active", active);
      slide.toggleAttribute("hidden", !active);
    });
    renderPagination(pagination, current, slides.length);
  };

  prev?.addEventListener("click", () => goTo(current - 1));
  next?.addEventListener("click", () => goTo(current + 1));
  goTo(0);
};
