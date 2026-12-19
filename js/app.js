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

// ---------- Pets: fetch JSON and build cards (Week 12/13) ----------
let allPets = [];

const createPetCard = (pet) => {
  const card = document.createElement("article");
  card.className = "card pet-card";

  const img = document.createElement("img");
  img.src = pet.image;
  img.alt = `Photo of ${pet.name}, a ${pet.breed} (${pet.age})`;
  img.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h3");
  title.textContent = pet.name;

  const tag = document.createElement("p");
  tag.className = "pet-tag";
  tag.textContent = pet.category;

  const meta = document.createElement("p");
  meta.className = "pet-meta";
  meta.textContent = `${pet.breed} | ${pet.age} | ${pet.gender}`;

  const desc = document.createElement("p");
  desc.textContent = pet.description;

  body.append(title, tag, meta, desc);
  card.append(img, body);
  return card;
};

const renderPets = (pets, grid) => {
  grid.replaceChildren();
  pets.forEach((pet) => grid.append(createPetCard(pet)));
};

const loadPets = async () => {
  const response = await fetch("data/items.json");
  if (!response.ok) {
    throw new Error(`Could not load pets (status ${response.status})`);
  }
  return response.json();
};

// Filter state for the pets page
let activeCategory = "All";
let searchText = "";

const updatePetList = () => {
  const grid = document.getElementById("pet-grid");
  const count = document.getElementById("pet-count");
  const message = document.getElementById("pet-message");
  if (!grid) {
    return;
  }

  const query = searchText.trim().toLowerCase();
  const filtered = allPets
    .filter((pet) => activeCategory === "All" || pet.category === activeCategory)
    .filter((pet) => {
      return pet.name.toLowerCase().includes(query) || pet.breed.toLowerCase().includes(query);
    });

  renderPets(filtered, grid);
  count.textContent = `Showing ${filtered.length} of ${allPets.length} pets`;
  message.textContent = filtered.length === 0 ? "No pets match your search. Try something else." : "";
};

const setupPetsPage = () => {
  const searchBox = document.getElementById("search-box");
  const buttons = document.querySelectorAll(".filter-btn");

  if (searchBox) {
    searchBox.addEventListener("input", () => {
      searchText = searchBox.value;
      updatePetList();
    });
  }

  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      activeCategory = button.dataset.category;
      buttons.forEach((b) => b.classList.toggle("active", b === button));
      updatePetList();
    });
  });
};

const initPets = async () => {
  const petGrid = document.getElementById("pet-grid");
  const featuredGrid = document.getElementById("featured-grid");
  if (!petGrid && !featuredGrid) {
    return;
  }

  try {
    allPets = await loadPets();

    if (petGrid) {
      setupPetsPage();
      updatePetList();
    }

    if (featuredGrid) {
      renderPets(allPets.slice(0, 3), featuredGrid);
    }
  } catch (error) {
    console.error(error);
    const messageBox = document.getElementById("pet-message") || document.getElementById("featured-message");
    if (messageBox) {
      messageBox.textContent = "Sorry, we could not load the pets right now. Please try again later.";
    }
  }
};

initPets();

// ---------- Contact form validation (Week 12) ----------
const form = document.getElementById("inquiry-form");

if (form) {
  const formMessage = document.getElementById("form-message");
  const nameInput = document.getElementById("name");
  const emailInput = document.getElementById("email");
  const petSelect = document.getElementById("pet-type");
  const messageInput = document.getElementById("message");

  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  const showMessage = (text, type) => {
    formMessage.textContent = text;
    formMessage.className = `form-message ${type}`;
  };

  form.addEventListener("submit", (event) => {
    const fields = [nameInput, emailInput, petSelect, messageInput];
    fields.forEach((field) => field.classList.remove("field-error"));

    const errors = [];

    if (nameInput.value.trim() === "") {
      errors.push("Please enter your full name.");
      nameInput.classList.add("field-error");
    }

    if (emailInput.value.trim() === "") {
      errors.push("Please enter your email address.");
      emailInput.classList.add("field-error");
    } else if (!emailPattern.test(emailInput.value.trim())) {
      errors.push("Please enter a valid email address.");
      emailInput.classList.add("field-error");
    }

    if (petSelect.value === "") {
      errors.push("Please choose a pet type.");
      petSelect.classList.add("field-error");
    }

    if (messageInput.value.trim() === "") {
      errors.push("Please write a short message.");
      messageInput.classList.add("field-error");
    }

    event.preventDefault();

    if (errors.length > 0) {
      showMessage(errors.join(" "), "error");
      return;
    }

    // textContent keeps user input safe on the page
    showMessage(`Thank you, ${nameInput.value.trim()}! We received your inquiry about ${petSelect.value.toLowerCase()} and will email you soon.`, "success");
    form.reset();
  });
}
