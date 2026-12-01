const menu = document.querySelector(".menu-icon");
const navItems = document.querySelector(".nav-items");
const menuIcon = menu?.querySelector("i");
const overlay = document.querySelector(".menu-overlay");

let overlayFlag = false;

if (menu && navItems && menuIcon && overlay) {
  menu.addEventListener("click", () => {
    const isOpen = navItems.classList.toggle("is-open");
    menuIcon.classList.toggle("hgi-menu-09", !isOpen);
    menuIcon.classList.toggle("hgi-multiplication-sign", isOpen);
    menuIcon.classList.toggle("rotate-90", isOpen);
    overlay.classList.toggle("opacity-0", !isOpen);
    overlay.classList.toggle("opacity-100", isOpen);
    overlay.classList.toggle("pointer-events-none", !isOpen);
    overlay.classList.toggle("pointer-events-auto", isOpen);
  });
}
