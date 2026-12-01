/* ==========================================================================
   js/modules/faq.js
   PREGUNTAS FRECUENTES (acordeón)

   Al tocar una pregunta se abre su respuesta y se cierran las demás.
   La animación de abrir/cerrar la hace el CSS (ver css/sections/faq.css).
   ========================================================================== */

function iniciarFaq() {
  const items = document.querySelectorAll(".faq__item");

  items.forEach(function (item) {
    const pregunta = item.querySelector(".faq__q");

    pregunta.addEventListener("click", function () {
      const estabaAbierta = item.classList.contains("is-open");
      items.forEach(cerrarItem);        // primero cerramos todas
      if (!estabaAbierta) abrirItem(item); // y abrimos la tocada (si estaba cerrada)
    });
  });
}

function abrirItem(item) {
  item.classList.add("is-open");
  item.querySelector(".faq__q").setAttribute("aria-expanded", "true"); // para lectores de pantalla
  item.querySelector(".faq__a").inert = false;
}

function cerrarItem(item) {
  item.classList.remove("is-open");
  item.querySelector(".faq__q").setAttribute("aria-expanded", "false");
  item.querySelector(".faq__a").inert = true; // la respuesta cerrada no se puede enfocar con Tab
}
