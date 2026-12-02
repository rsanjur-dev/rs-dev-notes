# RS Dev Notes

Referencia rápida de programación en español. Reúne 571 fichas de HTML, CSS, JavaScript y TypeScript con criterios de uso, ejemplos copiables y enlaces al estándar.

Sitio: [dev.rsanjur.com](https://dev.rsanjur.com)

## Cobertura

- **HTML (146)** reúne los 113 elementos nativos del [índice de WHATWG](https://html.spec.whatwg.org/multipage/indices.html#elements-3), 29 obsoletos y fichas de DOCTYPE, SVG, MathML y elementos personalizados.
- **CSS (195)** reúne las 115 propiedades del [índice de CSS Level 2](https://www.w3.org/TR/CSS2/propidx.html) y fichas de CSS moderno.
- **JavaScript (135)** reúne los 62 nombres del [objeto global de ECMAScript](https://tc39.es/ecma262/#sec-global-object), con fichas adicionales de sintaxis, métodos, internacionalización y APIs web.
- **TypeScript (95)** reúne los 22 [tipos utilitarios oficiales](https://www.typescriptlang.org/docs/handbook/utility-types.html) y fichas del Handbook, TSConfig y migración.

## Desarrollo

Instala las dependencias con `bun install --frozen-lockfile`. Ejecuta `bun run dev` para editar el sitio o `bun run check` y `bun test` para comprobar los cambios.

Las fichas se mantienen en los archivos de cada tema en `src/lib`. El buscador, el índice lateral, las rutas, el sitemap y la caché offline se generan a partir del mismo catálogo. Usa «Obsoleto o deprecado» cuando la fuente documente ese estado. Acompaña cada ficha con un ejemplo, la referencia primaria y un consejo específico en el archivo práctico del tema. En HTML, documenta los eventos que ayudan a usar ese elemento.

## Probar la PWA

Ejecuta `bun run build` y abre la compilación con `bun run preview`. El service worker se carga en la compilación de producción. Después de cargar el sitio por primera vez, puedes consultar las fichas sin conexión.

Para repetir la prueba en Chromium, ejecuta `bunx playwright install chromium`, inicia `bun run preview --port 4175` y usa `node scripts/smoke.mjs` desde otra terminal. El script también admite una URL como primer argumento.

## Despliegue

Cada push a `main` ejecuta [Deploy](https://github.com/rsanjur-dev/rs-dev-notes/actions/workflows/deploy.yml). El workflow publica en Cloudflare Workers Static Assets la misma compilación que valida CI, incluida la prueba de la PWA en Chromium. También puedes ejecutar Deploy manualmente desde `main`.

Para un despliegue local, ejecuta `bun run build` y `bunx wrangler@4.170.0 deploy` desde una cuenta con acceso al dominio.
