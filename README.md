# GSAP Motion Lab

Ejemplo moderno y didáctico de **GSAP** con **Next.js 16**, **React 19** y **TypeScript**. El repositorio original era una sola página en Pages Router con JavaScript, GSAP 3.0, `react-transition-group` y Sass 1.29; ahora es un laboratorio de movimiento con cuatro rutas, ocho recetas interactivas, un playground de timelines y una guía técnica.

## Stack

- **Next.js 16.5.3** — App Router, Turbopack, SSG para todas las rutas y `output: "standalone"`.
- **React 19.3.1** + **React DOM 19.3.1**.
- **TypeScript 7.1.2** en modo estricto (`noUncheckedIndexedAccess` incluido).
- **GSAP 3.15.1** + **`@gsap/react` 2.1.2** (`useGSAP`).
- **Plugins GSAP por módulo:** SplitText, ScrollTrigger, DrawSVGPlugin, MotionPathPlugin, Flip, Draggable e InertiaPlugin.
- **Tailwind CSS 4.3.5** CSS-first con `@tailwindcss/postcss` y tokens semánticos (sin Sass).
- **@heroicons/react 2.2.0** para iconografía de interfaz.
- **Fuentes locales con `next/font/local`:** Syne (display), DM Sans (texto) y JetBrains Mono (código), en WOFF2 variable con subset latino.
- **Calidad:** Oxlint 1.100.0, Oxfmt 0.85.0, Vitest 5.1.2, Testing Library, Playwright 1.66.1, `@axe-core/playwright` 4.14.1.
- **Node.js 26.15.1** y **npm 12.2.3**.

## Rutas

| Ruta                                                                        | Descripción                                                                                                                                                     |
| --------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `/`                                                                         | Hero cinético con SplitText, historia con ScrollTrigger (pin/scrub en desktop, apilada en móvil), recetas destacadas, teaser del laboratorio, principios y CTA. |
| `/recetas`                                                                  | Ocho recetas interactivas con botón de reproducción, explicación y código desplegable.                                                                          |
| `/laboratorio`                                                              | Timeline configurable con presets, controles de reproducción, código TSX generado y persistencia local.                                                         |
| `/como-funciona`                                                            | Guía técnica: islas servidor/cliente, `useGSAP`, plugins, ScrollTrigger, accesibilidad y rendimiento.                                                           |
| `not-found`                                                                 | 404 de marca («Esta escena no existe»).                                                                                                                         |
| `robots.txt`, `sitemap.xml`, `manifest.webmanifest`, `og-image.png`, iconos | Metadata Routes y activos sociales generados.                                                                                                                   |

Se eliminó `/api/hello` del ejemplo original: el sitio es completamente estático y sin backend.

## Inicio rápido

Requisitos: Node.js 26.15.1 y npm 12.2.3.

```bash
npm ci
npm run dev
```

Abre `http://localhost:3000`.

### Scripts

```bash
npm run dev            # desarrollo con Turbopack
npm run build          # build de producción
npm run start          # servir el build (en local; ver nota de standalone)
npm run typecheck      # next typegen && tsc --noEmit
npm run lint           # Oxlint
npm run format         # Oxfmt --write
npm run format:check   # Oxfmt --check
npm run test           # Vitest: 23 pruebas unitarias/de integración
npm run test:watch     # Vitest en modo watch
npm run test:e2e       # Playwright: Chromium, Firefox y WebKit (51 pruebas)
npm run audit          # npm audit --audit-level=moderate
npm run check          # formato + lint + tipos + tests + build
```

> En esta máquina WebKit necesita `PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1` porque las librerías del bundle están instaladas fuera del repo:
>
> ```bash
> PLAYWRIGHT_SKIP_VALIDATE_HOST_REQUIREMENTS=1 npm run test:e2e
> ```

## Arquitectura

```text
src/
├── app/
│   ├── layout.tsx              # fuentes locales, metadatos, script anti-FOUC y shell
│   ├── page.tsx                # home + JSON-LD WebSite
│   ├── globals.css             # Tailwind 4, tokens dark/light y componentes base
│   ├── recetas/page.tsx
│   ├── laboratorio/page.tsx
│   ├── como-funciona/page.tsx
│   ├── not-found.tsx / error.tsx
│   ├── robots.ts / sitemap.ts / manifest.ts
│   ├── icon.svg / apple-icon.png
├── components/
│   ├── layout/                 # SiteHeader, drawer <dialog>, SiteFooter, ThemeToggle, SiteShell
│   ├── home/                   # HeroKinetic, ScrollStory, RecipesTeaser, LabTeaser, Principles, CtaBanner
│   ├── recipes/                # 8 islas cliente, una por receta
│   ├── lab/                    # LabPlayground, LabControls, LabCode
│   ├── providers/              # ThemeProvider (useSyncExternalStore)
│   └── ui/                     # BrandMark, BrandLogo, SectionHeading, Reveal, CodeBlock, GithubIcon
├── content/                    # site, home, recipes, how-it-works, seo
├── lib/                        # gsap, theme, lab-settings, codegen, site, use-reduced-motion
└── fonts/                      # WOFF2 + licencias OFL de Syne, DM Sans y JetBrains Mono
public/
├── favicon.ico
├── icons/icon-192.png, icon-512.png
└── og-image.png                # 1200×630 generado con Playwright
```

