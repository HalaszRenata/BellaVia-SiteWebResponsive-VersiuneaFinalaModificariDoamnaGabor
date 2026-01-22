let adults = 1 ;
let kids = 0;
const priceAdult = 6200;
const priceKid = priceAdult * 0.9;
function updatePrice(){
  const total = adults * priceAdult + kids * priceKid;
  document.getElementById("price").textContent =
    total.toLocaleString("ro-RO");
}
function changeAdults(v){
  adults = Math.max(1, adults + v);
  document.getElementById("adults").textContent = adults;
  updatePrice();
}
function changeKids(v){
  kids = Math.max(0, kids + v);
  document.getElementById("kids").textContent = kids;
  updatePrice();
}
updatePrice();