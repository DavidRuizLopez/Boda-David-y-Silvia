# Guía del proyecto

## Objetivo

Esta web es la invitación digital de boda de David y Silvia. La portada `index.html` y las páginas `programa.html`, `menu.html` y `guia.html` permiten consultar la fecha, el horario, el menú, la ubicación y la información útil, además de confirmar asistencia.

La web está pensada para publicarse como sitio estático en GitHub Pages. No hay servidor propio ni se guardan datos de invitados en esta aplicación. El generador de QR es una herramienta interna separada y no forma parte de la web pública.

## Tecnologías

- **HTML5 semántico** en `index.html`, `programa.html`, `menu.html` y `guia.html`.
- **CSS3** en `styles.css` compartido por todas las páginas para conservar la estética y adaptación a móvil.
- **JavaScript nativo** en `script.js` para la cuenta atrás, navegación móvil y flujo de confirmación/menú con EmailJS.
- **EmailJS Browser SDK v5** cargado desde CDN en la portada y la página Menú para enviar las respuestas a Silvia y una copia automática al invitado.
- **QRCode.js 1.0.0** desde cdnjs en `tools/qr-generator.html` y `tools/qr-generator.js`, únicamente para generar y descargar el QR en local.
- **GitHub Pages + GitHub Actions** para publicar los archivos estáticos desde la rama `main`, usando `.github/workflows/pages.yml`.
- Google Fonts se carga desde Google Fonts. Las fotografías de la pareja y del recinto se guardan localmente en `assets/` para incluirse en GitHub Pages.
- `tools/emailjs-confirmation-template.html` es la plantilla HTML de correo para configurar en EmailJS. No se publica en GitHub Pages.
- `tools/emailjs-autoreply-template.html` es la plantilla HTML genérica de respuesta automática para invitados. En EmailJS, `{{user_email}}` debe ser el campo «To Email»; los datos del menú se muestran solo si confirma asistencia y los comentarios solo si se rellenaron. No se publica en GitHub Pages.

## Imágenes de la boda

- `assets/foto-boda-1.jpg`: cabecera principal.
- `assets/foto-boda-2.png`: bienvenida, tras la cabecera.
- `assets/foto-boda-3.jpg`: fondo de la fecha, antes de la cuenta atrás.
- `assets/foto-boda-4.jpg`: fondo de la sección Programa.
- `assets/foto-boda-5.jpg`: cabecera de Menú y picoteos.
- `assets/foto-boda-6.jpg`: fondo de la guía para invitados.
- `assets/foto-boda-10.jpg`: cabecera de agradecimiento y contacto.
- `assets/icon1.png` a `assets/icon4.png`: ilustraciones decorativas del programa, en orden para ceremonia, cóctel, banquete y fiesta.
- `assets/plano1.png`: plano ilustrado de Complejo La Cigüeña, usado en la página de Programa con marcadores y leyenda.
- `tools/qr-generator.html`, `tools/qr-generator.css` y `tools/qr-generator.js`: herramienta interna para generar el QR, no incluida en el artefacto de GitHub Pages.

Las fotos 7, 8 y 9 quedan reservadas y no se usan por ahora.
El programa usa sus ilustraciones en vez de numeración; el listado del menú y las categorías de información para invitados no llevan números.
La leyenda del plano muestra lugares, no eventos, sin números; los marcadores numerados simples del plano se corresponden con Espacio Playa, Finca Olivos, Bungalows, Aparcamiento, Recepción, Restaurante y Templete, en ese orden. Al activar un marcador o una opción, ambos deben resaltarse y mostrar la descripción correspondiente, con controles utilizables en móvil y teclado.

## Convenciones de menú

- Usa desplegables nativos (`details`/`summary`) para las categorías del menú.
- Mantén como máximo un desplegable del menú abierto a la vez, incluyendo categorías, platos y opciones infantiles.
- Las listas de platos y bebidas van centradas y sin viñetas ni numeración; los aperitivos aparecen antes que las bebidas.
- Conserva separadas las dos opciones provisionales de menú infantil hasta que la familia confirme cuál queda.

## Guía de invitados

