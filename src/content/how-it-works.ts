export const HOW_IT_WORKS = {
  hero: {
    eyebrow: "Guía técnica",
    title: "Cómo se integra GSAP sin pelear con React.",
    description:
      "El ejemplo original animaba con useEffect, referencias sueltas y react-transition-group. Así se ve el mismo problema resuelto con Next.js 16, React 19 y useGSAP.",
  },
  islands: {
    title: "Servidor primero, movimiento en islas",
    description:
      "Las rutas, el contenido y la mayor parte del layout son Server Components. El HTML inicial ya contiene todo el texto y se indexa sin ejecutar JavaScript. Solo las piezas que necesitan una timeline se marcan como cliente.",
    server: [
      "Layout, header estático y footer",
      "Contenido de /, /recetas, /laboratorio y /como-funciona",
      "Metadatos, sitemap, robots, manifest y JSON-LD",
      "Tarjetas, textos, código y enlaces",
    ],
    client: [
      "Hero cinético e historia con ScrollTrigger",
      "Las ocho demos de /recetas",
      "Playground y controles de /laboratorio",
      "Drawer móvil, toggle de tema y controles de reproducción",
    ],
  },
  lifecycle: {
    title: "Ciclo de vida: de useEffect a useGSAP",
    description:
      "useGSAP es un reemplazo de useEffect/useLayoutEffect que crea un gsap.context() con scope y revierte automáticamente tweens, timelines, ScrollTriggers y SplitText al desmontar. En los handlers se usa contextSafe para que las animaciones creadas después también entren en el contexto.",
    oldLabel: "Antes · ejemplo original",
    newLabel: "Ahora · isla cliente con cleanup",
    oldCode: `import { CSSTransition } from "react-transition-group";
import { gsap } from "gsap";

const onEnter = (node) => {
  gsap.from(
    [node.children[0].firstElementChild, node.children[0].lastElementChild],
    0.6,
    { y: 30, delay: 0.6, ease: "power3.InOut", opacity: 0 }
  );
};

// useRef sin .current, firmas antiguas, sin gsap.context()
// y onExit inalcanzable porque CSSTransition siempre recibe in={true}.`,
    newCode: `"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function Intro() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(".intro-line", {
        y: 48,
        opacity: 0,
        stagger: 0.12,
        ease: "power3.out",
        scrollTrigger: {
          trigger: scope.current,
          start: "top 80%",
          once: true,
        },
      });
    });

    return () => mm.revert();
  }, { scope });

  return <div ref={scope}>...</div>;
}`,
  },
  plugins: {
    title: "Plugins bajo demanda",
    description:
      "GSAP 3.15.1 incluye todos los plugins bajo la licencia estándar. Cada módulo registra solo lo que necesita para que el bundle inicial no cargue Flip, Draggable o DrawSVG si la ruta no los usa.",
    rows: [
      {
        name: "SplitText",
        use: "Divide titulares en líneas, palabras o caracteres accesibles.",
        where: "Hero y receta 01",
      },
      {
        name: "ScrollTrigger",
        use: "Sincroniza timelines con el scroll, sin secuestrarlo.",
        where: "Home, recetas y guía",
      },
      {
        name: "Flip",
        use: "Anima cambios reales de layout entre estados del DOM.",
        where: "Receta 07",
      },
      {
        name: "Draggable + InertiaPlugin",
        use: "Arrastre acotado con inercia y resistencia en los bordes.",
        where: "Receta 08",
      },
      {
        name: "MotionPathPlugin",
        use: "Mueve elementos a lo largo de un path SVG.",
        where: "Receta 05",
      },
      {
        name: "DrawSVGPlugin",
        use: "Dibuja trazos SVG de forma progresiva.",
        where: "Receta 04",
      },
    ],
  },
  scroll: {
    title: "ScrollTrigger sin secuestrar el scroll",
    bullets: [
      "Se usa el scroll nativo del navegador: nada de ScrollSmoother ni contenedores con scroll simulado.",
      "El pin de la historia de la home solo se activa en desktop con gsap.matchMedia(); en móvil los pasos se apilan.",
      "Con prefers-reduced-motion: reduce los ScrollTrigger de animación no se crean; el contenido queda en su estado final.",
      "Tras cargar las fuentes se llama a ScrollTrigger.refresh() para recalcular posiciones sin saltos.",
      "Los triggers de entrada usan once: true; los botones de reproducción son controles explícitos del usuario.",
    ],
  },
  accessibility: {
    title: "Movimiento accesible por defecto",
    bullets: [
      "El HTML renderizado en servidor contiene todo el contenido legible, aunque JavaScript falle o esté desactivado.",
      "prefers-reduced-motion desactiva autoplay y animaciones de scroll; las demos muestran su estado final.",
      "Las animaciones manuales solo se ejecutan cuando la persona pulsa Reproducir, Reordenar o Restablecer.",
      "Los controles del laboratorio son inputs y botones nativos con etiquetas asociadas y foco visible.",
      "Los cambios de orden del ejercicio Flip se anuncian con aria-live; el arrastre tiene alternativa con flechas y R.",
      "Se evita animar propiedades de layout: el foco está en transform y opacity.",
    ],
  },
  performance: {
    title: "Rendimiento con presupuesto",
    bullets: [
      "Fuentes variables autohospedadas (Syne, DM Sans y JetBrains Mono) en WOFF2, sin peticiones a Google Fonts en runtime.",
      "Arte generativo con CSS y SVG: sin fotos de stock ni imágenes pesadas de plantilla.",
      "Plugins importados por isla; el bundle inicial de la home no incluye Flip, Draggable, MotionPath ni DrawSVG.",
      "Animaciones sobre transform y opacity para mantenerse en el compositor.",
      "Objetivo medido en CI local: menos de 500 KB de transferencia inicial en móvil para la home.",
    ],
  },
  links: {
    title: "Referencias útiles",
    description: "Documentación oficial para profundizar en cada pieza de la integración.",
  },
} as const;
