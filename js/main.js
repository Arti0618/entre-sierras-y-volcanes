// ===================== AÑO EN EL PIE =====================
document.getElementById("year").textContent = new Date().getFullYear();

// ===================== MENÚ MÓVIL =====================
const navToggle = document.getElementById("navToggle");
const navMenu = document.getElementById("navMenu");

navToggle.addEventListener("click", () => {
  const open = navMenu.classList.toggle("open");
  navToggle.classList.toggle("active", open);
  navToggle.setAttribute("aria-expanded", String(open));
});

// Cerrar el menú al elegir una opción
navMenu.querySelectorAll("a").forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  });
});

// ===================== BOTÓN "VOLVER ARRIBA" =====================
const toTop = document.getElementById("toTop");

window.addEventListener("scroll", () => {
  toTop.classList.toggle("visible", window.scrollY > 400);
});

toTop.addEventListener("click", () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
});

// ===================== RESALTADO DEL MENÚ ACTIVO =====================
const secciones = document.querySelectorAll("main section[id]");

const resaltarMenu = () => {
  let actual = "";
  secciones.forEach((seccion) => {
    if (window.scrollY >= seccion.offsetTop - 120) {
      actual = seccion.id;
    }
  });

  document.querySelectorAll(".nav a").forEach((link) => {
    const coincide = link.getAttribute("href") === "#" + actual;
    link.style.color = coincide ? "var(--color-primary)" : "";
    link.style.borderBottomColor = coincide ? "var(--color-accent)" : "";
  });
};

window.addEventListener("scroll", resaltarMenu);