- `guia.html` agrupa en desplegables las opciones de Bungalows y Hoteles, peluquería/belleza y transporte.
- Las imágenes de alojamiento están en `assets/bungalow1.jpeg`, `assets/serco1.jpg`, `assets/serco2.webp`, `assets/bb-arganda.jpg` y `assets/holidayinn1.avif`.
- Se han añadido los 8 bungalows bloqueados y los enlaces a Sercotel AB Arganda, B&B Arganda, Sercotel AB Rivas y Holiday Inn Madrid-Rivas. Conserva la nota de reserva/descuento de bungalows y el aviso de tarifas hoteleras 2027 pendientes.
- No inventes recomendaciones de peluquería/belleza ni transporte; esas opciones siguen pendientes de datos confirmados.

## Convención de color para los nombres

- Usa `.couple-lockup` en iniciales o nombres completos de la pareja y marca el `&` (o separador) con `.couple-separator`.
- Sobre fondos claros, los nombres van en `--couple-name-on-light` y el separador en `--couple-separator-on-light`. El separador es más claro, pero debe conservar contraste suficiente; si se pierde sobre el fondo, intensifica ese token.
- Sobre fondos oscuros, añade también `.couple-lockup--dark`: nombres y separador deben pasar juntos a `var(--mint)` para mantener la lectura.
- No asignes colores en línea ni introduzcas tonos aislados para nombres; cambia los tokens centrales si hace falta ajustar el contraste.

No hay framework, gestor de paquetes, proceso de compilación, API ni base de datos. Mantén la solución estática y sencilla salvo que se acuerde explícitamente un cambio de arquitectura.

## Reglas de desarrollo

1. Mantén el contenido de la invitación en español y conserva el tono cálido, elegante y fácil de entender.
2. Usa HTML semántico, etiquetas accesibles, estados de foco visibles y soporte para movimiento reducido.
3. Comprueba los cambios en escritorio y móvil; evita dependencias nuevas si una solución nativa es suficiente.
4. Los formularios de asistencia y menú piden el email del invitado y usan EmailJS para enviar la notificación a Silvia y una copia automática al invitado. Si el invitado asistirá, conserva temporalmente nombre, email y comentarios del RSVP y continúa en `menu.html`; si no asistirá, envía solo la confirmación y su copia. El autoresponder usa una sola plantilla válida para ambas respuestas, agradece siempre y muestra los datos del menú solo si confirma asistencia; muestra los comentarios solo si se rellenaron. El formulario del menú incluye carne/pescado, menú infantil (solo menores de 12 años, cantidad obligatoria si responde sí), comentarios generales y alergias opcionales. No afirmes que la web almacena respuestas en una base de datos.
5. Mientras la familia decide entre las dos propuestas de menú infantil, muestra ambas opciones; no elimines ninguna hasta que indiquen cuál queda.
6. Mantén el generador QR en `tools/` como herramienta de uso local. No lo enlaces ni lo incluyas en el artefacto de la web para invitados; el workflow de Pages debe subir solo la lista explícita de archivos del sitio.
7. Los teléfonos de contacto se muestran sin `+34`. En escritorio son texto sin enlaces ni acciones; en móvil el número es un enlace `tel:` y debe seguir siendo seleccionable para que el dispositivo permita llamar o copiar desde su menú nativo. No añadas un botón específico para copiar.
8. No inventes horarios, direcciones, platos, contactos, servicios ni información logística. Si faltan datos, márcalos como pendientes o consulta antes de añadirlos.
9. Usa las fotografías personales locales de `assets/` en las secciones asignadas. Las fotos 7, 8 y 9 están reservadas; no las incorpores hasta que se solicite.
10. Mantén la publicación sin compilación: el workflow puede copiar las páginas y recursos públicos a `_site/` para excluir `tools/`, pero no debe añadir un framework ni un paso de build.
11. Antes de terminar cambios de código, comprueba la sintaxis de `script.js` y `tools/qr-generator.js`, y que los enlaces internos de todas las páginas apunten a destinos existentes.

## Guía viva

Cuando un cambio mayor altere el propósito del sitio, su estructura, las tecnologías, el flujo de confirmación/QR o la publicación, actualiza **`AGENTS.md` y `CLAUDE.md` en el mismo cambio**. Mantén ambos archivos sincronizados. Considera mayor cualquier cambio que modifique decisiones que otro agente o colaborador necesitaría conocer para continuar el proyecto.
