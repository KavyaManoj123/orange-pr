/**
 * Orange PR — main entry point.
 * Each feature lives in its own module; everything boots here.
 */
import { initNavigation } from "./modules/navigation.js";
import { initScroll } from "./modules/scroll.js";
import { initHeroSlider } from "./modules/slider.js";
import { initServicesCarousel } from "./modules/carousel.js";
import { initAnimations } from "./modules/animations.js";
import { initContactForm } from "./modules/contact-form.js";
import { initNewsletter } from "./modules/newsletter.js";
import { initTestimonials } from "./modules/testimonials.js";
import { initVideoModal } from "./modules/video-modal.js";

const boot = () => {
  initNavigation();
  initScroll();
  initHeroSlider();
  initServicesCarousel();
  initAnimations();
  initContactForm();
  initNewsletter();
  initTestimonials();
  initVideoModal();
};

document.addEventListener("DOMContentLoaded", boot);
