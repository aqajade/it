/*
overlay: 
  bawaan desktop: translate-x-full (ilang) krn nanti munculnya melalui js setelah klik hamburger
  responsive:pakai animasi
nav: 
  responsive:gapakai animasi
*/

// // SELEKTOR ELEMENT
// const hamburgerMenu = document.querySelector("#hamburgerMenu");
// const mobileMenu = document.querySelector("#mobileMenu");
// const menuOverlay = document.querySelector("#menuOverlay");

// // FUNCTION OPEN MENU
// function toggleMenu() {
//   menuOverlay.classList.toggle("translate-x-full");
//   mobileMenu.classList.toggle("translate-x-[calc(100%+(3*4px))]");
// }

// hamburgerMenu.addEventListener("click", () => {
//   toggleMenu();
// });



// // SELEKTOR ELEMENT
// const hamburgerMenu = document.querySelector("#hamburgerMenu");
// const mobileMenu = document.querySelector("#mobileMenu");
// const menuOverlay = document.querySelector("#menuOverlay");
// const contactButton = document.querySelector("#contactButton");
// const hamburgerIcon = document.querySelector("#hamburgerIcon");

// // BREAKPOINT MOBILE MENU
// const breakpoint = window.matchMedia("(min-width:768px)")

// // FUNCTION OPEN MENU
// function openMenu(){
//   // kalau lebar layar sesuai breakpoint (minimal 768px) menu nya tetep kebuka dan function gini mereturn biasa g akan melakukan apa apa
//   if(breakpoint.matches) return
//   // function openMenu ini akan: 1) memberikan duration-200 agar bisa menampilkan animasi yg smooth ketika mobile menu akan dibuka
//   [mobileMenu,menuOverlay,contactButton].forEach((elemenYgAdaDiKurungKotak)=>{
//     elemenYgAdaDiKurungKotak.classList.add("duration-200")
//   })
//   // 2) memberikan translate-x agar menampilkan geseran horizontal
//   menuOverlay.classList.replace("translate-x-full","translate-x-0")
//   [mobileMenu,contactButton].forEach((elemenYgAdaDiKurungKotak)=>{
//     elemenYgAdaDiKurungKotak.classList.replace("translate-x-[calc(100%+(3*4px))]","translate-x-0")
//   })
//   // 3) mengganti icon bars menjadi xmark
//   hamburgerIcon.classList.replace("fa-bars","fa-xmark")
// }

// // FUNCTION CLOSE MENU
// function closeMenu(pakaiAnimasiSmooth=true){
//   if(pakaiAnimasiSmooth){
//     // cek apabila tidak ada duration-200 baru ditambahkan
//     if(!mobileMenu.classList.contains("duration-200")){
//       mobileMenu.classList.add("duration-200")
//     }
//     if(!menuOverlay.classList.contains("duration-200")) {
//       menuOverlay.classList.add("duration-200");
//     }
//   }else{
//     // Hapus duration saat resize agar perpindahan dari >= md ke < md instan tanpa blink
//     mobileMenu.classList.remove("duration-200");
//     menuOverlay.classList.remove("duration-200");
//   }
  
//   if (!mobileMenu.classList.contains("translate-x-[calc(100%+(3*4px))]")) {
//     mobileMenu.classList.remove("translate-x-0");
//     mobileMenu.classList.add("translate-x-[calc(100%+(3*4px))]");
//   }

//   if (!menuOverlay.classList.contains("translate-x-full")) {
//     menuOverlay.classList.remove("translate-x-0");
//     menuOverlay.classList.add("translate-x-full");
//   }

//   if (hamburgerIcon && hamburgerIcon.classList.contains("fa-xmark")) {
//     hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
//   }
// }


// // 3. FUNCTION TOGGLE MENU
// function toggleMenu() {
//   if (mdBreakpoint.matches) {
//     closeMenu(false);
//     return;
//   }

//   const isClosed = mobileMenu.classList.contains("translate-x-[calc(100%+(3*4px))]");

//   if (isClosed) {
//     openMenu();
//   } else {
//     closeMenu(true); // Tutup dengan animasi karena diklik user
//   }
// }

// // EVENT LISTENERS
// hamburgerMenu.addEventListener("click", toggleMenu);
// menuOverlay.addEventListener("click", () => closeMenu(true));

// // HANDLER SAAT MELEWATI BATAS BREAKPOINT MD (BAIK KE DESKTOP MAUPUN KEMBALI KE MOBILE)
// mdBreakpoint.addEventListener("change", (event) => {
//   if (event.matches) {
//     // Saat layar dilebarkan >= md: matikan duration & reset state ke tertutup
//     closeMenu(false);
//   } else {
//     // Saat layar dikecilkan < md: pastikan duration masih mati agar nav tidak nge-blink
//     mobileMenu.classList.remove("duration-200");
//     menuOverlay.classList.remove("duration-200");
//   }
// });




// SELEKTOR ELEMENT
const hamburgerMenu = document.querySelector("#hamburgerMenu");
const mobileMenu = document.querySelector("#mobileMenu");
const menuOverlay = document.querySelector("#menuOverlay");
const contactButton = document.querySelector("#contactButton");
const hamburgerIcon = document.querySelector("#hamburgerIcon");

// KUMPULAN ELEMEN MENU
const menuElements = [mobileMenu, menuOverlay, contactButton];
const slidingItems = [mobileMenu, contactButton];

// BREAKPOINT MOBILE MENU
const mdBreakpoint = window.matchMedia("(min-width: 768px)");

// 1. FUNCTION OPEN MENU
function openMenu() {
  if (mdBreakpoint.matches) return;

  menuElements.forEach((el) => el.classList.add("duration-200"));

  menuOverlay.classList.replace("translate-x-full", "translate-x-0");

  slidingItems.forEach((el) => {
    el.classList.remove("hidden");
    el.classList.replace("translate-x-[calc(100%+(3*4px))]", "translate-x-0");
  });

  hamburgerIcon.classList.replace("fa-bars", "fa-xmark");
}

// 2. FUNCTION CLOSE MENU
function closeMenu(pakaiAnimasiSmooth = true) {
  menuElements.forEach((el) => {
    el.classList.toggle("duration-200", pakaiAnimasiSmooth);
  });

  slidingItems.forEach((el) => {
    el.classList.replace("translate-x-0", "translate-x-[calc(100%+(3*4px))]");
  });

  menuOverlay.classList.replace("translate-x-0", "translate-x-full");
  hamburgerIcon.classList.replace("fa-xmark", "fa-bars");
}

// 3. FUNCTION TOGGLE MENU
function toggleMenu() {
  if (mdBreakpoint.matches) {
    closeMenu(false);
    return;
  }

  const isClosed = mobileMenu.classList.contains("translate-x-[calc(100%+(3*4px))]");
  isClosed ? openMenu() : closeMenu(true);
}

// EVENT LISTENERS
hamburgerMenu.addEventListener("click", toggleMenu);
menuOverlay.addEventListener("click", () => closeMenu(true));

mdBreakpoint.addEventListener("change", (event) => {
  if (event.matches) {
    closeMenu(false);
  } else {
    menuElements.forEach((el) => el.classList.remove("duration-200"));
  }
});