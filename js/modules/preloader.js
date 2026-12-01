/* ==========================================================================
   js/modules/preloader.js
   PANTALLA DE CARGA (~1,5 s)

   "Somos impulso.online" aparece letra por letra, la flecha naranja sube
   y la pantalla negra se desliza hacia arriba para mostrar el sitio.

   Recibe una función "alTerminar" que se ejecuta cuando el sitio ya se ve
   (la usamos para arrancar la animación del hero).

   Seguro: si algo falla, el CSS igual oculta el preloader a los 4 s
   (ver css/sections/preloader.css).
   ========================================================================== */

function iniciarPreloader(alTerminar) {
  const preloader = document.querySelector(".preloader");

  function sacarPreloader() {
    document.body.classList.remove("is-loading"); // vuelve a permitir el scroll
    preloader.remove();
    alTerminar();
  }

  // Sin animaciones: lo sacamos de una.
  if (!hayAnimaciones()) {
    sacarPreloader();
    return;
  }

  // 1) Partimos el texto en letras: cada una dentro de su propio <span>.
  const texto = preloader.querySelector(".preloader__text");
  const letras = texto.textContent.split("");
  const inicioNaranja = texto.textContent.indexOf(".online");
  texto.innerHTML = letras
    .map(function (letra, i) {
      const clase = i >= inicioNaranja ? "ch ch--hl" : "ch"; // ".online" va en naranja
      return `<span class="${clase}">${letra === " " ? "&nbsp;" : letra}</span>`;
    })
    .join("");

  // 2) Animación con una línea de tiempo de GSAP.
  //    El número del final de cada paso es el segundo en que empieza.
  const flecha = preloader.querySelector(".preloader__arrow");
  const animacion = gsap.timeline({ onComplete: sacarPreloader });

  animacion
    .from(flecha, { y: 40, opacity: 0, duration: 0.45, ease: "back.out(2)" }, 0)        // aparece la flecha
    .to(texto.children, { opacity: 1, y: 0, duration: 0.3, stagger: 0.028 }, 0.1)     // letra por letra
    .to(flecha, { y: -70, opacity: 0, duration: 0.45, ease: "power3.in" }, 0.95)       // la flecha sube
    .to(texto, { opacity: 0, duration: 0.3 }, 1)                                       // se apaga el texto
    .to(preloader, { yPercent: -100, duration: 0.65, ease: "power4.inOut" }, 1.1);     // la cortina sube
}
