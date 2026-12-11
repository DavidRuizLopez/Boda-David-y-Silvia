# Invitación de boda · David y Silvia

Web estática inspirada en la invitación de Canva. No necesita instalación, compilación ni servidor: se puede publicar directamente con GitHub Pages.

## Ver la web

Abre `index.html` en un navegador. Para probar todas las funciones, también puedes servir la carpeta en local:

```sh
python3 -m http.server 8000
```

Después visita <http://localhost:8000>.

## Publicar en GitHub Pages

1. Crea un repositorio en GitHub y sube estos archivos a la rama `main`.
2. En el repositorio, abre **Settings → Pages** y selecciona **GitHub Actions** como fuente.
3. El workflow `.github/workflows/pages.yml` copia las páginas y recursos públicos a `_site/` (sin compilación) y los publica al subir cambios a `main`. La herramienta interna QR queda excluida.
4. La URL aparecerá en **Settings → Pages** y en la ejecución del workflow.

No hay proceso de compilación ni carpeta `dist`; `_site/` solo es una carpeta temporal de staging creada durante el workflow para mantener fuera del sitio público las herramientas internas.

## Personalizar

- **Nombres, fecha, textos y teléfonos:** `index.html`.
- **Páginas de detalle:** `programa.html`, `menu.html` y `guia.html`.
- **Plano interactivo del recinto:** al tocar un marcador o un lugar de la leyenda en `programa.html`, se resalta el espacio correspondiente y se despliega su descripción.
- **Colores, tipografía y diseño adaptable:** `styles.css` (los colores principales están al principio, en `:root`).
- **Cuenta atrás, navegación y flujo de confirmación por EmailJS:** `script.js`.
- **Generador QR privado para uso local:** `tools/qr-generator.html`, `tools/qr-generator.css` y `tools/qr-generator.js`. Levanta el servidor local con `python3 -m http.server 8000` y abre <http://localhost:8000/tools/qr-generator.html>. No se publica en GitHub Pages ni está enlazado desde la invitación.
- **Imágenes:** las fotos de boda, las imágenes de alojamientos, iconos y el plano están dentro de `assets/` y se publican junto con la web. Las fotos 1, 2, 3, 4, 5, 6 y 10 se usan respectivamente en cabecera, bienvenida, fecha, programa, cabecera del menú, guía de invitados y contacto. Las fotos 7, 8 y 9 quedan sin usar. `icon1.png` a `icon4.png` ilustran ceremonia, cóctel, banquete y fiesta; `plano1.png` identifica los siete espacios del recinto. El menú infantil mantiene las dos opciones hasta confirmar cuál se servirá.

Los formularios públicos piden nombre y correo electrónico. EmailJS envía la respuesta a Silvia y otra copia al invitado mediante una plantilla genérica válida tanto para asistencia afirmativa como negativa. En EmailJS, configura `{{user_email}}` como «To Email» en la plantilla de autorespuesta. La copia siempre agradece la respuesta; solo incluye preferencias de menú cuando la asistencia es afirmativa y solo muestra comentarios si se rellenaron. La asistencia afirmativa continúa al formulario del menú; la negativa envía solo la confirmación. El menú incluye elección de carne/pescado, menú infantil con cantidad, comentarios generales y alergias/intolerancias. En escritorio los teléfonos son texto; en móviles son enlaces `tel:` seleccionables para usar las opciones de llamada o copia del dispositivo. La herramienta QR interna usa QRCode.js desde CDN para generar un PNG localmente. Las fotos locales no dependen de un CDN.

> Antes de compartir la invitación, revisad horarios y teléfonos. La guía incluye los alojamientos compartidos hasta ahora; peluquería/belleza y las opciones de transporte siguen pendientes de confirmación.
