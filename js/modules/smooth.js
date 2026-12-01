/* ==========================================================================
   js/modules/smooth.js
   SCROLL SUAVE con la librería Lenis.

   También hace que los links internos (href="#seccion") bajen suave hasta
   la sección. Si Lenis no cargó, o la persona pidió menos movimiento, se
   usa el scroll normal del navegador.
   ========================================================================== */

let lenis = null; // acá guardamos Lenis para poder frenarlo y moverlo después

function iniciarScrollSuave() {
  if (typeof Lenis !== "undefined" && hayAnimaciones()) {
    lenis = new Lenis({ duration: 1.15 });

    // Conectamos Lenis con GSAP para que las animaciones de scroll vayan sincronizadas.
    lenis.on("scroll", ScrollTrigger.update);
    gsap.ticker.add(function (tiempo) {
      lenis.raf(tiempo * 1000);
    });
    gsap.ticker.lagSmoothing(0);
  }

  // Links internos: <a href="#packs">, <a href="#faq">, etc.
  document.querySelectorAll('a[href^="#"]').forEach(function (link) {
    link.addEventListener("click", function (evento) {
      const destino = document.querySelector(link.getAttribute("href"));
      if (!destino) return;
      evento.preventDefault();
      irA(destino);
    });
  });
}

// Baja (o sube) hasta un elemento.
function irA(destino) {
  if (lenis) {
    lenis.scrollTo(destino, { duration: 1.4, force: true });
  } else {
    destino.scrollIntoView({ behavior: "smooth" });
  }
}

// Frenar / reanudar el scroll (cuando se abre el menú o una ventana).
function frenarScroll() {
  if (lenis) lenis.stop();
  document.documentElement.style.overflow = "hidden";
}

function reanudarScroll() {
  if (lenis) lenis.start();
  document.documentElement.style.overflow = "";
}
