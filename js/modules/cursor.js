/* ==========================================================================
   js/modules/cursor.js
   CURSOR PERSONALIZADO (solo en compu)

   Un punto naranja que sigue al mouse y un círculo que lo sigue con un
   poco de retraso. El círculo crece cuando pasás por un link o botón.
   ========================================================================== */

function iniciarCursor() {
  // En celulares o con "reducir movimiento" no lo activamos.
  if (!hayMouse() || !hayAnimaciones()) return;

  const cursor = document.querySelector(".cursor");
  const punto = cursor.querySelector(".cursor__dot");
  const circulo = cursor.querySelector(".cursor__ring");
  document.documentElement.classList.add("has-cursor"); // oculta la flecha normal (ver base.css)

  // Posición del mouse y posición actual del círculo.
  let mouseX = 0, mouseY = 0;
  let circuloX = 0, circuloY = 0;

  window.addEventListener("mousemove", function (evento) {
    mouseX = evento.clientX;
    mouseY = evento.clientY;
    punto.style.transform = `translate(${mouseX}px, ${mouseY}px)`;
    cursor.classList.remove("is-hidden");
  });

  // En cada cuadro, el círculo recorre el 18% de lo que le falta para llegar
  // al mouse. Eso crea el efecto de "seguirlo con retraso".
  function moverCirculo() {
    circuloX += (mouseX - circuloX) * 0.18;
    circuloY += (mouseY - circuloY) * 0.18;
    circulo.style.transform = `translate(${circuloX}px, ${circuloY}px)`;
    requestAnimationFrame(moverCirculo); // se vuelve a llamar en el próximo cuadro
  }
  moverCirculo();

  // Crece arriba de links y botones.
  document.addEventListener("mouseover", function (evento) {
    const estaSobreAlgoClickeable = evento.target.closest("a, button") !== null;
    cursor.classList.toggle("is-hover", estaSobreAlgoClickeable);
  });

  // Se esconde si el mouse sale de la ventana.
  document.addEventListener("mouseleave", function () {
    cursor.classList.add("is-hidden");
  });
}
