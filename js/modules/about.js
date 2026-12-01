/* ==========================================================================
   js/modules/about.js
   "SOBRE MÍ": al tocar un certificado, se abre grande (lightbox).
   ========================================================================== */

function iniciarSobreMi() {
  document.querySelectorAll(".cert").forEach(function (boton) {
    boton.addEventListener("click", function () {
      const imagen = boton.querySelector("img");
      abrirModal(`<img src="${imagen.src}" alt="${imagen.alt}">`, true);
    });
  });
}
