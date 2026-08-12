const whatsappMessage =
  "Hola, quiero información para inscribirme al Curso de Análisis de Datos Desde Cero de $349 MXN.";
const whatsappUrl = `https://wa.me/525525734814?text=${encodeURIComponent(whatsappMessage)}`;

const captureItems = [
  {
    id: "dashboard-excel",
    title: "Dashboard de ventas en Excel",
    description:
      "Aprenderás a transformar una base de datos desorganizada en un dashboard que permita interpretar rápidamente el comportamiento de las ventas.",
    image: "public/images/curso/ejemplos/dashboard-excel.svg",
    technology: "Excel",
    skill: "Limpieza, KPIs, tabla dinámica, segmentadores y gráfica mensual.",
    featured: true,
    gallery: true,
  },
  {
    id: "consulta-sql",
    title: "Consultas SQL para responder preguntas empresariales",
    description:
      "No solamente aprenderás comandos. Aprenderás a utilizar SQL para responder preguntas reales utilizando bases de datos.",
    image: "public/images/curso/ejemplos/consulta-sql.svg",
    technology: "SQL",
    skill: "SELECT, GROUP BY, ORDER BY y lectura de resultados para decisiones.",
    featured: true,
    gallery: true,
  },
  {
    id: "dashboard-powerbi",
    title: "Dashboard profesional en Power BI",
    description:
      "Aprenderás a conectar información, transformarla con Power Query, crear relaciones y construir dashboards interactivos.",
    image: "public/images/curso/ejemplos/dashboard-powerbi.svg",
    technology: "Power BI",
    skill: "Modelo de datos, DAX, KPIs, visualizaciones y lectura ejecutiva.",
    featured: true,
    gallery: true,
  },
  {
    id: "python-pandas",
    title: "Análisis de datos con Python",
    description:
      "Aprenderás a cargar, limpiar, transformar, agrupar y analizar información utilizando Python y Pandas.",
    image: "public/images/curso/ejemplos/python-pandas.svg",
    technology: "Python + Pandas",
    skill: "Google Colab, pandas, importación de archivos, agrupaciones y tablas.",
    featured: true,
    gallery: true,
  },
  {
    id: "grafica-python",
    title: "Visualización de datos con Python",
    description:
      "Aprenderás a elegir la visualización adecuada y comunicar resultados de forma clara.",
    image: "public/images/curso/ejemplos/grafica-python.svg",
    technology: "Matplotlib",
    skill: "Gráficas profesionales, tendencias, comparativos y explicación visual.",
    featured: true,
    gallery: true,
  },
  {
    id: "proyecto-final",
    title: "Tu proyecto final para portafolio",
    description:
      "Aplicarás limpieza, estadística, SQL, Python, visualizaciones, Power BI, interpretación y recomendaciones sobre una base empresarial.",
    image: "public/images/curso/ejemplos/proyecto-final.svg",
    technology: "Proyecto final",
    skill: "Entregable integral para mostrar como parte de tu portafolio.",
    featured: true,
    gallery: true,
    highlight: true,
  },
  {
    id: "excel-tabla-dinamica",
    title: "Tabla dinámica en Excel",
    description: "Estructura preparada para capturas de tablas dinámicas, segmentadores y análisis por categoría.",
    image: "public/images/curso/ejemplos/excel-tabla-dinamica.svg",
    technology: "Excel",
    skill: "Resumen, filtros, totales y lectura rápida de datos.",
    gallery: true,
  },
  {
    id: "sql-resultados",
    title: "Resultados SQL",
    description: "Captura pensada para mostrar cómo una consulta se convierte en una tabla útil para tomar decisiones.",
    image: "public/images/curso/ejemplos/sql-resultados.svg",
    technology: "SQL",
    skill: "Agrupaciones, conteos, sumas y conclusiones por segmento.",
    gallery: true,
  },
  {
    id: "powerbi-powerquery",
    title: "Power Query",
    description: "Espacio visual para mostrar pasos de limpieza, transformación y preparación de datos en Power BI.",
    image: "public/images/curso/ejemplos/powerbi-powerquery.svg",
    technology: "Power BI",
    skill: "Transformación de datos antes de construir visualizaciones.",
    gallery: true,
  },
  {
    id: "python-graficas",
    title: "Gráficas con Python",
    description: "Ejemplo preparado para capturas de visualizaciones creadas con Python y Matplotlib.",
    image: "public/images/curso/ejemplos/python-graficas.svg",
    technology: "Python",
    skill: "Comunicación de tendencias y comparativos.",
    gallery: true,
  },
];

function refreshIcons() {
  if (window.lucide) {
    window.lucide.createIcons();
  }
}

function replaceIcon(target, iconName) {
  const icon = target.querySelector(".lucide, [data-lucide]");
  if (!icon) {
    return;
  }
  icon.outerHTML = `<i data-lucide="${iconName}" aria-hidden="true"></i>`;
  refreshIcons();
}

