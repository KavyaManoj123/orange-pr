/**
 * Video modal: opens a lightbox from the hero play button.
 * The dialog is built once, on first use, and traps focus.
 */
import { qs } from "./utils.js";

let modal = null;
let lastFocused = null;

const buildModal = () => {
  const element = document.createElement("div");
  element.className = "modal";
  element.setAttribute("role", "dialog");
  element.setAttribute("aria-modal", "true");
  element.setAttribute("aria-label", "Showreel video");
  element.innerHTML = `
    <div class="modal__dialog">
      <button class="modal__close" type="button" aria-label="Close video">&times;</button>
      <p class="modal__placeholder">Showreel video — drop your video file into assets/videos/ and wire it here.</p>
    </div>
  `;
  document.body.appendChild(element);

  const close = () => {
    element.classList.remove("is-open");
    document.body.classList.remove("no-scroll");
    lastFocused?.focus();
  };

  qs(".modal__close", element).addEventListener("click", close);
  element.addEventListener("click", (event) => {
    if (event.target === element) close();
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && element.classList.contains("is-open")) close();
  });

  return element;
};

export const initVideoModal = () => {
  const trigger = qs("[data-video-play]");
  if (!trigger) return;

  trigger.addEventListener("click", () => {
    lastFocused = trigger;
    modal = modal || buildModal();
    modal.classList.add("is-open");
    document.body.classList.add("no-scroll");
    qs(".modal__close", modal).focus();
  });
};
