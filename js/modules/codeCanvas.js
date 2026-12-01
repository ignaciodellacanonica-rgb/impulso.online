/* ==========================================================================
   js/modules/codeCanvas.js
   FONDOS DE CÓDIGO: fragmentos de código flotando, dibujados en un <canvas>

   Funciona con TODOS los <canvas class="code-canvas"> de la página
   (el hero y algunas secciones). Si agregás uno nuevo en el HTML, anda solo.
   - "code-canvas--suave" → menos fragmentos y más tenues (para secciones).
   - Cada fragmento tiene una "profundidad": los lejanos son más chicos,
     más tenues y más lentos.
   - En compu, se alejan del mouse cuando pasa cerca.
   - Solo se animan cuando se ven en pantalla (para no gastar batería).
   - Con "reducir movimiento" se dibujan una sola vez, quietos.
   ========================================================================== */

const FRAGMENTOS_DE_CODIGO = [
  "<html>", "<head>", '<meta charset="UTF-8">', "<body>", "</div>", "</script>",
  ".container {", "display: flex;", "align-items: center;", "justify-content: center;",
  "const impulso = {", "grow: true,", "function init() {", "return growth();",
  "ventas++;", "await clientes();", '<section id="hero">', "color: #FF6B2C;",
  "if (negocio) vender();", "transform: translateY(-8px);", "clientes.map(crecer)",
  "campaña.publicar()", "seguidores += 1", "post.programar(hoy)",
];

function iniciarFondosDeCodigo() {
  document.querySelectorAll(".code-canvas").forEach(crearFondoDeCodigo);
}

function crearFondoDeCodigo(canvas) {
  const seccion = canvas.parentElement;
  const ctx = canvas.getContext("2d"); // "ctx" es el pincel con el que dibujamos
  const animar = !window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const suave = canvas.classList.contains("code-canvas--suave");

  let ancho = 0;
  let alto = 0;
  let fragmentos = [];
  let visible = false; // ¿la sección se ve en pantalla?
  const mouse = { x: -9999, y: -9999 }; // lejos de todo hasta que se mueva

  // Ajusta el tamaño del canvas al de la sección y crea los fragmentos.
  function ajustarTamano() {
    ancho = seccion.clientWidth;
    alto = seccion.clientHeight;
    canvas.width = ancho;
    canvas.height = alto;

    let cantidad = ancho < 700 ? 16 : 30; // menos fragmentos en celular
    if (suave) cantidad = Math.round(cantidad / 2);

    fragmentos = [];
    for (let i = 0; i < cantidad; i++) {
      const profundidad = 0.25 + Math.random() * 0.75; // de 0.25 (lejos) a 1 (cerca)
      fragmentos.push({
        texto: FRAGMENTOS_DE_CODIGO[Math.floor(Math.random() * FRAGMENTOS_DE_CODIGO.length)],
        x: Math.random() * ancho,
        y: Math.random() * alto,
        profundidad: profundidad,
        velocidad: 0.08 + profundidad * 0.25,
        empujeX: 0, // cuánto lo corrió el mouse
        empujeY: 0,
        naranja: Math.random() < 0.12, // ~12% en naranja
      });
    }
    dibujar();
  }

  function dibujar() {
    ctx.clearRect(0, 0, ancho, alto); // borramos el cuadro anterior

    fragmentos.forEach(function (f) {
      // Sube despacio; al salir por arriba, vuelve a aparecer abajo.
      if (animar) {
        f.y -= f.velocidad;
        if (f.y < -30) {
          f.y = alto + 30;
          f.x = Math.random() * ancho;
        }
      }

      // Si el mouse está a menos de 170 px, lo empuja en sentido contrario.
      const dx = f.x + f.empujeX - mouse.x;
      const dy = f.y + f.empujeY - mouse.y;
      const distancia = Math.hypot(dx, dy);
      if (distancia < 170 && distancia > 0) {
        const fuerza = (170 - distancia) / 170;
        f.empujeX += (dx / distancia) * fuerza * 6;
        f.empujeY += (dy / distancia) * fuerza * 6;
      }
      // De a poco vuelve a su lugar.
      f.empujeX *= 0.94;
      f.empujeY *= 0.94;

      // Los cercanos son más grandes y más visibles.
      const tamano = 10 + f.profundidad * 9;
      let opacidad = 0.05 + f.profundidad * 0.16;
      if (suave) opacidad = opacidad * 0.6;
      ctx.font = tamano + 'px "JetBrains Mono", monospace';
      ctx.fillStyle = f.naranja ? `rgba(255, 107, 44, ${opacidad + 0.05})` : `rgba(245, 245, 247, ${opacidad})`;
      ctx.fillText(f.texto, f.x + f.empujeX, f.y + f.empujeY);
    });
  }

  // Bucle de animación: dibuja ~60 veces por segundo, solo si se ve.
  function bucle() {
    if (visible) dibujar();
    requestAnimationFrame(bucle);
  }

  // IntersectionObserver avisa cuando la sección entra o sale de la pantalla.
  new IntersectionObserver(function (entradas) {
    visible = entradas[0].isIntersecting;
  }).observe(seccion);

  window.addEventListener("resize", ajustarTamano);

  if (hayMouse()) {
    seccion.addEventListener("mousemove", function (evento) {
      const caja = seccion.getBoundingClientRect();
      mouse.x = evento.clientX - caja.left;
      mouse.y = evento.clientY - caja.top;
    });
    seccion.addEventListener("mouseleave", function () {
      mouse.x = -9999;
      mouse.y = -9999;
    });
  }

  ajustarTamano();
  if (animar) bucle();
}
