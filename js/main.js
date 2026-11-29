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

  // ---------- Pestañas de propuestas (por integrante) ----------
  const proposalTabsData = [
    {
      id: "xitlally",
      name: "Xitlally Suarez",
      role: "Presidenta",
      career: "Fitotecnia",
      photo: "assets/img/equipo/xitlally-suarez.jpg",
      alt: "Fotografía de Xitlally Suarez",
      proposals: [
        "Dedicar tiempo y esfuerzo a las actividades y necesidades de la asociación.",
        "Crear canales de comunicación para escuchar, atender y dar seguimiento a las necesidades de los estudiantes.",
        "Informar periódicamente sobre actividades, acuerdos, recursos y resultados de la mesa directiva.",
        "Gestionar el apoyo de autobuses para facilitar el regreso de nuestros estudiantes a casa durante los periodos vacacionales.",
      ],
    },
    {
      id: "gabriela",
      name: "Gabriela Cortes",
      role: "Secretaria General",
      career: "DICEA",
      photo: "assets/img/equipo/gabriela-cortes.jpg",
      alt: "Fotografía de Gabriela Cortes",
      listTitle: "Secretaría General",
      proposals: [
        "Escuchar y representar las necesidades e inquietudes de los estudiantes.",
        "Fomentar la unión y participación de la comunidad estudiantil.",
        "Fortalecer la comunicación entre la asociación y los estudiantes.",
        "Impulsar actividades académicas, culturales y sociales.",
        "Promover la identidad, cultura y tradiciones de Puebla.",
        "Trabajar con responsabilidad y compromiso.",
      ],
    },
    {
      id: "mauro",
      name: "Mauro Cervantes",
      role: "Vicepresidente",
      career: "DICEA",
      photo: "assets/img/equipo/mauro-cervantes.jpg",
      alt: "Fotografía de Mauro Cervantes",
      proposals: [
        "Representar a los estudiantes ante las autoridades.",
        "Canal directo y buzón de propuestas.",
        "Convenios y apoyos con instituciones.",
        "Seguimiento puntual a las demandas del estudiantado.",
      ],
    },
    {
      id: "frida",
      name: "Frida Olmos",
      role: "Secretaria Académica",
      career: "Fitotecnia",
      photo: "assets/img/equipo/frida-olmos.jpg",
      alt: "Fotografía de Frida Olmos",
      proposals: [
        "Asesorías y grupos de estudio por materia.",
        "Talleres de métodos de estudio y preparación de exámenes.",
        "Banco de apuntes y materiales compartidos.",
        "Charlas con egresados y especialistas.",
      ],
    },
    {
      id: "fabian",
      name: "Fabián Sánchez",
      role: "Secretario de Deportes",
      career: "Fitotecnia",
      photo: "assets/img/equipo/fabian-sanchez.jpg",
      alt: "Fotografía de Fabián Sánchez",
      listTitle: "Deportes",
      proposals: [
        "Fomentar la participación deportiva de los estudiantes poblanos.",
        "Organizar actividades que fortalezcan la convivencia entre compañeros.",
        "Impulsar el talento deportivo de nuestra comunidad.",
      ],
    },
    {
      id: "alejandra",
      name: "Alejandra Domínguez",
      role: "Secretaria de Cultura",
      career: "Preparatoria Agrícola",
      photo: "assets/img/equipo/alejandra-dominguez.jpg",
      alt: "Fotografía de Alejandra Domínguez",
      proposals: [
        "Festival cultural y noche de talentos.",
        "Talleres de danza, música y pintura.",
        "Concursos de fotografía y poesía.",
        "Salidas culturales y visitas guiadas.",
      ],
    },
    {
      id: "johana",
      name: "Johana Rojas",
      role: "Tesorera",
      career: "Zootecnia",
      photo: "assets/img/equipo/johana-rojas.jpg",
      alt: "Fotografía de Johana Rojas",
      listTitle: "Mis propuestas",
      proposals: [
        "Organización digital: Un registro actualizado para dar seguimiento a cada movimiento económico.",
        "Planeación de gastos: Prever los costos de las actividades para aprovechar mejor los recursos.",
        "Comprobación ordenada: Conservar los comprobantes y respaldos de cada gasto realizado.",
        "Balances por evento: Conocer los resultados económicos al finalizar cada actividad.",
        "Compras inteligentes: Comparar precios y opciones antes de realizar cualquier adquisición.",
      ],
    },
    {
      id: "david",
      name: "David Barrientos",
      role: "Secretario de Difusión y Medios",
      career: "Horticultura",
      photo: "assets/img/equipo/david-barrientos.jpg",
      alt: "Fotografía de David Barrientos",
      listTitle: "Difusión y Medios",
      proposals: [
        "Generar identidad",
        "Mejorar la difusión de sus actividades",
        "Fortalecer la comunicación de la comunidad",
        "Mantener informada a nuestra comunidad",
      ],
    },
  ];

  const proposalPanel = document.getElementById("proposalPanel");
  const proposalPanelContent = document.getElementById("proposalPanelContent");
  const proposalTabBtns = Array.from(
    document.querySelectorAll('.proposal-tabs [role="tab"]')
  );
  const tabBtnById = {};
  proposalTabBtns.forEach((btn) => {
    tabBtnById[btn.dataset.tab] = btn;
  });

  const renderProposalTab = (tabId) => {
    const tab = proposalTabsData.find((t) => t.id === tabId);
    if (!tab || !proposalPanelContent) return;

    proposalPanelContent.innerHTML = `
      <aside class="proposal-member">
        <div class="team-photo">
          <img src="${tab.photo}" alt="${tab.alt}" width="400" height="400">
        </div>
        <h3>${tab.name}</h3>
        <span class="role">${tab.role}</span>
        <p class="career">${tab.career}</p>
      </aside>
      <div class="proposal-list-wrap">
        <h3 class="proposal-list-title">${tab.listTitle || "Propuestas"}</h3>
        <ul class="proposal-list">
          ${tab.proposals.map((p) => `<li>${p}</li>`).join("")}
        </ul>
      </div>`;

    if (proposalPanel) {
      proposalPanel.setAttribute("aria-labelledby", "proposalTab-" + tab.id);
    }
  };

  proposalTabBtns.forEach((btn) => {
    btn.addEventListener("click", () => {
      proposalTabBtns.forEach((b) => {
        b.setAttribute("aria-selected", "false");
      });
      btn.setAttribute("aria-selected", "true");
      const tab = proposalTabsData.find((t) => t.id === btn.dataset.tab);
      if (tab) {
        btn.innerHTML =
          '<span class="tab-name">' + tab.name + "</span>" +
          '<span class="tab-role">' + tab.role + "</span>";
      }
      renderProposalTab(btn.dataset.tab);
    });
  });

  // Al hacer clic en una tarjeta del equipo se abre su pestaña de propuestas
  document.querySelectorAll(".team-card").forEach((card) => {
    card.querySelectorAll(".ig-btn").forEach((ig) => {
      ig.addEventListener("click", (e) => e.stopPropagation());
    });
    card.addEventListener("click", () => {
      const h3 = card.querySelector("h3");
      const name = h3 ? h3.textContent.trim() : "";
      const tab = proposalTabsData.find((t) => t.name === name);
      const btn = tab && tabBtnById[tab.id];
      if (btn) {
        btn.click();
      }
    });
  });

  if (proposalTabBtns.length) {
    proposalTabBtns.forEach((btn) => {
      const tab = proposalTabsData.find((t) => t.id === btn.dataset.tab);
      if (tab) {
        btn.innerHTML =
          '<span class="tab-name">' + tab.name + "</span>" +
          '<span class="tab-role">' + tab.role + "</span>";
      }
    });
    proposalTabBtns[0].setAttribute("aria-selected", "true");
    renderProposalTab(proposalTabBtns[0].dataset.tab);
  }
})();
