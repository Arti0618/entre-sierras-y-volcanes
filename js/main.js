// ============================================================
// ENTRE SIERRAS Y VOLCANES · AEEP-UACh 2026-2027
// Interacciones ligeras, sin dependencias externas.
// ============================================================

(function () {
  "use strict";

  const header = document.querySelector(".site-header");
  const navToggle = document.getElementById("navToggle");
  const navMenu = document.getElementById("navMenu");
  const toTop = document.getElementById("toTop");
  const yearEl = document.getElementById("year");

  // ---------- Año dinámico en el pie ----------
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // ---------- Menú móvil ----------
  const closeMenu = () => {
    navMenu.classList.remove("open");
    navToggle.classList.remove("active");
    navToggle.setAttribute("aria-expanded", "false");
  };

  if (navToggle && navMenu) {
    navToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("open");
      navToggle.classList.toggle("active", isOpen);
      navToggle.setAttribute("aria-expanded", String(isOpen));
    });

    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", closeMenu);
    });

    // Cerrar al hacer clic fuera del menú
    document.addEventListener("click", (event) => {
      if (!navMenu.contains(event.target) && !navToggle.contains(event.target)) {
        closeMenu();
      }
    });

    // Cerrar con la tecla Escape
    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape") {
        closeMenu();
      }
    });
  }

  // ---------- Navegación activa + botón "volver arriba" ----------
  const sections = Array.from(
    document.querySelectorAll("main [id]")
  ).filter((el) =>
    ["inicio", "equipo", "propuestas", "contacto"].includes(el.id)
  );

  const navLinks = Array.from(document.querySelectorAll(".nav a"));

  const updateOnScroll = () => {
    if (header) {
      header.classList.toggle("scrolled", window.scrollY > 10);
    }

    if (toTop) {
      toTop.classList.toggle("visible", window.scrollY > 480);
    }

    let current = "inicio";
    const offset = 140;

    sections.forEach((section) => {
      if (window.scrollY >= section.offsetTop - offset) {
        current = section.id;
      }
    });

    navLinks.forEach((link) => {
      link.classList.toggle(
        "active",
        link.getAttribute("href") === "#" + current
      );
    });
  };

  window.addEventListener("scroll", updateOnScroll, { passive: true });
  updateOnScroll();

  if (toTop) {
    toTop.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

  // ---------- Aparición suave de tarjetas ----------
  const revealElements = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: "0px 0px -40px 0px" }
    );

    revealElements.forEach((el, index) => {
      el.style.transitionDelay = (index % 4) * 70 + "ms";
      observer.observe(el);
    });
  } else {
    revealElements.forEach((el) => el.classList.add("is-visible"));
  }
})();
