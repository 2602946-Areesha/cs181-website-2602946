// PawHaven - app.js
// Features: mobile menu, dark mode, footer year, back to top,
// load pets from JSON, filter/search, contact form validation.

// ---------- Mobile menu (Week 12: DOM events, classList.toggle) ----------
const menuBtn = document.getElementById("menu-btn");
const mainNav = document.getElementById("main-nav");

if (menuBtn && mainNav) {
  menuBtn.addEventListener("click", () => {
    const isOpen = mainNav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(isOpen));
  });
}

// ---------- Dark mode with localStorage (Week 13) ----------
const themeBtn = document.getElementById("theme-btn");

const applyTheme = (theme) => {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark", isDark);
  if (themeBtn) {
    themeBtn.textContent = isDark ? "Light mode" : "Dark mode";
  }
};

try {
  applyTheme(localStorage.getItem("pawhaven-theme"));
} catch (error) {
  applyTheme("light");
}

if (themeBtn) {
  themeBtn.addEventListener("click", () => {
    const newTheme = document.body.classList.contains("dark") ? "light" : "dark";
    applyTheme(newTheme);
    try {
      localStorage.setItem("pawhaven-theme", newTheme);
    } catch (error) {
      console.warn("Could not save theme choice.", error);
    }
  });
}

// ---------- BOM: current year and back to top (Week 13) ----------
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

const topBtn = document.getElementById("top-btn");
if (topBtn) {
  topBtn.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  });
}

