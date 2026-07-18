/**
 * Header navigation: mobile drawer, smooth-scroll offset,
 * and active-link highlighting via IntersectionObserver.
 */
import { qs, qsa } from "./utils.js";

export const initNavigation = () => {
  const header = qs("[data-header]");
  const nav = qs("[data-nav]");
  const toggle = qs("[data-nav-toggle]");
  const links = qsa("[data-nav-link]");

  if (!header || !nav) return;

  /* --- Mobile drawer --- */
  const closeDrawer = () => {
    nav.classList.remove("is-open");
    toggle?.setAttribute("aria-expanded", "false");
    toggle?.setAttribute("aria-label", "Open menu");
    document.body.classList.remove("no-scroll");
  };

  toggle?.addEventListener("click", () => {
    const isOpen = nav.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Close menu" : "Open menu");
    document.body.classList.toggle("no-scroll", isOpen);
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeDrawer();
  });

  links.forEach((link) => link.addEventListener("click", closeDrawer));

  /* --- Active link on scroll --- */
  const sections = links
    .map((link) => qs(link.getAttribute("href")))
    .filter(Boolean);

  const setActive = (id) => {
    links.forEach((link) =>
      link.classList.toggle("is-active", link.getAttribute("href") === `#${id}`)
    );
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) setActive(entry.target.id);
      });
    },
    { rootMargin: "-40% 0px -55% 0px" }
  );

  sections.forEach((section) => observer.observe(section));
};
