# Funeraria Alto Mayo · sitio web

Sitio estático (HTML y CSS) servido con GitHub Pages.

## Dominio
El sitio se publica en https://funerariaaltomayo.com (archivo `CNAME`). Las URLs absolutas
(canonical, og, JSON-LD, `sitemap.xml`, `robots.txt`) ya usan ese dominio.

## Medición
Cada página trae, comentados en el `<head>`, los bloques de Google Tag Manager y Google Analytics 4.
Pon tus IDs y quita los comentarios. Los botones de llamada, WhatsApp, correo y el envío del
Libro de Reclamaciones llevan `data-track`, `data-ubicacion` y `data-sede`, y un script propio
manda cada clic a `dataLayer` como evento `clic_whatsapp`, `clic_llamada`, `clic_correo` o `clic_libro_enviar`.
