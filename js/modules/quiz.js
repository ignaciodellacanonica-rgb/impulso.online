/* ==========================================================================
   js/modules/quiz.js
   PLAN A MEDIDA: formulario de 2 pasos que termina en WhatsApp

   Paso 1 → nombre del negocio y rubro.
   Paso 2 → qué quiere mejorar o automatizar (con ideas rápidas para tocar).
   Al enviar, abre WhatsApp con el mensaje ya armado
   (el texto del mensaje está en mensajePlanAMedida(), en config.js).
   ========================================================================== */

function iniciarQuiz() {
  const form = document.getElementById("quiz");
  const paso1 = form.querySelector('[data-paso="1"]');
  const paso2 = form.querySelector('[data-paso="2"]');
  const barra = form.querySelector(".quiz__bar");
  const textoPaso = form.querySelector(".quiz__step-label");
  const objetivo = form.elements.objetivo; // el <textarea> del paso 2

  // Muestra el paso 1 o el 2 y actualiza la barra.
  function mostrarPaso(numero) {
    paso1.hidden = numero !== 1;
    paso2.hidden = numero !== 2;
    barra.style.width = numero === 1 ? "50%" : "100%";
    textoPaso.textContent = "Paso " + numero + " de 2";
    // Pone el cursor en el primer campo del paso visible.
    const pasoVisible = numero === 1 ? paso1 : paso2;
    pasoVisible.querySelector("input, textarea").focus({ preventScroll: true });
  }

  // Revisa que los campos del paso no estén vacíos.
  // Si falta alguno, muestra un aviso y devuelve false.
  function pasoCompleto(paso) {
    const campos = paso.querySelectorAll("input, textarea");
    const error = paso.querySelector(".quiz__error");
    for (const campo of campos) {
      if (campo.value.trim() === "") {
        error.textContent = "Completá este dato para seguir 🙂";
        campo.focus();
        return false;
      }
    }
    error.textContent = "";
    return true;
  }

  // Botón "Siguiente" (paso 1 → paso 2).
  form.querySelector(".quiz__next").addEventListener("click", function () {
    if (pasoCompleto(paso1)) mostrarPaso(2);
  });

  // Enter en un campo del paso 1 también avanza (en vez de enviar el form).
  paso1.addEventListener("keydown", function (evento) {
    if (evento.key === "Enter") {
      evento.preventDefault();
      if (pasoCompleto(paso1)) mostrarPaso(2);
    }
  });

  // Botón "Volver".
  form.querySelector(".quiz__back").addEventListener("click", function () {
    mostrarPaso(1);
  });

  // Ideas rápidas: cada una se suma al texto (o se saca si ya estaba).
  form.querySelectorAll(".chip").forEach(function (chip) {
    chip.addEventListener("click", function () {
      const idea = chip.textContent;
      // Separamos lo escrito en partes por coma para no repetir ideas.
      let partes = objetivo.value.split(",").map(function (p) { return p.trim(); }).filter(Boolean);
      if (partes.includes(idea)) {
        partes = partes.filter(function (p) { return p !== idea; });
        chip.classList.remove("is-on");
      } else {
        partes.push(idea);
        chip.classList.add("is-on");
      }
      objetivo.value = partes.join(", ");
    });
  });

  // Enviar → abre WhatsApp con el mensaje armado.
  form.addEventListener("submit", function (evento) {
    evento.preventDefault(); // que el formulario no recargue la página
    if (!pasoCompleto(paso2)) return;

    const mensaje = mensajePlanAMedida(
      form.elements.nombre.value.trim(),
      form.elements.rubro.value.trim(),
      objetivo.value.trim()
    );
    window.open(waLink(mensaje), "_blank", "noopener");
  });

  // Estado inicial (sin mover el foco al cargar la página).
  paso2.hidden = true;
  barra.style.width = "50%";
}
