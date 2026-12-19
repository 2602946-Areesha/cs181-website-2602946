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

