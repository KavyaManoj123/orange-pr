/**
 * Services carousel: keeps the "01 / 02 / 03" pagination in
 * sync with the horizontally scrollable card track.
 */
import { qs, qsa, renderPagination, debounce } from "./utils.js";

export const initServicesCarousel = () => {
  const carousel = qs("[data-services-carousel]");
  const track = qs("[data-services-track]");
  const pagination = qs("[data-services-pagination]");

  if (!carousel || !track) return;

  const cards = qsa(":scope > li", track);
  const total = cards.length;

  const updatePagination = () => {
    const max = track.scrollWidth - track.clientWidth;
    const progress = max > 0 ? track.scrollLeft / max : 0;
    const index = Math.min(total - 1, Math.round(progress * (total - 1)));
    renderPagination(pagination, index, total);
  };

  track.addEventListener("scroll", debounce(updatePagination, 80), { passive: true });
  window.addEventListener("resize", debounce(updatePagination, 150));
  updatePagination();
};
