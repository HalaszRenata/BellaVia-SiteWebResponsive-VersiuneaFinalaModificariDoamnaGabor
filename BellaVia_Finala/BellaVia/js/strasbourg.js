let adults = 1;
let kids = 0;
const basePrice = 1450;
function calculatePrice(){
  let adultPrice = basePrice * Math.pow(0.95, adults - 1);
  let kidPrice = adultPrice * 0.9;
  let total = adults * adultPrice + kids * kidPrice;
  document.getElementById("price").innerText =
    Math.round(total).toLocaleString("ro-RO");
}
function changeAdults(val){
  adults = Math.max(1, adults + val);
  document.getElementById("adults").innerText = adults;
  calculatePrice();
}
function changeKids(val){
  kids = Math.max(0, kids + val);
  document.getElementById("kids").innerText = kids;
  calculatePrice();
}
calculatePrice();

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("mobileNav");
const overlay = document.getElementById("menuOverlay");
hamburger.addEventListener("click", () => {
  hamburger.classList.toggle("active");
  nav.classList.toggle("active");
  overlay.classList.toggle("active");
});
overlay.addEventListener("click", () => {
  hamburger.classList.remove("active");
  nav.classList.remove("active");
  overlay.classList.remove("active");
});
document.querySelectorAll("#mobileNav a").forEach(link => {
  link.addEventListener("click", () => {
    hamburger.classList.remove("active");
    nav.classList.remove("active");
    overlay.classList.remove("active");
  });
});