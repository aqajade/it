/*
overlay: 
  bawaan desktop: translate-x-full (ilang) krn nanti munculnya melalui js setelah klik hamburger
  responsive:pakai animasi
nav: 
  responsive:gapakai animasi
*/

// SELEKTOR ELEMENT
const hamburgerMenu = document.querySelector("#hamburgerMenu");
const mobileMenu = document.querySelector("#mobileMenu");
const menuOverlay = document.querySelector("#menuOverlay");
const contactButton = document.querySelector("#contactButton");
const hamburgerIcon = document.querySelector("#hamburgerIcon");

// KUMPULAN LIST ELEMEN MENU
const menuElements = [mobileMenu,menuOverlay,contactButton]
const slidingElements = [mobileMenu,contactButton]

// BREAKPOINT MOBILE MENU
const breakpoint = window.matchMedia("(min-width: 768px)");

// FUNCTION OPEN MENU
function openMenu() {
  if (breakpoint.matches) return;
  menuElements.forEach((menuElement) => menuElement.classList.add("duration-200"));
  menuOverlay.classList.replace("translate-x-full", "translate-x-0");
  slidingElements.forEach((slidingElement) => {
    slidingElement.classList.replace("translate-x-[calc(100%+(3*4px))]", "translate-x-0");
  });
  hamburgerIcon.classList.replace("fa-bars", "fa-xmark");
}

// 2. FUNCTION CLOSE MENU
function closeMenu(pakaiAnimasiSmooth = true) {
  menuElements.forEach((menuElement) => {
    menuElement.classList.toggle("duration-200", pakaiAnimasiSmooth);
  });
  slidingElements.forEach((slidingElement) => {
    slidingElement.classList.replace("translate-x-0", "translate-x-[calc(100%+(3*4px))]");
  });
  menuOverlay.classList.replace("translate-x-0", "translate-x-full");
  hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
}

// 3. FUNCTION TOGGLE MENU
function toggleMenu() {
  if (breakpoint.matches) {
    closeMenu(false);
    return;
  }
  const isClosed = mobileMenu.classList.contains("translate-x-[calc(100%+(3*4px))]");
  isClosed ? openMenu() : closeMenu(true);
}

// EVENT LISTENERS
hamburgerMenu.addEventListener("click", toggleMenu);
menuOverlay.addEventListener("click", () => closeMenu(true));
breakpoint.addEventListener("change", (event) => {
  if (event.matches) {
    closeMenu(false);
  } else {
    menuElements.forEach((menuElement) => menuElement.classList.remove("duration-200"));
  }
});