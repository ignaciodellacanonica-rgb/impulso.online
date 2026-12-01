/* ==========================================================================
   js/modules/modal.js
   VENTANA EMERGENTE (modal) para los proyectos y LIGHTBOX para los
   certificados. Es una sola ventana que cambia su contenido.

   Se cierra con la X, con la tecla Escape o tocando afuera.
   ========================================================================== */

const modal = document.getElementById("modal");
const modalContenido = modal.querySelector(".modal__content");
let elementoQueLoAbrio = null; // para devolverle el foco al cerrar (accesibilidad)

/**
 * Abre la ventana con el HTML que le pasemos.
 * @param {string} html            contenido a mostrar
 * @param {boolean} esLightbox     true = versión simple para mostrar una imagen grande
 */
function abrirModal(html, esLightbox) {
  elementoQueLoAbrio = document.activeElement;
  modalContenido.innerHTML = html;
  modal.classList.toggle("modal--lightbox", esLightbox === true);

  modal.hidden = false;
  // Esperamos un instante para que la animación de entrada del CSS se vea.
  setTimeout(function () {
    modal.classList.add("is-open");
    modal.querySelector(".modal__close").focus();
  }, 20);

  frenarScroll();
}

function cerrarModal() {
  modal.classList.remove("is-open");
  reanudarScroll();
  // Esperamos que termine la animación de salida (0,4 s) antes de ocultarlo.
  setTimeout(function () {
    modal.hidden = true;
    modalContenido.innerHTML = "";
  }, 400);
  if (elementoQueLoAbrio) elementoQueLoAbrio.focus();
}

function iniciarModal() {
  // Click en la X o en el fondo oscuro (los dos tienen el atributo data-close).
  modal.addEventListener("click", function (evento) {
    if (evento.target.closest("[data-close]")) cerrarModal();
  });

  // Tecla Escape.
  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && modal.classList.contains("is-open")) cerrarModal();
  });
}
