document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  const fields = [
    { id: "nume", label: "Nume" },
    { id: "prenume", label: "Prenume" },
    { id: "email", label: "Email" },
    { id: "subiect", label: "Subiect" },
    { id: "mesaj", label: "Mesajul" }
  ];
  for (let field of fields) {
    const input = document.getElementById(field.id);
    if (!input.value.trim()) {
      alert(`Te rugăm să completezi câmpul: ${field.label}`);
      input.focus();
      return;
    }
  }
  alert("✅ Mesajul a fost trimis cu succes!\nVei primi un răspuns cât mai curând.");
  this.reset();
});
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



