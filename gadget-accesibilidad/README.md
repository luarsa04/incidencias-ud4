# Gadget de accesibilidad (`gadget-accesibilidad`)

Para poder adaptar la lectura, tipografía, contraste y navegación de una página web.

## Estructura del repositorio

- `gadget.js`: lógica del botón flotante, diálogo, ajustes, `localStorage` y restablecimiento.
- `gadget.css`: estilos del gadget, fuentes locales y reglas aplicadas sobre el contenido.
- `fuentes/`: archivos de fuentes locales (por ejemplo, `OpenDyslexic-Regular.woff2`).
- `README.md`: guía de integración.

## Cómo integrarlo en una web

1. Copia `gadget.js`, `gadget.css` y la carpeta `fuentes/` en tu proyecto 
2. Enlaza Google Fonts en el `<head>` de tu HTML.
3. Enlaza la hoja de estilos en el `<head>`:
   ```html
   <link rel="stylesheet" href="accesibilidad/gadget.css">