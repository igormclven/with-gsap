# Despliegue de GSAP Motion Lab

El sitio es un proyecto Next.js 16 con todas las rutas estáticas (SSG) y `output: "standalone"`. No necesita backend, base de datos ni secretos. La única variable pública es `NEXT_PUBLIC_SITE_URL`, usada para canonical, sitemap, robots, Open Graph y JSON-LD; si no se define, se usa `https://with-gsap.vercel.app`.

## Variables de entorno

```bash
NEXT_PUBLIC_SITE_URL=https://tu-dominio.example
```

Configúrala en el entorno de producción/preview si tienes un dominio propio. Al ser `NEXT_PUBLIC_*`, queda visible en el navegador; no pongas secretos aquí.

> Importante: el proyecto genera todas las páginas y metadatos de forma estática, así que `NEXT_PUBLIC_SITE_URL` se evalúa **en tiempo de build**. En Vercel debes definirla antes de compilar; en Docker se pasa como `--build-arg` (ver abajo). Cambiarla solo en runtime no modifica el HTML estático ya generado.

## Vercel

1. Importa el repositorio `igormclven/with-gsap` en Vercel.
2. Framework Preset: **Next.js** (se detecta automáticamente).
3. Build Command: `npm run build`; Output: automático de Next.js.
4. Añade `NEXT_PUBLIC_SITE_URL` en Production y Preview.
5. `vercel.json` aplica cabeceras de seguridad adicionales equivalentes a `next.config.ts`.

## Docker (standalone)

El `Dockerfile` es multi-stage con `node:26-bookworm-slim`:

1. `deps`: `npm ci --no-audit --no-fund`.
2. `builder`: copia dependencias y ejecuta `npm run build`.
3. `runner`: imagen mínima con usuario no root `nextjs`, `public/`, `.next/standalone` y `.next/static`; expone el puerto `3000` y arranca `node server.js`.

```bash
docker build \
  --build-arg NEXT_PUBLIC_SITE_URL=https://tu-dominio.example \
  -t gsap-motion-lab:latest .
docker run --rm -p 3000:3000 gsap-motion-lab:latest
```

> Nota: con `output: "standalone"`, `next start` sirve para pruebas locales pero muestra un aviso; en producción usa el servidor standalone (como hace el Dockerfile) o Vercel.

### Probar el standalone localmente

```bash
npm run build
cp -r public .next/standalone/public
cp -r .next/static .next/standalone/.next/static
PORT=3000 HOSTNAME=127.0.0.1 node .next/standalone/server.js
```

## Azure Container Apps

1. Construye y publica la imagen en Azure Container Registry (o el registro que uses):
   ```bash
   docker build \
     --build-arg NEXT_PUBLIC_SITE_URL=https://tu-dominio.example \
     -t <registro>.azurecr.io/with-gsap:latest .
   docker push <registro>.azurecr.io/with-gsap:latest
   ```
2. Crea o actualiza la Container App con ingress externo, puerto de destino `3000` y la imagen anterior.
3. Si usas un dominio propio, pásalo como `--build-arg NEXT_PUBLIC_SITE_URL=...` al construir la imagen: los metadatos estáticos se generan en build.
4. Configura probes HTTP en `/` (por ejemplo, readiness `GET /` esperando `200`).
5. No hay secretos que inyectar.

Los scripts antiguos de Azure y las referencias a `azure/infrastructure` del repositorio original se retiraron porque eran inexistentes o contenían IDs hardcodeados.

## Integración continua

`.github/workflows/ci.yml` se ejecuta en `push` a `main` y en pull requests:

- Instala Node según `.nvmrc` (`26.15.1`) y ejecuta `npm ci`.
- Ejecuta `npm run check` (formato, lint, tipos, 23 pruebas unitarias y build).
- Instala Chromium con dependencias del sistema y ejecuta Playwright (`--project=chromium`).

En local, para validar los tres navegadores:

```bash
npm run check
PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 npm run test:e2e
npm run audit
```

## Comprobación posterior al despliegue

- `/`, `/recetas`, `/laboratorio`, `/como-funciona` responden `200`.
- `/no-existe` y `/api/hello` responden `404`.
- `/robots.txt`, `/sitemap.xml`, `/manifest.webmanifest`, `/og-image.png`, `/icon.svg` y `/apple-icon.png` responden `200`.
- El canonical y el sitemap usan el dominio configurado en `NEXT_PUBLIC_SITE_URL`.
- Las cabeceras `X-Content-Type-Options`, `Referrer-Policy`, `X-Frame-Options` y `Permissions-Policy` están presentes y `X-Powered-By` no aparece.
