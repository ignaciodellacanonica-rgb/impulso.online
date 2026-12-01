/* ==========================================================================
   js/modules/hero.js
   HERO (primera pantalla)

   - Palabra que va cambiando: "venda más" → "tenga más clientes" → ...
   - Monograma IO que se inclina en 3D siguiendo al mouse (en compu)
     o que se mueve solo, suave (en celular).
   - Animación de entrada cuando termina el preloader.
   ========================================================================== */

let animacionEntradaHero = null; // se prepara antes y se reproduce al terminar el preloader

function iniciarHero() {
  if (!hayAnimaciones()) return;
  prepararEntrada();
  iniciarPalabraQueCambia();
  iniciarInclinacion3D();
}

// Deja todo escondido y arma la animación, pausada hasta que la llamemos.
function prepararEntrada() {
  animacionEntradaHero = gsap.timeline({ paused: true, defaults: { ease: "power4.out" } });
  animacionEntradaHero
    .from(".mono", { scale: 0.6, opacity: 0, rotateY: -50, duration: 1.4, ease: "expo.out" }, 0)
    .from(".hero__title .split-inner", { yPercent: 110, duration: 1, stagger: 0.05 }, 0.1)
    .from(".rotator", { opacity: 0, y: 20, duration: 0.8 }, 0.45)
    .from(".hero__right > *", { opacity: 0, y: 30, duration: 0.9, stagger: 0.1 }, 0.35)
    .from(".scroll-ind, .marquee", { opacity: 0, y: 20, duration: 0.8 }, 0.6);
}

// La llama main.js cuando el preloader termina.
function mostrarHero() {
  if (animacionEntradaHero) animacionEntradaHero.play();
}

// ---- Palabra que cambia cada 2,6 segundos ----
function iniciarPalabraQueCambia() {
  const palabras = document.querySelectorAll(".rotator__item");
  let actual = 0;

  // Todas menos la primera arrancan escondidas abajo.
  gsap.set(Array.from(palabras).slice(1), { yPercent: 100, opacity: 0 });

  setInterval(function () {
    const saliente = palabras[actual];
    actual = (actual + 1) % palabras.length; // 0, 1, 2, 0, 1, 2...
    const entrante = palabras[actual];

    gsap.to(saliente, { yPercent: -100, opacity: 0, duration: 0.6, ease: "power3.in" });   // sube y se va
    gsap.fromTo(entrante,
      { yPercent: 100, opacity: 0 },
      { yPercent: 0, opacity: 1, duration: 0.7, ease: "power3.out", delay: 0.35 });        // entra desde abajo
  }, 2600);
}

// ---- Inclinación 3D del monograma IO ----
function iniciarInclinacion3D() {
  const mono = document.querySelector(".mono");
  gsap.set(mono, { transformPerspective: 900 });

  if (hayMouse()) {
    // Compu: se inclina según dónde está el mouse en la ventana.
    window.addEventListener("mousemove", function (evento) {
      // x e y van de -0.5 (izquierda/arriba) a 0.5 (derecha/abajo).
      const x = evento.clientX / window.innerWidth - 0.5;
      const y = evento.clientY / window.innerHeight - 0.5;
      gsap.to(mono, { rotationY: x * 34, rotationX: -y * 26, duration: 0.8, ease: "power3.out" });
    });
  } else {
    // Celular: se mueve solo, de un lado al otro (yoyo = ida y vuelta, repeat: -1 = infinito).
    gsap.to(mono, { rotationY: 14, duration: 3.2, ease: "sine.inOut", yoyo: true, repeat: -1 });
    gsap.fromTo(mono, { rotationX: 6 }, { rotationX: -8, duration: 2.6, ease: "sine.inOut", yoyo: true, repeat: -1 });
  }
}
