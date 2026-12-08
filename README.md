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
3. El workflow `.github/workflows/pages.yml` publicará la web al subir cambios a `main`.
4. La URL aparecerá en **Settings → Pages** y en la ejecución del workflow.

No hace falta configurar una carpeta `dist` ni ejecutar un proceso de build.

## Personalizar

- **Nombres, fecha, textos y teléfonos:** `index.html`.
- **Colores, tipografía y diseño adaptable:** `styles.css` (los colores principales están al principio, en `:root`).
- **Cuenta atrás, confirmación y QR:** `script.js`.
- **Fotos:** cambia las URL de `images.unsplash.com` en `index.html` y `styles.css` por vuestras fotos. Las imágenes actuales son de muestra y necesitan conexión a internet.

El formulario de confirmación no almacena información en un servidor: prepara un mensaje y lo abre en WhatsApp. El QR usa QRCode.js desde CDN; al estar publicada la web, puedes pegar su URL en el generador y descargar el código en PNG.

> Antes de compartir la invitación, revisad horarios, teléfonos y fecha límite de confirmación. El contenido se ha transcrito de la web de referencia; los servicios locales (alojamiento, belleza y transporte) quedan pendientes de añadir.
