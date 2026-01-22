/* ================= CAROUSEL ================= */
const slides = document.querySelectorAll(".slide");
const next = document.querySelector(".arrow.right");
const prev = document.querySelector(".arrow.left");
let index = 0;
function showSlide(newIndex) {
  slides[index].classList.remove("active");
  index = newIndex;
  slides[index].classList.add("active");
}
if (next && prev && slides.length > 0) {
  next.addEventListener("click", () => {
    showSlide((index + 1) % slides.length);
  });
  prev.addEventListener("click", () => {
    showSlide((index - 1 + slides.length) % slides.length);
  });
}
/* ================= HAMBURGER MENU ================= */
const hamburger = document.querySelector(".hamburger");
const nav = document.querySelector("nav");
const navLinks = document.querySelectorAll("nav a");
if (hamburger && nav) {
  // deschidere / închidere meniu
  hamburger.addEventListener("click", () => {
    nav.classList.toggle("active");
    hamburger.classList.toggle("open");
  });
  // închide meniul la click pe link
  navLinks.forEach(link => {
    link.addEventListener("click", () => {
      nav.classList.remove("active");
      hamburger.classList.remove("open");
    });
  });
}

/* =================AUTO SLIDE ================= */
setInterval(() => {
  if (slides.length > 0) {
    showSlide((index + 1) % slides.length);
  }
}, 15000);