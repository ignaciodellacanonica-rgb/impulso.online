/* ==========================================================================
   js/data/packs.js
   PACKS Y PRECIOS

   Hay TRES listas, una por cada apartado de precios de la web:
   1. PACKS            → "Packs completos": combinan un plan de web con uno
                         de redes.
   2. PLANES_WEB       → "Solo la web" (4 planes).
   3. PLANES_MARKETING → "Redes y publicidad" (3 planes).

   Para cambiar un precio, editalo acá y listo: las cards se arman solas.
   ========================================================================== */

/* --------------------------------------------------------------------------
   1. PACKS COMPLETOS (web + redes)
   Campos:
   - id        → nombre interno del pack (no se ve en la web)
   - name      → nombre (en la card se ve en mayúsculas por CSS)
   - tagline   → frase corta
   - price     → precio principal
   - period    → "pago único", "/mes", etc.
   - extra     → línea chica debajo del precio (puede quedar vacía: "")
   - features  → lista de lo que incluye
   - bonus     → beneficio destacado (puede quedar vacío: "")
   - featured  → true = card destacada con el cartel "⭐ El más elegido"
   -------------------------------------------------------------------------- */
const PACKS = [
  {
    // Gestión mensual (web) + Publicidad (redes)
    id: "presencia",
    name: "Presencia",
    tagline: "Web mensual + publicidad",
    price: "$50.000",
    period: "/mes",
    extra: "+ inversión en anuncios",
    features: [
      "Web con gestión mensual (diseño, hosting y cambios)",
      "5 posteos/reels por mes",
      "Campañas en Meta Ads armadas y subidas por mí",
      "Contenido para cada anuncio",
      "Reporte mensual de resultados",
    ],
    bonus: "",
    featured: false,
  },
  {
    // Plan Ventas (web) + Redes
    id: "impulso",
    name: "Impulso",
    tagline: "Tu web o tienda + redes activas",
    price: "$120.000",
    period: "/mes",
    extra: "+ inversión en anuncios",
    features: [
      "Web o tienda online, a elección",
      "WhatsApp Business automatizado",
      "15 posteos/reels por mes",
      "Historias día por medio",
      "Campañas en Meta Ads incluidas",
      "Respuesta de comentarios",
      "Reporte mensual de resultados",
    ],
    bonus: "",
    featured: false,
  },
  {
    // Plan con Panel (web) + Full (redes) + extras
    id: "ventas",
    name: "Community Manager",
    tagline: "Lo mejor de web y redes, todo resuelto",
    price: "$250.000",
    period: "/mes",
    extra: "+ inversión en anuncios",
    features: [
      "Web con panel o tienda online, a elección",
      "30 posteos/reels + historias diarias",
      "Meta Ads + plan de acción",
      "Reporte semanal de resultados",
      "Análisis de métricas y ajustes cada semana",
      "Respuesta a tus clientes",
    ],
    bonus: "",
    featured: true,
  },
];

/* --------------------------------------------------------------------------
   2. SOLO LA WEB
   Campos:
   - name      → nombre del plan
   - color     → color de la card: "azul", "verde", "violeta" o "indigo"
   - label     → cartelito de arriba de la card
   - type      → "pago único" o "mensual"
   - oldPrice  → precio tachado (dejalo "" si no hay)
   - price     → precio final
   - period    → "/mes" o "" (vacío)
   - off       → etiqueta de descuento (ej. "50% OFF")
   - subtitle  → frase corta en color
   - incluye   → recuadro de arriba de la lista (ej. "Incluye todo el Plan Básico +").
                 Dejalo "" si no va.
   - destacado → recuadro con lo más importante del plan (título + texto).
                 Dejalo null si no va.
   - features  → lista de beneficios. Se ven los primeros 3; el resto queda
                 dentro de "Ver más detalles" (así la card no se alarga).
   - forWho    → texto de "¿Para quién es?" (también dentro de "Ver más detalles")
   -------------------------------------------------------------------------- */
