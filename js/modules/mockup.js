/* ==========================================================================
   js/modules/mockup.js
   MOCKUP de MONITOR + CELULAR hecho con HTML y CSS.

   Lo usa works.js (cards y ventana del proyecto).
   El "scroll" de la captura dentro de la pantalla lo hace el CSS
   (clase .scrollshot en components.css). Acá solo calculamos cuánto
   tiene que bajar cada captura.
   ========================================================================== */

/**
 * Devuelve el HTML de un mockup con las capturas de una web.
 * @param {string} desktop  ruta de la captura de compu
 * @param {string} mobile   ruta de la captura de celular
 * @param {string} nombre   nombre del negocio (para el texto alternativo)
 */
function crearMockup(desktop, mobile, nombre) {
  const pantallaCompu = `<img class="scrollshot" src="${desktop}" alt="Web de ${nombre} en compu" loading="lazy">`;
  const pantallaCelu = `<img class="scrollshot" src="${mobile}" alt="Web de ${nombre} en celular" loading="lazy">`;
  return armarMockup(pantallaCompu, pantallaCelu);
}

/**
 * Mockup vacío para los lugares libres: código animado de fondo
 * y el texto "Tu negocio puede estar acá".
 */
function crearMockupVacio() {
  const codigo = `const negocio = {
  nombre: "Tu negocio",
  alcance: "todo el país",
  objetivo: "vender más",
};

function lanzar(web) {
  web.whatsapp = true;
  web.google = true;
  return crecer(web);
}

.cta {
  background: #FF6B2C;
  border-radius: 999px;
}
`;
  // El código se repite 2 veces para que la animación de subida no tenga corte.
  const pantallaCompu = `
    <div class="screen-empty" aria-hidden="true">
      <div class="screen-empty__code">${codigo}${codigo}</div>
      <p class="screen-empty__text">Tu negocio puede estar acá<small>→ escribime</small></p>
    </div>`;
  const pantallaCelu = `
    <div class="screen-empty" aria-hidden="true">
      <div class="screen-empty__code">${codigo}${codigo}</div>
    </div>`;
  return armarMockup(pantallaCompu, pantallaCelu);
}

// Estructura común: monitor (marco, pantalla, pie y base) + celular con notch.
function armarMockup(contenidoCompu, contenidoCelu) {
  return `
    <div class="mockup">
      <div class="monitor">
        <div class="monitor__frame">
          <div class="monitor__screen">${contenidoCompu}</div>
        </div>
        <div class="monitor__stand"></div>
        <div class="monitor__base"></div>
      </div>
      <div class="phone">
        <span class="phone__notch"></span>
        <div class="phone__screen">${contenidoCelu}</div>
      </div>
    </div>`;
}

/**
 * Calcula cuánto tiene que bajar cada captura para mostrar la web entera:
 *   distancia = alto de la imagen − alto de la pantalla
 * Lo guarda en la variable CSS --dist, y la duración en --dur
 * (más larga la página, más tarda en bajar).
 * @param {HTMLElement} contenedor  dónde buscar las capturas
 */
function medirCapturas(contenedor) {
  const capturas = contenedor.querySelectorAll(".scrollshot");

  capturas.forEach(function (img) {
    function medir() {
      const pantalla = img.parentElement;
      const distancia = Math.max(0, img.offsetHeight - pantalla.clientHeight);
      const segundos = Math.max(2.5, distancia / 260);
      img.style.setProperty("--dist", distancia + "px");
      img.style.setProperty("--dur", segundos + "s");
    }

    // Medimos cuando la imagen termina de cargar y cada vez que cambia el tamaño de la ventana.
    if (img.complete) medir();
    img.addEventListener("load", medir);
    window.addEventListener("resize", medir);
  });
}
