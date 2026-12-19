
// VERSE v0.1

// Mobile navigation
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
  menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close mobile menu after clicking a link
document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
    menuToggle.textContent = "☰";
  });
});

// Universe search
const searchInput = document.getElementById("searchInput");
const cards = document.querySelectorAll(".universe-card");
const noResults = document.getElementById("noResults");

searchInput.addEventListener("input", () => {
  const searchTerm = searchInput.value
    .trim()
    .toLowerCase();

  let visibleCards = 0;

  cards.forEach(card => {
    const searchableText = card.dataset.name.toLowerCase();
    const matches = searchableText.includes(searchTerm);

    card.style.display = matches ? "" : "none";

    if (matches) visibleCards++;
  });

  noResults.hidden = visibleCards !== 0;
});

// Console information
console.log("VERSE v0.1");
console.log("System initialized.");
console.log("Welcome to the universe.");
