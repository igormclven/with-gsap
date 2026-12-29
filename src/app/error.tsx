"use client";

import { ArrowPathIcon, ExclamationTriangleIcon } from "@heroicons/react/24/outline";
import type { ReactElement } from "react";

export default function ErrorPage({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}): ReactElement {
  return (
    <section role="alert" className="flex min-h-[70svh] items-center py-20">
      <div className="container-page">
        <div className="surface-card mx-auto flex max-w-xl flex-col items-center px-6 py-12 text-center">
          <span className="mb-5 inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line bg-surface-2 text-coral">
            <ExclamationTriangleIcon aria-hidden="true" className="h-6 w-6" />
          </span>
          <span className="eyebrow mb-4">Error inesperado</span>
          <h1 className="font-display text-3xl leading-tight font-bold tracking-[-0.03em] text-balance text-ink sm:text-4xl">
            Algo salió de la línea de tiempo.
          </h1>
          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            Ocurrió un error al renderizar esta escena. Puedes intentar reiniciarla sin recargar la
            página.
          </p>
          <button type="button" onClick={reset} className="btn btn-primary mt-7">
            <ArrowPathIcon aria-hidden="true" className="h-4 w-4" />
            Reintentar
          </button>
        </div>
      </div>
    </section>
  );
}
