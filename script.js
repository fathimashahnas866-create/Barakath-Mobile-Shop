// Add the shop's country code and number here, without +, spaces, or punctuation.
// Example format: 94771234567
const SHOP_WHATSAPP = "";

const menuButton = document.querySelector(".menu-toggle");
const navigation = document.querySelector(".primary-nav");

menuButton.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  menuButton.setAttribute("aria-expanded", String(!isOpen));
  menuButton.setAttribute("aria-label", isOpen ? "Open navigation" : "Close navigation");
  navigation.classList.toggle("is-open", !isOpen);
});

navigation.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
  });
});

const filterButtons = document.querySelectorAll(".filter-button");
const productCards = document.querySelectorAll(".product-card");

filterButtons.forEach((button) => {
  button.addEventListener("click", () => {
    const selectedCategory = button.dataset.filter;

    filterButtons.forEach((filterButton) => {
      const isSelected = filterButton === button;
      filterButton.classList.toggle("active", isSelected);
      filterButton.setAttribute("aria-pressed", String(isSelected));
    });

    productCards.forEach((card) => {
      card.hidden = selectedCategory !== "all" && card.dataset.category !== selectedCategory;
    });
  });
});

document.querySelector("#year").textContent = new Date().getFullYear();

const contactLink = document.querySelector("[data-contact-link]");
if (SHOP_WHATSAPP) {
  contactLink.href = `https://wa.me/${SHOP_WHATSAPP}`;
  contactLink.textContent = "Message the shop ↗";
  document.querySelector(".contact-hint").hidden = true;
} else {
  contactLink.href = "#contact";
  contactLink.textContent = "WhatsApp details coming soon";
  contactLink.setAttribute("aria-label", "WhatsApp contact details coming soon");
}
