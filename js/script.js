"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#primary-menu");
const currentYear = document.querySelector("#current-year");
const contactForm = document.querySelector("#contact-form");
const contactFeedback = document.querySelector("#contact-feedback");

if (!(menuToggle instanceof HTMLButtonElement)) {
  throw new Error("The mobile navigation toggle was not found.");
}

if (!(navMenu instanceof HTMLDivElement)) {
  throw new Error("The primary navigation menu was not found.");
}

if (!(currentYear instanceof HTMLSpanElement)) {
  throw new Error("The footer year element was not found.");
}

if (!(contactForm instanceof HTMLFormElement)) {
  throw new Error("The contact form was not found.");
}

if (!(contactFeedback instanceof HTMLParagraphElement)) {
  throw new Error("The contact form feedback element was not found.");
}

const setMenuOpen = (isOpen) => {
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.querySelector(".sr-only").textContent = isOpen
    ? "Close navigation menu"
    : "Open navigation menu";
  navMenu.classList.toggle("is-open", isOpen);
};

menuToggle.addEventListener("click", () => {
  const isOpen = menuToggle.getAttribute("aria-expanded") === "true";
  setMenuOpen(!isOpen);
});

navMenu.addEventListener("click", (event) => {
  if (event.target instanceof HTMLAnchorElement) {
    setMenuOpen(false);
  }
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menuToggle.getAttribute("aria-expanded") === "true") {
    setMenuOpen(false);
    menuToggle.focus();
  }
});

currentYear.textContent = String(new Date().getFullYear());

const contactFields = Array.from(contactForm.querySelectorAll("input, textarea"));

const getFieldError = (field) => {
  if (field.required && !field.value.trim()) {
    return `Please enter your ${field.name === "message" ? "message" : field.name}.`;
  }

  if (field.type === "email" && field.value.trim() && !field.validity.valid) {
    return "Enter a valid email address, such as name@example.com.";
  }

  return "";
};

const setFieldError = (field, message) => {
  const errorMessage = document.querySelector(`#${field.id}-error`);
  if (!(errorMessage instanceof HTMLSpanElement)) {
    throw new Error(`The validation message for ${field.name} was not found.`);
  }

  errorMessage.textContent = message;
  if (message) {
    field.setAttribute("aria-invalid", "true");
  } else {
    field.removeAttribute("aria-invalid");
  }
};

contactFields.forEach((field) => {
  field.addEventListener("input", () => {
    setFieldError(field, getFieldError(field));
    contactFeedback.textContent = "";
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  const invalidFields = [];
  contactFields.forEach((field) => {
    const error = getFieldError(field);
    setFieldError(field, error);
    if (error) {
      invalidFields.push(field);
    }
  });

  if (invalidFields.length > 0) {
    contactFeedback.textContent = "Please correct the highlighted fields and try again.";
    invalidFields[0].focus();
    return;
  }

  contactFeedback.textContent =
    "Your message passed validation, but this form is not connected to a delivery service and was not sent. Please email hello@northstar.business.";
});
