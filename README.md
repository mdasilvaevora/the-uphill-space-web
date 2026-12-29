# The Uphill Space, sitio web

Sitio estático de una sola página, publicado en https://theuphillspace.com con Netlify.

- `sitio/`: lo que se publica (`index.html`, `img/`, `vid/`, `_headers`).
- `sitio/app/`: la prueba interactiva de la app. Las sesiones de ejemplo están al principio de `app.js`; `ds.js` y `ds.css` son los componentes de la app.
- `sitio/newsletter/`: la página para anotarse al newsletter (https://theuphillspace.com/newsletter). El formulario manda los datos a MailerLite.
- `sitio/mail/`: las imágenes que usan los mails. No borrarlas ni cambiarles el nombre: los mails ya enviados las siguen pidiendo.
- `netlify.toml`: le indica a Netlify qué carpeta publicar. No hay build.

## Cómo se publica

Cada cambio en `main` se publica solo en producción. Los cambios se preparan en otra rama, con un pull request, y Netlify arma una vista previa antes de publicar.

Cada publicación en producción gasta 15 créditos de Netlify y las vistas previas no gastan, así que conviene juntar varios cambios en un mismo pull request.

Después de publicar, comprobar que el sitio cambió. Si Netlify marca la publicación como "Skipped" y deja la versión anterior, mirar primero los créditos en Usage & billing: sin créditos no publica, aunque se relance.

Para verlo en la computadora: `python3 -m http.server -d sitio`.

Las imágenes y los videos quedan 7 días en la caché del navegador (`sitio/_headers`). Al cambiar uno, ponerle un nombre nuevo (`app-hoy-2.webp`, `app-hoy-3.webp`) y actualizarlo en `index.html`.
