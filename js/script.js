// ---------- Mobile menu ----------
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  navToggle.setAttribute("aria-expanded", String(isOpen));
});

navLinks.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("open");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ---------- Dark mode ----------
const themeToggle = document.getElementById("themeToggle");
const root = document.documentElement;

function applyTheme(theme) {
  root.setAttribute("data-theme", theme);
  const isDark = theme === "dark";
  themeToggle.textContent = isDark ? "Light" : "Dark";
  themeToggle.setAttribute("aria-label", isDark ? "Switch to light mode" : "Switch to dark mode");
}

let savedTheme = null;
try {
  savedTheme = localStorage.getItem("theme");
} catch (e) {
  savedTheme = null;
}
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)").matches;
applyTheme(savedTheme || (prefersDark ? "dark" : "light"));

themeToggle.addEventListener("click", () => {
  const next = root.getAttribute("data-theme") === "dark" ? "light" : "dark";
  applyTheme(next);
  try {
    localStorage.setItem("theme", next);
  } catch (e) {
    // Storage may be unavailable; the theme still changes for this visit.
  }
});

// ---------- Highlight the current section in the menu ----------
const sections = document.querySelectorAll("main section[id]");
const menuLinks = document.querySelectorAll(".nav-links a");

const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        menuLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === "#" + entry.target.id);
        });
      }
    });
  },
  { rootMargin: "-40% 0px -55% 0px" }
);
sections.forEach((section) => observer.observe(section));

// ---------- Contact form: validate, then open the visitor's email app ----------
const form = document.getElementById("contactForm");
const statusEl = document.getElementById("formStatus");
const CONTACT_EMAIL = "your.email@example.com"; // change to your real email

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  [form.name, form.email, form.message].forEach((field) => field.classList.remove("invalid"));
  statusEl.className = "form-status";

  if (!name) return showError(form.name, "Please enter your name.");
  if (!emailPattern.test(email)) return showError(form.email, "Please enter a valid email address.");
  if (message.length < 10) return showError(form.message, "Please write a message of at least 10 characters.");

  const subject = encodeURIComponent("Portfolio message from " + name);
  const body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
  window.location.href = "mailto:" + CONTACT_EMAIL + "?subject=" + subject + "&body=" + body;

  statusEl.textContent = "Opening your email app. Thank you for reaching out!";
  statusEl.classList.add("ok");
  form.reset();
});

function showError(field, text) {
  field.classList.add("invalid");
  field.focus();
  statusEl.textContent = text;
  statusEl.classList.add("error");
}

// ---------- Fallback for images that are not added yet ----------
const placeholder =
  "data:image/svg+xml;utf8," +
  encodeURIComponent(
    '<svg xmlns="http://www.w3.org/2000/svg" width="400" height="250"><rect width="100%" height="100%" fill="#d5dae3"/><text x="50%" y="50%" fill="#4a5568" font-family="Arial" font-size="18" text-anchor="middle" dominant-baseline="middle">Add image</text></svg>'
  );

document.querySelectorAll("img").forEach((img) => {
  img.addEventListener("error", () => {
    img.src = placeholder;
  }, { once: true });
});

// ---------- Footer year ----------
document.getElementById("year").textContent = new Date().getFullYear();