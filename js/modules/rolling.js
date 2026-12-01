/* ==========================================================================
   js/modules/rolling.js
   EFECTO "ROLLING TEXT" en botones: al pasar el mouse el texto sube y
   aparece una copia desde abajo.

   Se aplica a todo elemento con la clase .js-roll. Lo convierte en:
     <span class="roll"><span class="roll__in" data-text="Texto">Texto</span></span>
   La copia de abajo la dibuja el CSS con ::after (ver components.css).
   ========================================================================== */

/**
 * @param {HTMLElement} [contenedor] dónde buscar (por defecto, toda la página)
 */
function iniciarRolling(contenedor) {
  const donde = contenedor || document;

  donde.querySelectorAll(".js-roll").forEach(function (elemento) {
    const texto = elemento.textContent.trim();
    elemento.innerHTML = `<span class="roll"><span class="roll__in" data-text="${texto}">${texto}</span></span>`;
    elemento.classList.remove("js-roll"); // así no se aplica dos veces
  });
}
