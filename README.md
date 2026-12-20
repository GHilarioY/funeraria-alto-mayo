# Funeraria Alto Mayo · sitio web

Sitio estático (HTML y CSS) servido con GitHub Pages.

## Al comprar dominio propio
Cambia `https://ghilarioy.github.io/funeraria-alto-mayo/` por el dominio nuevo en:
canonical, og:url, og:image, twitter:image y JSON-LD de cada página, `sitemap.xml` y `robots.txt`.
En `404.html` cambia `<base href="/funeraria-alto-mayo/">` por `<base href="/">`.

## Medición
Cada página trae, comentados en el `<head>`, los bloques de Google Tag Manager y Google Analytics 4.
Pon tus IDs y quita los comentarios. Los botones de llamada, WhatsApp, correo y el envío del
Libro de Reclamaciones llevan `data-track`, `data-ubicacion` y `data-sede`, y un script propio
manda cada clic a `dataLayer` como evento `clic_whatsapp`, `clic_llamada`, `clic_correo` o `clic_libro_enviar`.
