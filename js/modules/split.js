/* ==========================================================================
   js/modules/split.js
   TÍTULOS QUE ENTRAN PALABRA POR PALABRA

   Busca los elementos con el atributo data-split, mete cada palabra en
   dos <span> y las anima desde abajo cuando el título aparece en pantalla.

   Cada palabra queda así:
     <span class="split-word"><span class="split-inner">palabra</span></span>
   .split-word recorta (overflow: hidden) y .split-inner es lo que se mueve.
   Así la palabra parece "salir" desde una ranura.
   ========================================================================== */

function iniciarSplit() {
  if (!hayAnimaciones()) return;

  document.querySelectorAll("[data-split]").forEach(function (titulo) {
    partirEnPalabras(titulo);

    // El título del hero tiene su propia animación de entrada (hero.js).
    if (titulo.closest(".hero")) return;

    gsap.from(titulo.querySelectorAll(".split-inner"), {
      yPercent: 110,        // empiezan un poco más abajo, escondidas
      rotate: 4,
      duration: 1,
      ease: "power4.out",
      stagger: 0.06,        // 0,06 s de diferencia entre palabra y palabra
      scrollTrigger: { trigger: titulo, start: "top 88%" }, // arranca cuando el título entra en pantalla
    });
  });
}

/**
 * Recorre el contenido del elemento y envuelve cada palabra en spans.
 * Respeta las etiquetas de adentro (por ejemplo <span class="hl"> para
 * las palabras naranjas). Si un elemento tiene data-nosplit, lo saltea.
 */
function partirEnPalabras(elemento) {
  // Copiamos la lista porque la vamos a modificar mientras la recorremos.
  const hijos = Array.from(elemento.childNodes);

  hijos.forEach(function (hijo) {
    // Caso 1: es texto → lo partimos en palabras.
    if (hijo.nodeType === Node.TEXT_NODE) {
      const palabras = hijo.textContent.trim().split(/\s+/).filter(Boolean);
      if (palabras.length === 0) return;

      const html = palabras
        .map(function (palabra) {
          return `<span class="split-word"><span class="split-inner">${palabra}</span></span>`;
        })
        .join(" ");

      // Reemplazamos el texto por los spans (con espacios alrededor).
      const temporal = document.createElement("span");
      temporal.innerHTML = " " + html + " ";
      hijo.replaceWith(...temporal.childNodes);
    }
    // Caso 2: es una etiqueta (como <span class="hl">) → entramos y seguimos partiendo.
    else if (hijo.nodeType === Node.ELEMENT_NODE && !hijo.hasAttribute("data-nosplit")) {
      partirEnPalabras(hijo);
    }
  });
}
