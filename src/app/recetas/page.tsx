/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Las regiones de código con scroll deben recibir foco para navegar con teclado. */
import { ChevronDownIcon } from "@heroicons/react/24/outline";
import type { Metadata } from "next";
import type { ComponentType, ReactElement } from "react";

import { CounterDemo } from "@/components/recipes/counter-demo";
import { DragInertiaDemo } from "@/components/recipes/drag-inertia-demo";
import { DrawSvgDemo } from "@/components/recipes/draw-svg-demo";
import { FlipSortDemo } from "@/components/recipes/flip-sort-demo";
import { MotionPathDemo } from "@/components/recipes/motion-path-demo";
import { ScrollRevealDemo } from "@/components/recipes/scroll-reveal-demo";
import { ScrollScrubDemo } from "@/components/recipes/scroll-scrub-demo";
import { SplitStaggerDemo } from "@/components/recipes/split-stagger-demo";
import { RECIPES } from "@/content/recipes";
import { SITE_DESCRIPTION } from "@/lib/site";

export const metadata: Metadata = {
  title: "Recetas",
  description:
    "Ocho recetas interactivas de GSAP con Next.js y React: SplitText, ScrollTrigger, DrawSVG, MotionPath, Flip, Draggable, contadores y más.",
  alternates: {
    canonical: "/recetas",
  },
  openGraph: {
    title: "Recetas | GSAP Motion Lab",
    description: "Ocho patrones de animación con GSAP, código incluido y movimiento accesible.",
    url: "/recetas",
  },
};

const DEMOS: Record<string, ComponentType<{ title: string }>> = {
  "split-stagger": SplitStaggerDemo,
  "scroll-reveal": ScrollRevealDemo,
  "scroll-scrub": ScrollScrubDemo,
  "draw-svg": DrawSvgDemo,
  "motion-path": MotionPathDemo,
  counter: CounterDemo,
  "flip-sort": FlipSortDemo,
  "drag-inertia": DragInertiaDemo,
};

export default function RecetasPage(): ReactElement {
  return (
    <div className="py-14 sm:py-20">
      <div className="container-page">
        <header className="max-w-3xl">
          <span className="eyebrow">Recetario GSAP</span>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-balance text-ink">
            Ocho recetas para animar con intención.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {SITE_DESCRIPTION} Cada receta muestra su estado final sin JavaScript, se reproduce a
            mano con un botón explícito y desactiva su autoplay si tu sistema pide movimiento
            reducido.
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip chip-accent">8 islas cliente</span>
            <span className="chip">Plugin por receta</span>
            <span className="chip">Código desplegable</span>
            <span className="chip">Reproducción accesible</span>
          </div>
        </header>

        <section aria-label="Listado de recetas" className="mt-10 grid gap-5 lg:grid-cols-2">
          {RECIPES.map((recipe) => {
            const Demo = DEMOS[recipe.slug];
            if (!Demo) return null;

            return (
              <article key={recipe.slug} id={recipe.slug} className="recipe-card">
                <header>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-mono text-[0.68rem] tracking-[0.1em] text-muted uppercase">
                      {recipe.index} · {recipe.category}
                    </span>
                    <span className="chip">{recipe.summary}</span>
                  </div>
                  <h2 className="mt-2 font-display text-2xl font-bold tracking-[-0.025em] text-ink">
                    {recipe.title}
                  </h2>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{recipe.description}</p>
                </header>

                <Demo title={recipe.title} />

                <details className="recipe-code">
                  <summary>
                    <ChevronDownIcon aria-hidden="true" className="h-4 w-4" />
                    Ver código
                  </summary>
                  <div
                    className="code-scroll"
                    role="region"
                    aria-label={`Código de ${recipe.title}`}
                    tabIndex={0}
                  >
                    <pre>
                      <code>{recipe.code}</code>
                    </pre>
                  </div>
                </details>
              </article>
            );
          })}
        </section>
      </div>
    </div>
  );
}
