import Link from "next/link";
import type { ReactElement } from "react";

export default function NotFound(): ReactElement {
  return (
    <section className="relative flex min-h-[calc(100svh-4.5rem)] items-center overflow-hidden py-20">
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-60 [mask-image:radial-gradient(circle_at_50%_45%,black,transparent_78%)]"
      />
      <div className="container-page relative">
        <div className="mx-auto flex max-w-2xl flex-col items-center text-center">
          <div className="relative mb-8 inline-flex h-44 w-44 items-center justify-center">
            <div
              aria-hidden="true"
              className="orbital absolute inset-0 rounded-full border border-dashed border-line-strong"
            />
            <div
              aria-hidden="true"
              className="absolute inset-8 rounded-full border border-primary/40"
            />
            <span className="font-display text-6xl font-bold tracking-[-0.05em] text-ink">404</span>
            <span
              aria-hidden="true"
              className="absolute top-3 right-8 h-3 w-3 rounded-full bg-cyan"
            />
            <span
              aria-hidden="true"
              className="absolute bottom-8 left-4 h-5 w-5 rounded-md bg-coral"
            />
          </div>
          <span className="eyebrow mb-4">Fuera de la línea de tiempo</span>
          <h1 className="font-display text-4xl leading-[1.02] font-bold tracking-[-0.04em] text-balance text-ink sm:text-5xl">
            Esta escena no existe.
          </h1>
          <p className="mt-5 max-w-lg text-base leading-relaxed text-muted">
            La ruta que buscas salió del guion o nunca estuvo en la timeline. Vuelve al inicio o
            explora las recetas disponibles.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-3">
            <Link href="/" className="btn btn-primary">
              Volver al inicio
            </Link>
            <Link href="/recetas" className="btn btn-secondary">
              Ver recetas
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
