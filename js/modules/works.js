/* ==========================================================================
   js/modules/works.js
   SECCIÓN "TRABAJOS"

   Arma las cards desde js/data/projects.js:
   - Proyecto real: al pasar el mouse la captura baja; al tocarlo se abre
     una ventana con el detalle.
   - Lugar libre: al tocarlo abre WhatsApp ("quiero ser el próximo proyecto").
   ========================================================================== */

function iniciarTrabajos() {
  const grilla = document.getElementById("worksGrid");
  grilla.innerHTML = PROJECTS.map(crearCardTrabajo).join("");
  medirCapturas(grilla);

  grilla.querySelectorAll(".work[data-proyecto]").forEach(function (card) {
    const proyecto = PROJECTS[Number(card.dataset.proyecto)];

    // La clase is-scrolling hace que la captura baje (ver components.css).
    card.addEventListener("mouseenter", function () { card.classList.add("is-scrolling"); });
    card.addEventListener("mouseleave", function () { card.classList.remove("is-scrolling"); });

    card.addEventListener("click", function () {
      abrirProyecto(proyecto);
    });
  });
}

// HTML de una card. "indice" es la posición del proyecto en la lista.
function crearCardTrabajo(proyecto, indice) {
  const datos = `
    <div class="work__info">
      <div>
        <h3 class="work__name">${proyecto.name}</h3>
        <span class="work__cat">${proyecto.category}</span>
      </div>
      <span class="work__arrow" aria-hidden="true">${ICONOS.flecha}</span>
    </div>`;

  // Lugar libre → link directo a WhatsApp.
  if (proyecto.type === "empty") {
    return `
      <li data-reveal>
        <a class="work work--empty" href="${waLink(MENSAJE_PROXIMO_PROYECTO)}" target="_blank" rel="noopener"
           aria-label="Tu negocio puede estar acá: escribime por WhatsApp">
          <div class="work__media">${crearMockupVacio()}</div>
          ${datos}
        </a>
      </li>`;
  }

  // Proyecto real → botón que abre la ventana con el detalle.
  return `
    <li data-reveal>
      <button type="button" class="work" data-proyecto="${indice}" aria-label="Ver proyecto ${proyecto.name}">
        <div class="work__media">${crearMockup(proyecto.desktop, proyecto.mobile, proyecto.name)}</div>
        ${datos}
      </button>
    </li>`;
}

// Abre la ventana (modal) con el detalle del proyecto.
function abrirProyecto(proyecto) {
  // El botón "Ver web en vivo" solo funciona si el link empieza con http.
  const tieneLink = proyecto.url.startsWith("http");
  const botonWeb = tieneLink
    ? `<a class="btn btn--primary" href="${proyecto.url}" target="_blank" rel="noopener"><span class="js-roll">Ver web en vivo</span></a>`
    : `<span class="btn btn--primary" aria-disabled="true">Ver web en vivo (link próximamente)</span>`;

  const etiquetas = proyecto.services
    .map(function (servicio) {
      return `<span class="tag">${servicio}</span>`;
    })
    .join("");

  abrirModal(`
    <article class="project">
      <div class="project__mock is-looping">${crearMockup(proyecto.desktop, proyecto.mobile, proyecto.name)}</div>
      <div>
        <span class="project__cat">${proyecto.category}</span>
        <h2 class="project__name">${proyecto.name}</h2>
        <div class="tags">${etiquetas}</div>
        <div class="project__block"><h3>// el desafío</h3><p>${proyecto.challenge}</p></div>
        <div class="project__block"><h3>// qué hicimos</h3><p>${proyecto.solution}</p></div>
        <div class="project__actions">
          ${botonWeb}
          <a class="btn btn--ghost" href="${waLink(MENSAJE_AUDITORIA)}" target="_blank" rel="noopener">
            ${ICONOS.whatsapp}<span class="js-roll">Quiero algo así</span>
          </a>
        </div>
      </div>
    </article>`, false);

  // Ya con el contenido adentro: medimos las capturas y aplicamos el rolling text.
  medirCapturas(modal);
  iniciarRolling(modal);
}
