/* ==========================================================================
   js/modules/pricing.js
   CARDS DE PRECIOS

   Arma las cards de los tres apartados de precios desde js/data/packs.js:
   - #packsGrid      → PACKS            (crearCardPack)
   - #webGrid        → PLANES_WEB       (crearCardWeb)
   - #marketingGrid  → PLANES_MARKETING (crearCardPack)

   En compu, las cards se inclinan un poco y tienen un brillo que sigue
   al cursor (variables CSS --mx y --my).
   ========================================================================== */

/**
 * Devuelve el HTML de una card de pack (packs completos y marketing).
 * @param {object} pack      un elemento de PACKS o PLANES_MARKETING
 * @param {string} mensaje   texto que se abre en WhatsApp al tocar el botón
 * @param {string} palabra   "pack" o "plan" (para el texto del botón)
 */
function crearCardPack(pack, mensaje, palabra) {
  palabra = palabra || "pack";

  // Cada ítem de la lista "features" se convierte en un <li> con un check.
  const listaIncluye = pack.features
    .map(function (item) {
      return `<li>${ICONOS.check}<span>${item}</span></li>`;
    })
    .join("");

  // Partes que solo aparecen en algunos packs.
  const cartelDestacado = pack.featured ? '<span class="badge badge--naranja pack__star">⭐ El más elegido</span>' : "";
  const bonus = pack.bonus ? `<p class="pack__bonus">🎁 <b>${pack.bonus}</b></p>` : "";
  const claseCard = pack.featured ? "pack pack--featured" : "pack";
  const claseBoton = pack.featured ? "btn btn--primary btn--block" : "btn btn--ghost btn--block";

  return `
    <article class="${claseCard}">
      ${cartelDestacado}
      <h3 class="pack__name">${pack.name}</h3>
      <p class="pack__tagline">${pack.tagline}</p>
      <p class="pack__price">
        <span class="pack__amount">${pack.price}</span>
        <span class="pack__period">${pack.period}</span>
      </p>
      <p class="pack__extra">${pack.extra}</p>
      <ul class="pack__list">${listaIncluye}</ul>
      ${bonus}
      <a class="${claseBoton}" href="${waLink(mensaje)}" target="_blank" rel="noopener">
        ${ICONOS.whatsapp}<span class="js-roll">Quiero el ${palabra} ${pack.name}</span>
      </a>
    </article>`;
}

/**
 * Devuelve el HTML de una card de página web (estilo: cartel arriba,
 * precio tachado, descuento y recuadro "¿Para quién es?").
 * El color de cada card lo pone el CSS según la clase plan--azul, plan--verde, etc.
 */
function crearCardWeb(plan) {
  const BENEFICIOS_VISIBLES = 3; // cuántos se ven antes de "Ver más detalles"
  const precioViejo = plan.oldPrice ? `<s class="plan__old">${plan.oldPrice}</s>` : "";
  const mensaje = "Hola! Me interesa el " + plan.name + " de página web";

  // Convierte una lista de textos en <li> con tilde.
  function armarLista(items) {
    return items
      .map(function (item) {
        return `<li>${ICONOS.check}<span>${item}</span></li>`;
      })
      .join("");
  }

  // Los primeros beneficios se ven siempre; el resto (y "¿Para quién es?")
  // va en un desplegable. <details> y <summary> son etiquetas de HTML que ya
  // abren y cierran solas, sin JavaScript.
  const visibles = plan.features.slice(0, BENEFICIOS_VISIBLES);
  const ocultos = plan.features.slice(BENEFICIOS_VISIBLES);
  const verMas = `
    <details class="plan__mas">
      <summary>Ver más detalles</summary>
      <ul class="plan__list">${armarLista(ocultos)}</ul>
      <div class="plan__who">
        <b>¿Para quién es?</b>
        <p>${plan.forWho}</p>
      </div>
    </details>`;

  // Recuadros opcionales.
  const incluye = plan.incluye ? `<p class="plan__incluye">${plan.incluye}</p>` : "";
  const destacado = plan.destacado
    ? `<div class="plan__destacado"><b>${plan.destacado.titulo}</b><p>${plan.destacado.texto}</p></div>`
    : "";

  return `
    <article class="plan plan--${plan.color}">
      <span class="plan__label">${plan.label}</span>
      <div class="plan__top">
        <h3 class="plan__name">${plan.name}</h3>
        <span class="plan__type">${plan.type}</span>
      </div>
      ${precioViejo}
      <p class="plan__price">${plan.price}<small>${plan.period}</small></p>
      <div class="plan__tags">
        <span class="plan__off">${plan.off}</span>
        <p class="plan__subtitle">${plan.subtitle}</p>
      </div>
      <div class="plan__beneficios">
        ${incluye}
        ${destacado}
        <ul class="plan__list">${armarLista(visibles)}</ul>
        ${verMas}
      </div>
      <a class="plan__btn" href="${waLink(mensaje)}" target="_blank" rel="noopener">
        ${ICONOS.whatsapp}<span class="js-roll">Quiero este plan</span>
      </a>
    </article>`;
}

// Mete las cards en su grilla. Cada card va dentro de un <div data-reveal>
// para que aparezca con el scroll.
function llenarGrilla(idGrilla, htmlDeCadaCard) {
  const grilla = document.getElementById(idGrilla);
  grilla.innerHTML = htmlDeCadaCard
    .map(function (html) {
      return `<div data-reveal>${html}</div>`;
    })
    .join("");
  grilla.querySelectorAll(".pack, .plan").forEach(agregarInclinacion);
}

function iniciarPacks() {
  llenarGrilla("packsGrid", PACKS.map(function (pack) {
    return crearCardPack(pack, mensajePack(pack.name), "pack");
  }));

  llenarGrilla("webGrid", PLANES_WEB.map(crearCardWeb));

  llenarGrilla("marketingGrid", PLANES_MARKETING.map(function (plan) {
    return crearCardPack(plan, "Hola! Me interesa el plan " + plan.name + " de marketing", "plan");
  }));
}

// Inclina la card hacia donde está el mouse (solo en compu).
function agregarInclinacion(card) {
  if (!hayMouse() || !hayAnimaciones()) return;
  const GRADOS_MAXIMOS = 6;

  card.addEventListener("mousemove", function (evento) {
    const caja = card.getBoundingClientRect();
    // x e y van de 0 (borde izquierdo/arriba) a 1 (borde derecho/abajo).
    const x = (evento.clientX - caja.left) / caja.width;
    const y = (evento.clientY - caja.top) / caja.height;

    card.style.setProperty("--mx", x * 100 + "%"); // posición del brillo
    card.style.setProperty("--my", y * 100 + "%");
    card.style.transform =
      `perspective(1000px) rotateX(${(0.5 - y) * GRADOS_MAXIMOS}deg) rotateY(${(x - 0.5) * GRADOS_MAXIMOS}deg) translateY(-4px)`;
  });

  // Al salir el mouse, vuelve a quedar derecha.
  card.addEventListener("mouseleave", function () {
    card.style.transform = "";
  });
}
