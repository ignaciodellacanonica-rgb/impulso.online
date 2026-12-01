/* ==========================================================================
   js/modules/reveal.js
   APARICIÓN AL HACER SCROLL

   Los elementos con el atributo data-reveal aparecen subiendo y con
   fundido (fade) cuando entran en pantalla. Si entran varios juntos,
   aparecen uno detrás del otro.

   El estado inicial (invisibles y 40 px más abajo) está en
   css/animations.css y solo se aplica si hay animaciones.
   ========================================================================== */

function iniciarReveal() {
  if (!hayAnimaciones()) return;

  // ScrollTrigger.batch agrupa los elementos que entran en pantalla al mismo tiempo.
  ScrollTrigger.batch("[data-reveal]", {
    start: "top 90%", // cuando la parte de arriba del elemento llega al 90% de la pantalla
    once: true,       // se anima una sola vez
    onEnter: function (elementos) {
      gsap.to(elementos, { opacity: 1, y: 0, duration: 0.9, ease: "power3.out", stagger: 0.12 });
    },
  });
}
