export interface Recipe {
  slug: string;
  index: string;
  title: string;
  category: string;
  summary: string;
  description: string;
  code: string;
  actionLabel: string;
  hint?: string;
}

export const RECIPES: Recipe[] = [
  {
    slug: "split-stagger",
    index: "01",
    title: "Entrada tipográfica",
    category: "Texto",
    summary: "SplitText + stagger",
    description:
      "El titular se divide en caracteres y entra con un escalonado corto. El texto completo queda accesible mediante aria-label.",
    actionLabel: "Reproducir",
    code: `import { SplitText } from "gsap/SplitText";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

useGSAP(() => {
  const split = SplitText.create(".headline", {
    type: "words,chars",
    aria: "auto",
  });

  const tl = gsap.timeline({ paused: true }).from(split.chars, {
    yPercent: 120,
    opacity: 0,
    duration: 0.7,
    stagger: 0.035,
    ease: "power3.out",
  });

  tl.progress(1).pause();

  ScrollTrigger.create({
    trigger: ".headline",
    start: "top 85%",
    once: true,
    onEnter: () => tl.restart(),
  });

  return () => split.revert();
}, { scope });`,
  },
  {
    slug: "scroll-reveal",
    index: "02",
    title: "Revelado al hacer scroll",
    category: "Scroll",
    summary: "ScrollTrigger once",
    description:
      "Tres tarjetas aparecen cuando el bloque entra en el viewport. La animación se ejecuta una sola vez y se puede repetir a mano.",
    actionLabel: "Reproducir",
    code: `import { ScrollTrigger } from "gsap/ScrollTrigger";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

useGSAP(() => {
  gsap.from(".reveal-card", {
    y: 28,
    opacity: 0,
    duration: 0.7,
    stagger: 0.12,
    ease: "power3.out",
    scrollTrigger: {
      trigger: ".reveal-grid",
      start: "top 80%",
      once: true,
    },
  });
}, { scope });`,
  },
  {
    slug: "scroll-scrub",
    index: "03",
    title: "Progreso con scrub",
    category: "Scroll",
    summary: "ScrollTrigger scrub",
    description:
      "Una barra, una órbita y un porcentaje avanzan ligados al paso de la tarjeta por la pantalla. El botón reproduce el mismo recorrido sin hacer scroll.",
    actionLabel: "Reproducir",
    code: `const state = { value: 0 };

const render = (value) => {
  bar.style.transform = "scaleX(" + value + ")";
  percent.textContent = Math.round(value * 100) + "%";
};

gsap.to(state, {
  value: 1,
  ease: "none",
  onUpdate: () => render(state.value),
  scrollTrigger: {
    trigger: ".scrub-demo",
    start: "top 80%",
    end: "bottom 20%",
    scrub: 0.4,
  },
});`,
  },
  {
    slug: "draw-svg",
    index: "04",
    title: "Trazo de una órbita",
    category: "SVG",
    summary: "DrawSVGPlugin",
    description:
      "DrawSVGPlugin dibuja el recorrido de un trazo SVG y revela los nodos al final. Los colores salen de los tokens del tema.",
    actionLabel: "Reproducir",
    code: `import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, DrawSVGPlugin);

useGSAP(() => {
  gsap.fromTo(
    ".orbit-path",
    { drawSVG: "0%" },
    {
      drawSVG: "100%",
      duration: 1.4,
      stagger: 0.12,
      ease: "power2.inOut",
    },
  );
}, { scope });`,
  },
  {
    slug: "motion-path",
    index: "05",
    title: "Recorrido por ruta",
    category: "SVG",
    summary: "MotionPathPlugin",
    description:
      "Un satélite recorre una trayectoria Bézier con autoRotate. El path define dirección, curvatura y orientación sin keyframes manuales.",
    actionLabel: "Reproducir",
    code: `import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, MotionPathPlugin);

useGSAP(() => {
  gsap.to(".satellite", {
    duration: 1.8,
    ease: "power1.inOut",
    motionPath: {
      path: ".trajectory",
      align: ".trajectory",
      alignOrigin: [0.5, 0.5],
      autoRotate: true,
    },
  });
}, { scope });`,
  },
  {
    slug: "counter",
    index: "06",
    title: "Cifras animadas",
    category: "Datos",
    summary: "Tween + snap",
    description:
      "GSAP anima un objeto numérico y actualiza el DOM con snap entero. El resultado usa tabular-nums para que el ancho no baile.",
    actionLabel: "Reproducir",
    code: `const value = { fps: 0 };
const output = document.querySelector(".counter-output");

gsap.to(value, {
  fps: 60,
  duration: 1.2,
  ease: "power2.out",
  snap: { fps: 1 },
  onUpdate: () => {
    output.textContent = String(value.fps);
  },
});`,
  },
  {
    slug: "flip-sort",
    index: "07",
    title: "Reordenar con Flip",
    category: "Layout",
    summary: "Flip.getState / Flip.from",
    description:
      "El estado del DOM cambia de verdad y Flip anima la transición entre posiciones. El orden nuevo se anuncia con aria-live.",
    actionLabel: "Reordenar",
    code: `import { Flip } from "gsap/Flip";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, Flip);

const reorder = () => {
  const cards = gsap.utils.toArray(".flip-card");
  const state = Flip.getState(cards);
  setOrder((current) => [...current].reverse());

  requestAnimationFrame(() => {
    Flip.from(state, {
      duration: 0.7,
      ease: "power3.inOut",
      stagger: 0.05,
      absolute: true,
    });
  });
};`,
  },
  {
    slug: "drag-inertia",
    index: "08",
    title: "Arrastrar con inercia",
    category: "Gestos",
    summary: "Draggable + InertiaPlugin",
    description:
      "Una ficha se arrastra dentro de un escenario acotado y conserva la inercia al soltarla. También se mueve con flechas y se centra con R.",
    actionLabel: "Restablecer",
    hint: "Arrastra la ficha, usa las flechas del teclado o pulsa R para centrarla.",
    code: `import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin);

useGSAP(() => {
  const [instance] = Draggable.create(".drag-card", {
    type: "x,y",
    bounds: ".drag-stage",
    edgeResistance: 0.75,
    inertia: true,
  });

  return () => instance.kill();
}, { scope });`,
  },
];

export function getRecipeBySlug(slug: string): Recipe | undefined {
  return RECIPES.find((recipe) => recipe.slug === slug);
}
