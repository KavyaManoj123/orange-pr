/**
 * Newsletter form: email validation and success state.
 */
import { qs, isValidEmail } from "./utils.js";

export const initNewsletter = () => {
  const form = qs("[data-newsletter-form]");
  if (!form) return;

  const input = qs("input[type='email']", form);
  const status = qs("[data-newsletter-status]", form);

  const showStatus = (message, isError) => {
    if (!status) return;
    status.textContent = message;
    status.classList.toggle("is-error", isError);
    status.classList.toggle("is-success", !isError);
    status.hidden = false;
  };

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    if (!input || !isValidEmail(input.value)) {
      input?.setAttribute("aria-invalid", "true");
      showStatus("Enter a valid email address.", true);
      input?.focus();
      return;
    }

    input.setAttribute("aria-invalid", "false");
    form.reset();
    showStatus("You're subscribed. Welcome aboard!", false);
  });
};
