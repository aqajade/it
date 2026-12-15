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

// FUNCTION OPEN MENU
function toggleMenu() {
  menuOverlay.classList.toggle("translate-x-full");
}

hamburgerMenu.addEventListener("click", () => {
  toggleMenu();
});
