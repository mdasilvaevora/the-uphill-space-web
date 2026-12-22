# The Uphill Space, sitio web

Sitio estático de una sola página, publicado en https://www.theuphillspace.com con Netlify.

- `sitio/`: lo que se publica (`index.html`, `img/`, `vid/`, `_headers`).
- `netlify.toml`: le indica a Netlify qué carpeta publicar. No hay build.

## Cómo se publica

Cada cambio en `main` se publica solo en producción. Los cambios se preparan en otra rama, con un pull request, y Netlify arma una vista previa antes de publicar.

Para verlo en la computadora: `python3 -m http.server -d sitio`.
