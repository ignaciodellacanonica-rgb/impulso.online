# impulso.online

Sitio web de impulso.online, una agencia de Lanús que hace páginas web, maneja redes sociales y arma publicidad en Meta Ads.
Está hecho con HTML, CSS y JavaScript vanilla, más GSAP + ScrollTrigger y Lenis por CDN. No necesita build.

## Ver el sitio en tu compu

Abrí `index.html` con doble click. Necesitás internet, porque las librerías de animación se cargan desde un CDN.

Si preferís que se recargue solo cada vez que guardás un cambio, usá la extensión **Live Server** de VS Code.

## Cómo está armado el JavaScript

Son scripts comunes (no módulos), así que funcionan con doble click. `index.html` los carga en este orden:

1. **Librerías** (GSAP, ScrollTrigger, Lenis).
2. **Datos** (`js/data/`).
3. **Partes de la web** (`js/modules/`): cada archivo solo define funciones.
4. **`js/main.js`**: llama a esas funciones en orden y arranca todo.

Si agregás un archivo nuevo en `js/modules/`, sumá su `<script>` en `index.html`, antes de `main.js`.

## Qué editar sin tocar el HTML

| Qué querés cambiar | Archivo |
| --- | --- |
| Número de WhatsApp, Instagram y mensajes | `js/data/config.js` |
| Agregar o editar trabajos | `js/data/projects.js` |
| Precios y contenido de los packs | `js/data/packs.js` |
| Colores, tipografías, espaciados | `css/variables.css` |

## Pendientes (`[PLACEHOLDER]`)

- [ ] Dominio real en `canonical`, `og:url` y `og:image` de `index.html`.

## Publicar

Ahora mismo está en **Cloudflare Pages** (proyecto `impulso-online`, subida directa): https://impulso-online.pages.dev
Para actualizarla, entrá a Workers & Pages → `impulso-online` → **Create new deployment** y subí `index.html` y las carpetas `assets`, `css` y `js`.

También funciona en Netlify (la configuración está en `netlify.toml`, sin build) o conectando el repositorio a Cloudflare Pages.

## Estructura

```
index.html
css/        variables, base, components, animations y sections/ (una por sección)
js/         main.js, data/ (config, projects, packs) y modules/ (una por funcionalidad)
assets/     img/ y video/
```
