# Patagonia Experience · Travel & Rent a car — qué completar

Todo lo pendiente está marcado como [PLACEHOLDER]. Los datos del Rent a car se editan en **config.js** (un solo archivo).

| Dato | Dónde | Estado |
|---|---|---|
| [EMAIL_DESTINO] | config.js → EMAIL_DESTINO | Pendiente. Sin esto las reservas NO se envían por email (queda en modo demostración). |
| [NUMERO_WHATSAPP] del Rent a car | config.js → NUMERO_WHATSAPP | Pendiente. Sin esto WhatsApp se abre sin contacto asignado. |
| Texto de "todo incluido" | index.html, sección Rent a car ([TEXTO A CONFIRMAR]) | Pendiente |
| 10 autos (nombres, fotos, datos) | config.js → AUTOS y assets/cars/ | Datos de ejemplo |
| Días bloqueados | config.js → BLOQUEADOS (global o por auto) | Ejemplo |
| Lugares de retiro y oficina | config.js → LUGARES | Falta dirección de la oficina |
| WhatsApp de los paseos | index.html (botones `wa.me/?text=`) y `"wa"` en el bloque `window.PX` | Quitado el número de Enzo: cargar el de Patagonia Experience |
| Reseñas | index.html | Textos tomados de reseñas de otra web (ya sin el nombre de Enzo): confirmar permiso o reemplazar por reseñas propias |
| Textos de paseos y FAQ en PT/EN | — | Solo en español por ahora |
| Fotos y videos | assets/media | Material de la carpeta del cliente (verificar derechos de uso) |

## Email de las reservas
El sitio es estático. Para enviar el email se usa el servicio FormSubmit (formsubmit.co): al recibir la primera reserva real, FormSubmit manda un correo de activación a EMAIL_DESTINO y hay que confirmarlo una vez. Si el envío falla, el cliente ve un enlace para mandarlo desde su correo.

## Identidad v2 aplicada
Logo ruta A, paleta (Noche #0F2433, Glaciar #2A6683, Lenga #556246, Hueso #F4F0E8, Orilla #E8E1D3, Atardecer #DC672E), curvas de nivel y eslogan "La Patagonia, sin apuros." están aplicados. Los archivos del manual están en assets/brand. Falta revisar el PDF del manual para el uso de íconos de línea y el sello "Foto de regalo" (en v2 no hay versión del sello de regalo).

## Vista previa al compartir el link
og:image / twitter:image apuntan a `assets/img/og-image.jpg` (logo de Patagonia Experience, 630x630) en https://flesh-studio.github.io/Patagonia_Experience_Travel_and_rent_a_car/. Si el sitio se publica en otro dominio, cambiar esa URL en index.html.