const PLANES_WEB = [
  {
    name: "Plan Básico",
    color: "azul",
    label: "Presencia profesional",
    type: "pago único",
    oldPrice: "$80.000",
    price: "$40.000",
    period: "",
    off: "50% OFF",
    subtitle: "Tu negocio en internet",
    incluye: "",
    destacado: null,
    features: [
      "Diseño a medida para celular, tablet y compu",
      "Secciones de servicios, quiénes somos y trabajos",
      "Botón directo a WhatsApp y links a tus redes",
      "Formulario de contacto y mapa con tu ubicación",
      "Galería de fotos de tus productos o trabajos",
      "SEO básico: preparada para que Google la encuentre",
      "Hosting + sitio seguro (https)",
    ],
    forWho: "Profesionales y servicios que quieren mostrar quiénes son y recibir consultas.",
  },
  {
    name: "Plan Ventas",
    color: "verde",
    label: "Vendé tus productos",
    type: "pago único",
    oldPrice: "$160.000",
    price: "$80.000",
    period: "",
    off: "50% OFF",
    subtitle: "Tu tienda online",
    incluye: "Incluye todo el Plan Básico +",
    destacado: null,
    features: [
      "Catálogo con foto y ficha de cada producto",
      "Carrito de compras para tus clientes",
      "El pedido llega armado a tu WhatsApp",
      "Cobro por Mercado Pago o transferencia (CBU/alias)",
      "Página individual con el detalle de cada producto",
      "Botones de compra directa y ofertas destacadas",
    ],
    forWho: "Negocios que venden productos y quieren que el cliente compre solo.",
  },
  {
    name: "Plan con Panel",
    color: "violeta",
    label: "Tu web en tus manos",
    type: "pago único",
    oldPrice: "$340.000",
    price: "$170.000",
    period: "",
    off: "50% OFF",
    subtitle: "La manejás vos",
    incluye: "Incluye Básico + Ventas +",
    destacado: {
      titulo: "🔒 Panel de administración privado",
      texto: "Entrás con usuario y contraseña.",
    },
    features: [
      "Cargá, editá y eliminá tus productos",
      "Cambiá precios y stock al instante",
      "Creá ofertas, descuentos y productos destacados",
      "Subí fotos desde el celular o la compu",
      "Manejá todo el contenido de la web en pocos clics",
      "No necesitás saber programar",
    ],
    forWho: "Negocios que quieren actualizar su web por su cuenta, cuando quieran.",
  },
  {
    name: "Gestión mensual",
    color: "indigo",
    label: "$0 costo de creación",
    type: "mensual",
    oldPrice: "",
    price: "$20.000",
    period: "/mes",
    off: "$0 de creación",
    subtitle: "Diseñamos y mantenemos tu web",
    incluye: "",
    destacado: {
      titulo: "No pagás la creación de la web",
      texto: "La diseñamos, la publicamos y la mantenemos al día.",
    },
    features: [
      "Diseño y creación de tu web o tienda online",
      "Catálogo de productos o servicios con carrito",
      "Cobro por Mercado Pago o transferencia",
      "Cargamos productos, fotos, precios y descripciones",
      "Actualizamos precios y promociones",
      "Sumamos o sacamos productos cuando lo necesites",
      "Cambios ilimitados durante el mes",
    ],
    forWho: "Comercios que cambian precios o promos seguido y prefieren que nos ocupemos nosotros.",
  },
];

/* --------------------------------------------------------------------------
   3. REDES Y PUBLICIDAD (mismos campos que PACKS, sin "id")
   -------------------------------------------------------------------------- */
const PLANES_MARKETING = [
  {
    name: "Publicidad",
    tagline: "Campañas que traen clientes",
    price: "$35.000",
    period: "/mes",
    extra: "+ inversión en anuncios",
    features: [
      "5 posteos/reels por mes",
      "Armo y subo tus campañas en Meta Ads",
      "Creo el contenido de cada anuncio",
      "Seguimiento y optimización",
      "Reporte mensual de resultados",
    ],
    bonus: "",
    featured: false,
  },
  {
    name: "Redes",
    tagline: "Tus redes, siempre activas",
    price: "$85.000",
    period: "/mes",
    extra: "+ inversión en anuncios",
    features: [
      "15 posteos/reels por mes",
      "Historias día por medio",
      "Campañas en Meta Ads incluidas",
      "Calendario de contenido mensual",
      "Respuesta de comentarios",
      "Reporte mensual de resultados",
    ],
    bonus: "",
    featured: false,
  },
  {
    name: "Full",
    tagline: "Todo resuelto, todos los días",
    price: "$160.000",
    period: "/mes",
    extra: "+ inversión en anuncios",
    features: [
      "Todo lo de Publicidad y Redes",
      "30 posteos/reels por mes (uno por día)",
      "Historias diarias",
      "Plan de acción personalizado",
      "Reporte mensual de resultados",
    ],
    bonus: "",
    featured: true,
  },
];
