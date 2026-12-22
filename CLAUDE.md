# CLAUDE.md

Este archivo brinda orientación a Claude Code (claude.ai/code) para trabajar con el código de este repositorio.

@AGENTS.md

## Comandos

```bash
npm run dev          # servidor de desarrollo en http://localhost:3000
npm run build
npm run lint         # todo el repo; un solo archivo: npx eslint src/ruta/archivo.ts
npx tsc --noEmit     # chequeo de tipos

npm run db:generate  # crea migraciones SQL en ./drizzle a partir de src/db/schema.ts
npm run db:migrate   # aplica las migraciones
npm run db:push      # sincroniza el esquema directamente, sin archivos de migración
npm run db:seed      # carga el catálogo inicial; repetible, omite slugs existentes
npm run db:studio
```

No hay un test runner configurado.

## Entorno

Copiar `.env.example` a `.env.local` y definir `DATABASE_URL` (Neon, URL con pooling), `BETTER_AUTH_SECRET` y `BETTER_AUTH_URL`. `src/db/index.ts` lanza un error al importarse si falta `DATABASE_URL`, así que todo lo que importe `db` o `auth` falla sin ella. `npm run build` consulta la DB: necesita las migraciones aplicadas y al menos un producto (`generateStaticParams` no puede devolver una lista vacía).

## Arquitectura

Next.js App Router + Drizzle ORM sobre Neon Postgres + Better Auth. Alias de importación: `@/*` → `src/*`.

Flujo de una petición de auth: `src/lib/auth-client.ts` (navegador) → `src/app/api/auth/[...all]/route.ts` → `src/lib/auth.ts` → `src/db/index.ts` → Neon.

- **Auth de servidor vs. cliente**: usar `auth` de `@/lib/auth` solo en código de servidor (arrastra el cliente de DB); los componentes de cliente usan `authClient` de `@/lib/auth-client`.
- **`nextCookies()`** en `auth.ts` permite que las Server Actions definan cookies de sesión. Mantenerlo al final del array `plugins`.
- **Esquema**: `src/db/schema.ts` es el único punto de entrada tanto para el cliente en runtime como para drizzle-kit. Las tablas definidas en otros archivos deben reexportarse desde ahí. Las tablas de Better Auth están pensadas para generarse en `src/db/auth-schema.ts` (el comando está en el comentario de `schema.ts`).
- **Sin transacciones interactivas**: el driver `neon-http` lanza un error con `db.transaction()`. Usar `db.batch()` para escrituras atómicas, o cambiar de driver si una transacción necesita lógica entre consultas.
- **Cache Components está activado** (`cacheComponents` y `partialPrefetching` en `next.config.ts`): la obtención de datos es dinámica por defecto y el caché es opt-in mediante `use cache`. No se admiten exports `runtime` de segmento de ruta. La navegación en el cliente oculta las rutas anteriores en lugar de desmontarlas, por lo que el estado de los componentes persiste.
- **Tailwind 4** corre mediante una regla de loader de Turbopack en `next.config.ts`, no con PostCSS. No hay archivo de configuración de Tailwind; los tokens del tema están en `@theme`, en `src/app/globals.css`.

## Estado actual

Andamiaje inicial; actualizar esta sección a medida que cambie. El esquema tiene `categories` y `products` (precio en centavos de USD, stock como columna); faltan las tablas de Better Auth y `auth.ts` no habilita ningún método de inicio de sesión. La página de inicio y el detalle de producto (`/productos/[slug]`) leen los productos de la DB con `src/lib/products.ts` (`use cache`, revalida cada minuto); colecciones y fotos editoriales son estáticas, en `src/lib/home-content.ts`. Fotos: Unsplash. No hay ruta de listado de productos. Las rutas `/colecciones/*`, `/cuenta` y `/bolsa` están enlazadas pero sin construir: muestran `not-found.tsx`.
