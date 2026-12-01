/* ==========================================================================
   js/modules/process.js
   "CÓMO TRABAJO": la línea naranja se dibuja mientras scrolleás.

   En compu la línea es horizontal (crece a lo ancho: scaleX) y en celular
   es vertical (crece a lo alto: scaleY). Cada paso se pinta de naranja
   cuando la línea llega hasta él.
   ========================================================================== */

function iniciarProceso() {
  if (!hayAnimaciones()) return;

  const lineaTimeline = document.querySelector(".timeline");
  const relleno = document.querySelector(".timeline__fill");
  const pasos = document.querySelectorAll(".step");
  const esCompu = window.matchMedia("(min-width: 900px)").matches;
  const eje = esCompu ? "scaleX" : "scaleY";

  gsap.fromTo(relleno, { [eje]: 0 }, {
    [eje]: 1,
    ease: "none",
    scrollTrigger: {
      trigger: lineaTimeline,
      start: "top 75%",
      end: esCompu ? "top 30%" : "bottom 60%",
      scrub: 0.5,
      // progress va de 0 (línea vacía) a 1 (línea completa).
      onUpdate: function (estado) {
        pasos.forEach(function (paso, i) {
          const puntoDelPaso = i / (pasos.length - 1); // 0, 0.33, 0.66, 1
          paso.classList.toggle("is-active", estado.progress > 0.01 && estado.progress >= puntoDelPaso * 0.98);
        });
      },
    },
  });
}
