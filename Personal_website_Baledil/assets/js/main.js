/*==================== MENU SHOW & HIDDEN ====================*/
const navMenu = document.getElementById("nav-menu"),
  navToggle = document.getElementById("nav-toggle"),
  navClose = document.getElementById("nav-close");

/*===== MENU SHOW =====*/
/* Validate if constant exists */
if (navToggle) {
  navToggle.addEventListener("click", () => {
    navMenu.classList.add("show-menu");
  });
}

/*===== MENU HIDE =====*/
/* Validate if constant exists */
if (navClose) {
  navClose.addEventListener("click", () => {
    navMenu.classList.remove("show-menu");
  });
}

/*==================== REMOVE MENU MOBILE ====================*/

/*==================== SCROLL SECTIONS ACTIVE LINK ====================*/

/*==================== ACCORDION ====================*/

/*==================== TESTIMONIALS ====================*/

var swiper = new Swiper(".testimonials-Swipper", {
  loop: true,
  speed: 1000,
  navigation: {
    nextEl: ".next-btn",
    preEl: ".prev-btn",
  },

  breakpoints: {
    640: {
      slidesPreview: 2,
      spaceBetween: 20,
    },
    768: {
      slidesPreview: 4,
      spaceBetween: 40,
    },
    1024: {
      slidesPreview: 2,
      spaceBetween: 20,
    },
  },
});

/*==================== DARK LIGHT THEME ====================*/

/*==================== PRICING MODAL ====================*/

/*==================== SCROLL REVEAL ANIMATION ====================*/