### Integración GSAP + React

- **Servidor primero:** las páginas, el contenido y el layout son Server Components. Solo las piezas que animan llevan `"use client"`: hero, historia de scroll, demos de `/recetas`, laboratorio, drawer y toggle de tema.
- **`useGSAP` con scope:** cada isla crea sus timelines dentro de `useGSAP` con `scope` y limpia automaticamente tweens, ScrollTriggers y SplitText al desmontar. En handlers se usan refs y `contextSafe`/cleanup explícito cuando corresponde.
- **Sin `react-transition-group`:** las transiciones se orquestan con timelines GSAP. Se eliminó también `ScrollSmoother`: el scroll es el nativo del navegador.
- **Plugins bajo demanda:** cada receta importa y registra solo su plugin; la home inicial no incluye Flip, Draggable, MotionPath ni DrawSVG.
- **ScrollTrigger:** la historia de la home fija y hace scrub solo en desktop con `gsap.matchMedia("(min-width: 768px) and (prefers-reduced-motion: no-preference)")`; tras cargar las fuentes se llama a `ScrollTrigger.refresh()`. Los reveals usan `once: true`.
- **SSR seguro:** el HTML inicial contiene todo el texto legible; las timelines parten de su estado final y solo se reproducen automáticamente si el sistema no pide movimiento reducido.
- **Sin hydration mismatch:** el tema se aplica con un script inline antes del primer paint y `ThemeProvider` usa `useSyncExternalStore`; el laboratorio lee `localStorage` después de montar.

### Recetas (`/recetas`)

1. **Entrada tipográfica** — SplitText por palabras/caracteres, stagger y `aria: "auto"`.
2. **Revelado al hacer scroll** — ScrollTrigger `once: true` y stagger en tarjetas.
3. **Progreso con scrub** — barra, órbita y porcentaje ligados al scroll; botón para reproducir el recorrido.
4. **Trazo de una órbita** — DrawSVGPlugin sobre paths y nodos SVG.
5. **Recorrido por ruta** — MotionPathPlugin con `autoRotate` sobre una trayectoria Bézier.
6. **Cifras animadas** — tween de objeto con `snap` entero y `tabular-nums`; el valor accesible es estático para evitar anuncios por fotograma.
7. **Reordenar con Flip** — cambio real del orden del DOM animado con `Flip.getState`/`Flip.from`; orden anunciado con `aria-live`.
8. **Arrastrar con inercia** — Draggable + InertiaPlugin en escenario acotado; alternativa con flechas y tecla `R`, más botón Restablecer.

### Laboratorio (`/laboratorio`)

- Controles: duración (`0.2–2.5 s`), retardo (`0–1 s`), easing (5 curvas), stagger (`0–0.25 s`), repeticiones (`0`, `1`, `2`, ∞), yoyo y velocidad (`0.5×`, `1×`, `2×`).
- Presets: Suave, Rebote, Elástico y Escalonado.
- Transporte: Reproducir, Pausar, Invertir y Reiniciar; barra de progreso con `role="progressbar"` y `aria-valuenow`.
- Código TSX generado con `buildTimelineCode(settings)` y botón Copiar con feedback `Copiado`.
- Persistencia en `localStorage` con la clave `gsap-lab-settings`, validación defensiva de rangos y reset.
- **Sin autoplay:** la escena arranca en su estado final; solo se mueve al pulsar un control.

### Movimiento accesible

- `prefers-reduced-motion: reduce` desactiva el autoplay del hero, los ScrollTriggers de animación, el pin de la historia y los reveals; el contenido queda visible y las recetas muestran su estado final.
- Las demos manuales y el laboratorio siguen disponibles mediante botones explícitos; en el laboratorio se muestra un aviso cuando el movimiento reducido está activo.
- Skip link, landmarks, un `<h1>` por página, foco visible, foco en regiones de código con scroll, contraste AA en tema oscuro y claro y drawer móvil con `<dialog>` nativo (Escape y retorno de foco).
- **axe:** 0 violaciones en `/`, `/recetas`, `/laboratorio` y `/como-funciona` en tema oscuro, y en `/` y `/laboratorio` en tema claro.

