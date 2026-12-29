export const HOME_CONTENT = {
  hero: {
    eyebrow: "GSAP 3.15 · Next.js 16 · React 19",
    title: "Movimiento que explica, no solo decora.",
    description:
      "Un laboratorio práctico de animación web con GSAP y Next.js. Ocho recetas, una timeline configurable y el patrón correcto para integrar movimiento en React sin fugas ni saltos.",
    primaryCta: { label: "Explorar recetas", href: "/recetas" },
    secondaryCta: { label: "Abrir laboratorio", href: "/laboratorio" },
    note: "Contenido visible sin JavaScript. Movimiento reducido respetado de fábrica.",
    stageLabel: "Escena de demostración con formas geométricas y una línea de tiempo",
  },
  story: {
    eyebrow: "Anatomía de una secuencia",
    title: "Del primer frame al último scroll.",
    description:
      "Una buena animación no es una colección de efectos: es una secuencia con intención. En escritorio, esta historia se fija y avanza con el scroll; en móvil y con movimiento reducido, los pasos se apilan sin secuestrar la navegación.",
    steps: [
      {
        number: "01",
        key: "reveal",
        title: "Revelar",
        copy: "SplitText y un stagger corto presentan el mensaje. La jerarquía manda: primero se lee, después se mueve.",
      },
      {
        number: "02",
        key: "guide",
        title: "Guiar",
        copy: "ScrollTrigger sincroniza el ritmo con la lectura. El scrub acompaña al usuario sin bloquear su scroll.",
      },
      {
        number: "03",
        key: "transform",
        title: "Transformar",
        copy: "Flip y Draggable convierten la interacción en continuidad: el layout cambia, la identidad visual permanece.",
      },
    ],
    stageLabel: "Visualización de las tres fases: revelar, guiar y transformar",
  },
  recipesSection: {
    eyebrow: "Recetas",
    title: "Ocho patrones para tener a mano.",
    description:
      "Cada receta aísla un caso real de GSAP en una isla cliente, con su código, su botón de reproducción y su estado final accesible.",
    cta: { label: "Ver las ocho recetas", href: "/recetas" },
  },
  labTeaser: {
    eyebrow: "Laboratorio",
    title: "Ajusta la curva. Mira el resultado.",
    description:
      "Cambia duración, retardo, easing, stagger y velocidad en una timeline real. El código se actualiza mientras juegas y se guarda en tu navegador.",
    bullets: [
      "Cinco curvas de easing y cuatro presets",
      "Play, pausa, inversión y reinicio",
      "Código TSX generado y copiable",
      "Persistencia local sin cuenta ni cookies",
    ],
    cta: { label: "Abrir laboratorio", href: "/laboratorio" },
  },
  principles: {
    eyebrow: "Buenas prácticas",
    title: "Movimiento con criterio técnico.",
    description:
      "Las decisiones de arquitectura importan tanto como la curva de easing. Estas son las reglas que sigue cada demo.",
    items: [
      {
        icon: "islands",
        title: "Islas cliente mínimas",
        copy: "Las páginas y el contenido viven en Server Components. Solo los componentes que animan llevan “use client”.",
      },
      {
        icon: "cleanup",
        title: "Cleanup automático",
        copy: "useGSAP envuelve cada timeline en gsap.context() y revierte tweens, ScrollTriggers y listeners al desmontar.",
      },
      {
        icon: "plugins",
        title: "Plugins bajo demanda",
        copy: "Cada ruta registra solo los plugins que usa. SplitText, Flip o DrawSVG no viajan en el bundle de la home.",
      },
      {
        icon: "accessibility",
        title: "Movimiento accesible",
        copy: "prefers-reduced-motion desactiva autoplay y scroll animado; el contenido queda visible y cada demo se puede reproducir a mano.",
      },
    ],
    cta: { label: "Ver cómo funciona", href: "/como-funciona" },
  },
  cta: {
    eyebrow: "Siguiente paso",
    title: "¿Listo para animar con intención?",
    description:
      "Abre el laboratorio, cambia un easing y copia el patrón en tu propio proyecto. Sin dependencias ocultas ni backend.",
    primary: { label: "Abrir laboratorio", href: "/laboratorio" },
    secondary: { label: "Leer la guía técnica", href: "/como-funciona" },
  },
} as const;

export const FEATURED_RECIPE_SLUGS = ["split-stagger", "scroll-reveal", "flip-sort"] as const;
