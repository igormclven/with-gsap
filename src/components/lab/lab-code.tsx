/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Las regiones de código con scroll deben recibir foco para navegar con teclado. */
"use client";

import { CheckIcon, ClipboardIcon } from "@heroicons/react/24/outline";

interface LabCodeProps {
  code: string;
  copied: boolean;
  onCopy: () => void;
}

export function LabCode({ code, copied, onCopy }: LabCodeProps) {
  return (
    <div className="surface-card flex min-w-0 flex-col p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
            Código generado
          </h2>
          <p className="mt-1 text-xs text-muted">TSX listo para adaptar a tu componente.</p>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={onCopy}
          aria-label={copied ? "Código copiado" : "Copiar código generado"}
        >
          {copied ? (
            <CheckIcon aria-hidden="true" className="h-3.5 w-3.5" />
          ) : (
            <ClipboardIcon aria-hidden="true" className="h-3.5 w-3.5" />
          )}
          {copied ? "Copiado" : "Copiar"}
        </button>
      </div>
      <output className="sr-only">{copied ? "Código copiado al portapapeles." : ""}</output>
      <div
        className="code-scroll mt-4 max-h-[30rem]"
        role="region"
        aria-label="Código TSX generado"
        tabIndex={0}
      >
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    </div>
  );
}
