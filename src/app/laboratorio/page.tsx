import type { Metadata } from "next";
import type { ReactElement } from "react";

import { LabPlayground } from "@/components/lab/lab-playground";

export const metadata: Metadata = {
  title: "Laboratorio",
  description:
    "Playground de timelines GSAP: ajusta duración, retardo, easing, stagger, repeticiones, yoyo y velocidad, copia el código TSX y guarda tus ajustes.",
  alternates: {
    canonical: "/laboratorio",
  },
  openGraph: {
    title: "Laboratorio | GSAP Motion Lab",
    description: "Ajusta una timeline GSAP real y copia el código generado.",
    url: "/laboratorio",
  },
};

export default function LaboratorioPage(): ReactElement {
  return (
    <div className="py-14 sm:py-20">
      <div className="container-page">
        <header className="max-w-3xl">
          <span className="eyebrow">Playground de timelines</span>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-balance text-ink">
            Ajusta la curva. Mira el resultado.
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            Una timeline real de GSAP con controles en vivo. Cambia los parámetros, pulsa reproducir
            y copia el código TSX generado. Los ajustes quedan guardados en tu navegador y la
            animación nunca arranca sola.
          </p>
        </header>

        <LabPlayground />
      </div>
    </div>
  );
}
