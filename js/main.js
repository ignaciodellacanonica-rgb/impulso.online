/* ==========================================================================
   js/main.js
   PUNTO DE PARTIDA: arranca todo en orden.

   Los demás archivos solo DEFINEN funciones (iniciarTrabajos, iniciarQuiz...).
   Este archivo es el que las LLAMA. Se carga último en index.html, así
   cuando corre ya existen todas las funciones y todo el HTML.
   ========================================================================== */

// La clase "motion" en <html> le avisa al CSS que hay animaciones
// (sin ella, nada arranca escondido; ver css/animations.css).
if (hayAnimaciones()) {
  document.documentElement.classList.add("motion");
  gsap.registerPlugin(ScrollTrigger);
}

// 1) Contenido que se arma desde js/data/
iniciarWhatsApp();
iniciarRedes();
iniciarTrabajos();
iniciarPacks();
iniciarQuiz();

// 2) Partes interactivas
iniciarModal();
iniciarSobreMi();
iniciarFaq();
iniciarRolling();
iniciarCursor();
iniciarScrollSuave();
iniciarHeader();

// 3) Animaciones
iniciarSplit();   // va antes que el hero: parte su título en palabras
iniciarHero();
iniciarFondosDeCodigo();
iniciarReveal();
iniciarProceso();

// 4) Pantalla de carga → cuando termina, entra el hero
iniciarPreloader(function () {
  mostrarHero();
  // Recalcula las posiciones de las animaciones de scroll (ya cargó todo).
  if (hayAnimaciones()) ScrollTrigger.refresh();
});
