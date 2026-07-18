/**
 * Animations: scroll-reveal via IntersectionObserver,
 * animated stat counters, and button ripple effect.
 */
import { qsa, prefersReducedMotion } from "./utils.js";

const COUNTER_DURATION = 1600;

/* --- Scroll reveal --- */
const initReveal = () => {
  const targets = qsa("[data-animate]");
  if (!targets.length) return;

  if (prefersReducedMotion()) {
    targets.forEach((el) => el.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        const delay = entry.target.dataset.animateDelay;
        if (delay) entry.target.style.setProperty("--animate-delay", `${delay}ms`);
        entry.target.classList.add("is-visible");
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.2 }
  );

  targets.forEach((el) => observer.observe(el));
};

/* --- Stat counters --- */
const animateCounter = (element) => {
  const target = Number(element.dataset.counter);
  if (!Number.isFinite(target)) return;

  if (prefersReducedMotion()) {
    element.textContent = target.toLocaleString("en-US");
    return;
  }

  const start = performance.now();
  const step = (now) => {
    const progress = Math.min((now - start) / COUNTER_DURATION, 1);
    const eased = 1 - Math.pow(1 - progress, 3);
    element.textContent = Math.round(target * eased).toLocaleString("en-US");
    if (progress < 1) requestAnimationFrame(step);
  };

  requestAnimationFrame(step);
};

const initCounters = () => {
  const counters = qsa("[data-counter]");
  if (!counters.length) return;

  const observer = new IntersectionObserver(
    (entries, obs) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        animateCounter(entry.target);
        obs.unobserve(entry.target);
      });
    },
    { threshold: 0.6 }
  );

  counters.forEach((counter) => observer.observe(counter));
};

/* --- Button ripple --- */
const initRipple = () => {
  if (prefersReducedMotion()) return;

  document.addEventListener("click", (event) => {
    const button = event.target.closest(".btn");
    if (!button) return;

    const rect = button.getBoundingClientRect();
    const size = Math.max(rect.width, rect.height);
    const ripple = document.createElement("span");

    ripple.className = "btn__ripple";
    ripple.style.width = `${size}px`;
    ripple.style.height = `${size}px`;
    ripple.style.left = `${event.clientX - rect.left - size / 2}px`;
    ripple.style.top = `${event.clientY - rect.top - size / 2}px`;

    button.appendChild(ripple);
    ripple.addEventListener("animationend", () => ripple.remove());
  });
};

export const initAnimations = () => {
  initReveal();
  initCounters();
  initRipple();
};
