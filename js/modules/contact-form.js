/**
 * Contact form: accessible inline validation and a
 * simulated submit success state.
 */
import { qs, qsa, isValidEmail } from "./utils.js";

const MESSAGES = {
  required: "This field is required.",
  email: "Enter a valid email address.",
  phone: "Enter a valid phone number.",
};

const isValidPhone = (value) => /^[+()\-\s\d]{7,18}$/.test(value.trim());

const setFieldError = (input, message) => {
  const error = qs(`#${input.id}-error`);
  const hasError = Boolean(message);

  input.classList.toggle("has-error", hasError);
  input.setAttribute("aria-invalid", String(hasError));

  if (!error) return;
  error.textContent = message || "";
  error.hidden = !hasError;
};

const validateField = (input) => {
  const value = input.value.trim();

  if (input.required && !value) return MESSAGES.required;
  if (input.type === "email" && value && !isValidEmail(value)) return MESSAGES.email;
  if (input.type === "tel" && value && !isValidPhone(value)) return MESSAGES.phone;
  return "";
};

export const initContactForm = () => {
  const form = qs("[data-contact-form]");
  if (!form) return;

  const status = qs("[data-form-status]", form);
  const fields = qsa("input, textarea", form);

  fields.forEach((input) => {
    input.addEventListener("blur", () => setFieldError(input, validateField(input)));
    input.addEventListener("input", () => {
      if (input.classList.contains("has-error")) {
        setFieldError(input, validateField(input));
      }
    });
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    let firstInvalid = null;
    fields.forEach((input) => {
      const message = validateField(input);
      setFieldError(input, message);
      if (message && !firstInvalid) firstInvalid = input;
    });

    if (firstInvalid) {
      firstInvalid.focus();
      return;
    }

    /* No backend in this assessment — show the success state. */
    form.reset();
    if (status) {
      status.textContent = "Thanks! Your message has been sent. We'll get back to you shortly.";
      status.classList.remove("is-error");
      status.classList.add("is-success");
      status.hidden = false;
    }
  });
};
