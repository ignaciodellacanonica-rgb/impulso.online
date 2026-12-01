/* ==========================================================================
   js/modules/whatsapp.js
   COMPLETA LOS LINKS DE CONTACTO DEL HTML con los datos de config.js.

   En el HTML se marcan así:
   - data-wa="auditoria"  → WhatsApp con el mensaje de la auditoría gratis
   - data-wa=""           → WhatsApp sin mensaje
   - data-ig              → link a Instagram
   - data-ig-user         → muestra el @usuario de Instagram
   - data-wa-display      → muestra el número de WhatsApp

   Así el número y los links están escritos en un solo lugar (config.js).
   ========================================================================== */

function iniciarWhatsApp() {
  document.querySelectorAll("[data-wa]").forEach(function (link) {
    const mensaje = link.dataset.wa === "auditoria" ? MENSAJE_AUDITORIA : "";
    link.href = waLink(mensaje);
    abrirEnOtraPestana(link);
  });

  document.querySelectorAll("[data-ig]").forEach(function (link) {
    link.href = INSTAGRAM_URL;
    abrirEnOtraPestana(link);
  });

  document.querySelectorAll("[data-ig-user]").forEach(function (elemento) {
    elemento.textContent = INSTAGRAM_USER;
  });

  document.querySelectorAll("[data-wa-display]").forEach(function (elemento) {
    elemento.textContent = WHATSAPP_DISPLAY;
  });
}

// target="_blank" abre otra pestaña; rel="noopener" es por seguridad.
function abrirEnOtraPestana(link) {
  link.target = "_blank";
  link.rel = "noopener";
}
