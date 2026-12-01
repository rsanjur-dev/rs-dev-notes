# RS Dev Notes

Referencia rápida de programación en español. La primera edición reúne 21 fichas de HTML con criterios de uso, ejemplos copiables y enlaces al estándar.

Sitio: [dev.rsanjur.com](https://dev.rsanjur.com)

## Desarrollo

Instala las dependencias con `bun install --frozen-lockfile`. Ejecuta `bun run dev` para editar el sitio o `bun run check` y `bun test` para comprobar los cambios.

Las fichas están en [src/lib/html.ts](src/lib/html.ts). El índice, las rutas de las fichas, el sitemap y la caché offline se generan a partir de la misma colección. Usa «Obsoleto» cuando el estándar lo indique. Acompaña cada ficha con un ejemplo y la referencia primaria.

## Probar la PWA

Ejecuta `bun run build` y abre la compilación con `bun run preview`. El service worker se carga en la compilación de producción. Después de cargar el sitio por primera vez, puedes consultar las fichas sin conexión.

Para repetir la prueba en Chromium, ejecuta `bunx playwright install chromium`, inicia `bun run preview --port 4175` y usa `node scripts/smoke.mjs` desde otra terminal. El script también admite una URL como primer argumento.

## Despliegue

El sitio se publica con Cloudflare Workers Static Assets. Ejecuta `bun run build` y `bunx wrangler@4.170.0 deploy` desde una cuenta con acceso al dominio.
