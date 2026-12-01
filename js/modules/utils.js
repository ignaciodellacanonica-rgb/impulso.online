/* ==========================================================================
   js/modules/utils.js
   FUNCIONES DE AYUDA que usan varios archivos.
   ========================================================================== */

/**
 * ¿Mostramos animaciones?
 * Devuelve true solo si:
 *  1) GSAP y ScrollTrigger cargaron bien desde internet, y
 *  2) la persona NO activó "reducir movimiento" en su sistema
 *     (opción de accesibilidad de Windows, Mac, Android e iPhone).
 */
function hayAnimaciones() {
  const gsapCargo = typeof gsap !== "undefined" && typeof ScrollTrigger !== "undefined";
  const pideMenosMovimiento = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  return gsapCargo && !pideMenosMovimiento;
}

/**
 * ¿La persona usa mouse? (compu = true, celular o tablet = false)
 * Lo usamos para no activar efectos de mouse en pantallas táctiles.
 */
function hayMouse() {
  return window.matchMedia("(hover: hover) and (pointer: fine)").matches;
}

/**
 * Íconos SVG que se repiten en varias partes.
 * "currentColor" hace que tomen el color del texto que los rodea.
 */
const ICONOS = {
  whatsapp:
    '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91c0 1.75.46 3.45 1.32 4.95L2.05 22l5.25-1.38a9.9 9.9 0 0 0 4.74 1.21c5.46 0 9.91-4.45 9.91-9.91S17.5 2 12.04 2Z"/></svg>',
  flecha:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 17 17 7M8 7h9v9"/></svg>',
  check:
    '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5"/></svg>',
};
