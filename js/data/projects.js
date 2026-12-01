/* ==========================================================================
   js/data/projects.js
   LISTA DE TRABAJOS

   Las cards de la sección "Trabajos" se arman desde esta lista (lo hace
   js/modules/works.js). Para agregar un trabajo, reemplazá uno de los
   lugares libres ("empty") por una copia del proyecto de Einar con tus
   datos. No hace falta tocar el HTML.

   Campos de un proyecto real (type: "real"):
   - name / category      → nombre y rubro
   - url                  → link a la web en vivo
   - desktop / mobile     → capturas de la página completa
   - challenge / solution → textos que se ven al abrir el proyecto
   - services             → etiquetas (Web, Redes, Meta Ads...)
   ========================================================================== */

const PROJECTS = [
  {
    type: "real",
    name: "Einar Cocina",
    category: "Emprendimiento gastronómico",
    url: "https://einarcocina.pages.dev/",
    // Capturas de la página completa (si cambia la web, volvé a sacarlas y reemplazá estos archivos)
    desktop: "assets/img/works/einar-desktop.jpg",
    mobile: "assets/img/works/einar-mobile.jpg",
    challenge:
      "Einar Cocina vende viandas caseras y una línea de pizzas sin gluten. Necesitaba mostrar su menú y recibir pedidos sin responder las mismas preguntas todo el día.",
    solution:
      "Diseñamos su página web con el menú y un botón directo a WhatsApp, creamos contenido para Instagram con IA y armamos campañas en Meta Ads que llevan a los clientes directo a WhatsApp.",
    services: ["Web", "Redes", "Meta Ads"],
  },

  {
    type: "real",
    name: "María Cecilia Dupont",
    category: "Terapeuta holística",
    url: "https://mariaceciliadupont.pages.dev/",
    // Capturas armadas desde "Landing Cecilia Dupont/capturas" (escritorio 1280 y móvil 375)
    desktop: "assets/img/works/dupont-desktop.jpg",
    mobile: "assets/img/works/dupont-mobile.jpg",
    challenge:
      "Cecilia hace constelaciones familiares y Sanación Mariana, online y en Núñez (CABA). La gente la descubría por Instagram, pero no había un lugar claro para conocer sus sesiones, leer testimonios y escribirle.",
    solution:
      "Diseñamos una landing de una sola página que explica cada servicio, muestra su proceso, sus encuentros grupales y testimonios reales, con preguntas frecuentes y un formulario que lleva directo a su WhatsApp.",
    services: ["Landing page", "WhatsApp", "Diseño"],
  },

  // Lugares libres: muestran "Tu negocio puede estar acá" y abren WhatsApp.
  { type: "empty", name: "Tu negocio", category: "Próximo proyecto" },
  { type: "empty", name: "Tu negocio", category: "Próximo proyecto" },
];