## Diseño y temas

- Dirección **«Mesa de animación»**: tinta `#0A0C0B`, superficie `#111614`, crema `#F3EFE4`, lima `#C7F53D`, coral `#FF7448` y cian `#6BD9FF`; el tema claro usa papel `#F6F2E8`, verde bosque `#2F6B17`, coral `#B8431F` y cian `#0B6E8A`.
- Tema oscuro por defecto con fallback a `prefers-color-scheme` si no hay preferencia guardada; toggle persistente en `localStorage` bajo `gsap-lab-theme` y script anti-FOUC.
- Syne, DM Sans y JetBrains Mono son fuentes OFL autohospedadas; las licencias están en `src/fonts/licenses/`. No hay peticiones a Google Fonts en runtime.
- Todo el arte es SVG/CSS generativo; no hay fotos de stock ni recursos de plantilla. La imagen OG, iconos PWA, favicon y apple-icon se generaron localmente.

## SEO, seguridad y rendimiento

- Metadatos por ruta con `metadataBase` desde `NEXT_PUBLIC_SITE_URL` (default `https://with-gsap.vercel.app`), canonical, Open Graph/Twitter, `og-image.png` 1200×630, iconos, manifest, `robots.txt`, `sitemap.xml` y JSON-LD `WebSite` sin datos inventados.
- Cabeceras: `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options` y HSTS en producción; `poweredByHeader: false`; enlaces externos con `rel="noopener noreferrer"`.
- Sin cookies, analítica ni backend; el laboratorio solo usa `localStorage`.
- **Presupuesto medido** en build de producción con Playwright (local, `transferSize`): home móvil **~430 KB** (HTML 15,2 KB + recursos 415,0 KB: fuentes 138,6 KB, JS 248,2 KB, CSS 10,3 KB, fetch 17,8 KB) y escritorio **~439 KB**; `/recetas` ~416 KB, `/laboratorio` ~375 KB, `/como-funciona` ~377 KB en móvil. Todas por debajo del objetivo de 500 KB.

## Pruebas y CI

- **Vitest (23 pruebas):** helpers de tema, `lab-settings`, `codegen`, contenido/SEO, `ThemeToggle`, `LabPlayground` (controles, presets, persistencia, copia, cleanup de timeline).
- **Playwright (51 pruebas = 17 casos × 3 navegadores):** home, reduced-motion, drawer móvil, tema persistente, overflow en 360/390/768, recetas (SplitText, ScrollTrigger, scrub, contador, Flip, arrastre con teclado), laboratorio (controles, persistencia, copia, transporte, reduced-motion), SEO/assets/cabeceras/404 y axe en oscuro y claro.
- **CI:** `.github/workflows/ci.yml` ejecuta `npm ci`, `npm run check` y Playwright en Chromium con Node 26. Los tres navegadores se validan localmente.

## Variables de entorno y despliegue

Copia `.env.example` si necesitas cambiar la URL canónica:

```bash
NEXT_PUBLIC_SITE_URL=https://with-gsap.vercel.app
```

La URL se evalúa en build porque todas las páginas y metadatos son estáticos; en Docker se pasa con `--build-arg NEXT_PUBLIC_SITE_URL=...`. No hay secretos ni variables obligatorias. El proyecto incluye `Dockerfile` multi-stage con Node 26 y salida standalone, `.dockerignore` y `vercel.json` con cabeceras de seguridad. Consulta [`docs/DEPLOYMENT.md`](docs/DEPLOYMENT.md) para Vercel, Docker y Azure Container Apps.

## Legado y licencias

- Se eliminaron los archivos antiguos del ejemplo de Vercel: Pages Router en JavaScript, `components/*.js`, `App.scss`, `react-transition-group`, `public/vercel.svg`, favicon de plantilla y `/api/hello`. La comparación antiguo/nuevo vive como documentación en `/como-funciona`.
- **GSAP** se usa bajo su [licencia estándar](https://gsap.com/standard-license/); todos los plugins utilizados están incluidos en GSAP 3.15.1.
- **Fuentes:** Syne, DM Sans y JetBrains Mono bajo SIL Open Font License; textos en `src/fonts/licenses/`.
- El repositorio original no incluía archivo `LICENSE`; no se añadió ninguno para no tomar esa decisión por el propietario.