function buildCaptureCard(item, mode) {
  const card = document.createElement("article");
  card.className = `capture-card reveal${item.highlight && mode === "featured" ? " is-highlight" : ""}`;

  const media = document.createElement("div");
  media.className = "capture-media";

  const img = document.createElement("img");
  img.src = item.image;
  img.alt = item.title;
  img.loading = mode === "featured" && item.id === "dashboard-excel" ? "eager" : "lazy";

  const tag = document.createElement("span");
  tag.className = "capture-tag";
  tag.textContent = item.technology;

  media.append(img, tag);

  const body = document.createElement("div");
  body.className = "capture-body";

  const title = document.createElement("h3");
  title.textContent = item.title;

  const description = document.createElement("p");
  description.textContent = item.description;

  const skill = document.createElement("div");
  skill.className = "capture-skill";
  skill.innerHTML = '<i data-lucide="sparkles" aria-hidden="true"></i>';
  const skillText = document.createElement("span");
  skillText.textContent = item.skill;
  skill.append(skillText);

  const button = document.createElement("button");
  button.className = "capture-action";
  button.type = "button";
  button.dataset.lightbox = "";
  button.dataset.src = item.image;
  button.dataset.title = item.title;
  button.dataset.description = item.description;
  button.dataset.technology = item.technology;
  button.innerHTML = '<i data-lucide="maximize-2" aria-hidden="true"></i><span>Ver ejemplo</span>';

  body.append(title, description, skill, button);
  card.append(media, body);
  return card;
}

function renderCaptures() {
  document.querySelectorAll("[data-capture-list]").forEach((target) => {
    const mode = target.dataset.captureList;
    const items = captureItems.filter((item) => item[mode]);
    const fragment = document.createDocumentFragment();

    items.forEach((item) => {
      fragment.append(buildCaptureCard(item, mode));
    });

    target.replaceChildren(fragment);
  });
}

function initWhatsAppLinks() {
  document.querySelectorAll("[data-whatsapp]").forEach((link) => {
    link.setAttribute("href", whatsappUrl);
  });
}

function initHeader() {
  const header = document.querySelector("[data-header]");
  const toggle = document.querySelector("[data-nav-toggle]");
  const menu = document.querySelector("[data-nav-menu]");

  const updateHeader = () => {
    header?.classList.toggle("is-scrolled", window.scrollY > 8);
  };

  updateHeader();
  window.addEventListener("scroll", updateHeader, { passive: true });

  if (!toggle || !menu) {
    return;
  }

  toggle.addEventListener("click", () => {
    const isOpen = menu.classList.toggle("is-open");
    toggle.setAttribute("aria-expanded", String(isOpen));
    toggle.setAttribute("aria-label", isOpen ? "Cerrar menú" : "Abrir menú");
    replaceIcon(toggle, isOpen ? "x" : "menu");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      menu.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      toggle.setAttribute("aria-label", "Abrir menú");
      replaceIcon(toggle, "menu");
    });
  });
}

function initAccordions() {
  document.querySelectorAll(".accordion-trigger").forEach((trigger) => {
    trigger.addEventListener("click", () => {
      const isExpanded = trigger.getAttribute("aria-expanded") === "true";
      const panel = trigger.nextElementSibling;

      trigger.setAttribute("aria-expanded", String(!isExpanded));
      if (panel) {
        panel.hidden = isExpanded;
      }
    });
  });
}

function initLightbox() {
  const modal = document.querySelector("[data-lightbox-modal]");
  if (!modal) {
    return;
  }

  const image = modal.querySelector("[data-lightbox-image]");
  const title = modal.querySelector("[data-lightbox-title]");
  const description = modal.querySelector("[data-lightbox-description]");
  const technology = modal.querySelector("[data-lightbox-technology]");
  let lastFocusedElement = null;

  const close = () => {
    modal.classList.remove("is-open");
    modal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    if (image) {
      image.removeAttribute("src");
      image.removeAttribute("alt");
    }
    if (lastFocusedElement) {
      lastFocusedElement.focus();
    }
  };

  const open = (button) => {
    lastFocusedElement = button;
    const src = button.dataset.src;
    const itemTitle = button.dataset.title || "Ejemplo del curso";
    const itemDescription = button.dataset.description || "";
    const itemTechnology = button.dataset.technology || "";

    if (image) {
      image.src = src;
      image.alt = itemTitle;
    }
    if (title) {
      title.textContent = itemTitle;
    }
    if (description) {
      description.textContent = itemDescription;
    }
    if (technology) {
      technology.textContent = itemTechnology;
    }

    modal.classList.add("is-open");
    modal.setAttribute("aria-hidden", "false");
    document.body.classList.add("modal-open");
    modal.querySelector("[data-lightbox-close]")?.focus();
  };

  document.addEventListener("click", (event) => {
    const opener = event.target.closest("[data-lightbox]");
    if (opener) {
      open(opener);
      return;
    }

    if (event.target.closest("[data-lightbox-close]")) {
      close();
    }
  });

  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && modal.classList.contains("is-open")) {
      close();
    }
  });
}

function initRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.14 }
  );

  elements.forEach((element) => observer.observe(element));
}

document.addEventListener("DOMContentLoaded", () => {
  renderCaptures();
  initWhatsAppLinks();
  initHeader();
  initAccordions();
  initLightbox();
  initRevealAnimations();
  refreshIcons();
});
