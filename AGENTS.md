# Guía del proyecto

## Objetivo

Esta web es la invitación digital de boda de David y Silvia. Recrea en código el contenido y la estética de la referencia de Canva para que la familia y los invitados puedan consultar la fecha, el programa, el menú y la información práctica, confirmar asistencia y compartir la invitación mediante un código QR.

La web está pensada para publicarse como sitio estático en GitHub Pages. No hay servidor propio ni se guardan datos de invitados en esta aplicación.

## Tecnologías

- **HTML5 semántico** en `index.html` para todo el contenido.
- **CSS3** en `styles.css` para diseño, animaciones y adaptación a móvil.
- **JavaScript nativo** en `script.js` para la cuenta atrás, la navegación móvil, el formulario de confirmación y el QR.
- **QRCode.js 1.0.0** cargada desde cdnjs para crear y descargar códigos QR en PNG.
- **GitHub Pages + GitHub Actions** para publicar los archivos estáticos desde la rama `main`, usando `.github/workflows/pages.yml`.
- Google Fonts e imágenes de Unsplash se cargan desde sus CDN; las imágenes actuales son de muestra.

No hay framework, gestor de paquetes, proceso de compilación, API ni base de datos. Mantén la solución estática y sencilla salvo que se acuerde explícitamente un cambio de arquitectura.

## Reglas de desarrollo

1. Mantén el contenido de la invitación en español y conserva el tono cálido, elegante y fácil de entender.
2. Usa HTML semántico, etiquetas accesibles, estados de foco visibles y soporte para movimiento reducido.
3. Comprueba los cambios en escritorio y móvil; evita dependencias nuevas si una solución nativa es suficiente.
4. El formulario de asistencia solo prepara un mensaje de WhatsApp. No afirmes que la asistencia queda registrada ni añadas almacenamiento de datos sin un backend acordado.
5. El generador QR debe aceptar la URL pública de la invitación y seguir funcionando en la ruta de proyecto de GitHub Pages.
6. No inventes horarios, direcciones, contactos, fechas límite ni información logística. Si faltan datos, déjalos claramente pendientes o consulta antes de añadirlos.
7. Las fotografías de Unsplash son provisionales. No las presentes como fotos de la pareja; conserva una forma sencilla de sustituirlas por imágenes aprobadas.
8. Mantén la publicación sin pasos de build: los archivos del sitio deben poder servirse desde la raíz del repositorio.
9. Antes de terminar cambios de código, comprueba al menos la sintaxis de `script.js` y que los enlaces internos de `index.html` apunten a elementos existentes.

## Guía viva

Cuando un cambio mayor altere el propósito del sitio, su estructura, las tecnologías, el flujo de confirmación/QR o la publicación, actualiza **`AGENTS.md` y `CLAUDE.md` en el mismo cambio**. Mantén ambos archivos sincronizados. Considera mayor cualquier cambio que modifique decisiones que otro agente o colaborador necesitaría conocer para continuar el proyecto.
