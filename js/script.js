"use strict";

const menuToggle = document.querySelector(".menu-toggle");
const navMenu = document.querySelector("#primary-menu");
const currentYear = document.querySelector("#current-year");

if (!(menuToggle instanceof HTMLButtonElement)) {
  throw new Error("The mobile navigation toggle was not found.");
}

if (!(navMenu instanceof HTMLDivElement)) {
  throw new Error("The primary navigation menu was not found.");
}

if (!(currentYear instanceof HTMLSpanElement)) {
  throw new Error("The footer year element was not found.");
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