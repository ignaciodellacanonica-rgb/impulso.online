/* ==========================================================================
   js/modules/header.js
   HEADER FIJO + MENÚ LATERAL CHICO

   - Cuando bajás, el header toma un fondo oscuro translúcido.
   - El botón redondo abre y cierra el menú.
   - El menú se cierra con Escape, tocando un link o tocando afuera.
   ========================================================================== */

function iniciarHeader() {
  const header = document.querySelector(".header");
  const boton = document.querySelector(".menu-btn");
  const menu = document.getElementById("menu");

  // Fondo del header al bajar más de 40 px.
  window.addEventListener("scroll", function () {
    header.classList.toggle("is-scrolled", window.scrollY > 40);
  });

  function abrirMenu() {
    menu.classList.add("is-open");
    menu.inert = false; // "inert" = no se puede tocar ni enfocar con el teclado
    boton.setAttribute("aria-expanded", "true");
    boton.setAttribute("aria-label", "Cerrar menú");
  }

  function cerrarMenu() {
    menu.classList.remove("is-open");
    menu.inert = true;
    boton.setAttribute("aria-expanded", "false");
    boton.setAttribute("aria-label", "Abrir menú");
  }

  function menuAbierto() {
    return menu.classList.contains("is-open");
  }

  boton.addEventListener("click", function () {
    if (menuAbierto()) cerrarMenu();
    else abrirMenu();
  });

  document.addEventListener("keydown", function (evento) {
    if (evento.key === "Escape" && menuAbierto()) cerrarMenu();
  });

  // Click afuera del menú (y afuera del botón) → se cierra.
  document.addEventListener("click", function (evento) {
    const clickAdentro = menu.contains(evento.target) || boton.contains(evento.target);
    if (menuAbierto() && !clickAdentro) cerrarMenu();
  });

  // Cada link del menú lo cierra (el scroll hasta la sección lo hace smooth.js).
  menu.querySelectorAll("a").forEach(function (link) {
    link.addEventListener("click", cerrarMenu);
  });
}
