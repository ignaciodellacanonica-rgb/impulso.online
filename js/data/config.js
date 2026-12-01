/* ==========================================================================
   js/data/config.js
   DATOS DE CONTACTO Y CONFIGURACIÓN GENERAL

   Todos los links de WhatsApp e Instagram del sitio salen de este archivo.
   Si cambiás un dato acá, se actualiza en toda la web.

   Nota: las constantes y funciones declaradas en un <script> común se
   pueden usar desde los demás scripts de la página. Por eso los otros
   archivos pueden usar WHATSAPP_NUMBER o waLink() directamente.
   ========================================================================== */

// Número de WhatsApp en formato internacional, sin "+" ni espacios.
const WHATSAPP_NUMBER = "5491138146213";

// Cómo se muestra el número en pantalla.
const WHATSAPP_DISPLAY = "+54 9 11 3814-6213";

// Instagram.
const INSTAGRAM_URL = "https://www.instagram.com/impulso.online.ar/";
const INSTAGRAM_USER = "@impulso.online.ar";

// Mensajes que aparecen ya escritos al abrir WhatsApp.
const MENSAJE_AUDITORIA = "Hola Nacho! Quiero mi auditoría gratis";
const MENSAJE_PROXIMO_PROYECTO = "Hola! Quiero que mi negocio sea el próximo proyecto";

// Mensaje del botón de cada pack.
function mensajePack(nombrePack) {
  return "Hola! Me interesa el pack " + nombrePack;
}

// Mensaje que se arma con las respuestas del "Plan a medida" (quiz.js).
// "\n" es un salto de línea dentro del mensaje.
function mensajePlanAMedida(nombre, rubro, objetivo) {
  return "Hola Nacho! Quiero un plan para mi negocio.\n\n" +
    "Negocio: " + nombre + "\n" +
    "Rubro: " + rubro + "\n" +
    "Qué quiero mejorar: " + objetivo + "\n\n" +
    "¿Me armás un presupuesto?";
}

/**
 * Arma un link de WhatsApp con un mensaje ya escrito.
 * Ejemplo: waLink("Hola!") → "https://wa.me/5491138146213?text=Hola!"
 *
 * encodeURIComponent convierte espacios, tildes y signos en un formato
 * que se puede poner dentro de un link.
 */
function waLink(texto) {
  const link = "https://wa.me/" + WHATSAPP_NUMBER;
  if (!texto) return link;
  return link + "?text=" + encodeURIComponent(texto);
}
