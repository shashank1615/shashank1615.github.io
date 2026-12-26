// Tell the CSS that JavaScript is working
document.documentElement.classList.add("js");

// ---------- Mobile menu ----------
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".menu");

function setMenu(open) {
  menu.classList.toggle("open", open);
  menuButton.setAttribute("aria-expanded", String(open));
  menuButton.textContent = open ? "Close" : "Menu";
}

menuButton.addEventListener("click", () => {
  setMenu(!menu.classList.contains("open"));
});

// Close the menu after choosing a link
menu.addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});

// Close the menu with the Escape key
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu.classList.contains("open")) {
    setMenu(false);
    menuButton.focus();
  }
});

// ---------- Fade cards in as they scroll into view ----------
const observer = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      observer.unobserve(entry.target);
    }
  }
});

document.querySelectorAll(".reveal").forEach((card) => observer.observe(card));

// ---------- Underline the menu link for the section on screen ----------
const sectionObserver = new IntersectionObserver((entries) => {
  for (const entry of entries) {
    const link = menu.querySelector(`a[href="#${entry.target.id}"]`);
    if (entry.isIntersecting) {
      link.setAttribute("aria-current", "true");
    } else {
      link.removeAttribute("aria-current");
    }
  }
}, { rootMargin: "-50% 0px -50% 0px" });

document.querySelectorAll("main > section").forEach((section) => sectionObserver.observe(section));
