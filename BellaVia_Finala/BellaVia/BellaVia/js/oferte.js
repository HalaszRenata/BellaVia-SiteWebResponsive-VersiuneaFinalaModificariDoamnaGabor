(() => {
  const carousel = document.getElementById("offersCarousel");
  const track = carousel.querySelector(".carousel-track");
  let isDragging = false;
  let startX = 0;
  let currentX = 0;
  let prevX = 0;
  const GAP = 30;
  function duplicateCards() {
    const cards = [...track.children];
    cards.forEach(card => track.appendChild(card.cloneNode(true)));
    cards.forEach(card => track.appendChild(card.cloneNode(true)));
  }
  function cardWidth() {
    return track.querySelector(".offer-card").offsetWidth + GAP;
  }
  function setX(x) {
    track.style.transform = `translateX(${x}px)`;
  }
  function down(e) {
    isDragging = true;
    startX = e.clientX;
    track.style.transition = "none";
  }
  function move(e) {
    if (!isDragging) return;
    const sensitivity = 2.8;
    currentX = prevX + (e.clientX - startX) * sensitivity;
    setX(currentX);
    const limit = track.scrollWidth / 3;
    if (currentX > 0) {
      currentX = -limit;
      prevX = currentX;
      setX(currentX);
    }
    if (Math.abs(currentX) > limit * 2) {
      currentX = -limit;
      prevX = currentX;
      setX(currentX);
    }
  }
  function up() {
    if (!isDragging) return;
    isDragging = false;
    const snap = cardWidth();
    currentX = Math.round(currentX / snap) * snap;
    prevX = currentX;
    track.style.transition = "transform .35s ease";
    setX(currentX);
  }
  carousel.addEventListener("pointerdown", down);
  carousel.addEventListener("pointermove", move);
  carousel.addEventListener("pointerup", up);
  carousel.addEventListener("pointerleave", up);
  duplicateCards();
  requestAnimationFrame(() => {
    const startOffset = -(track.scrollWidth / 3);
    currentX = startOffset;
    prevX = startOffset;
    setX(startOffset);
  });
})();

const hamburger = document.getElementById("hamburger");
const nav = document.getElementById("mobileNav");
const overlay = document.getElementById("menuOverlay");
hamburger.addEventListener("click", () => {
  nav.classList.toggle("active");
  overlay.classList.toggle("active");
});
overlay.addEventListener("click", () => {
  nav.classList.remove("active");
  overlay.classList.remove("active");
});
document.querySelectorAll("#mobileNav a").forEach(link => {
  link.addEventListener("click", () => {
    nav.classList.remove("active");
    overlay.classList.remove("active");
  });
});