/* oxlint-disable jsx-a11y/no-noninteractive-tabindex -- Las regiones de código con scroll deben recibir foco para navegar con teclado. */
import type { ReactElement } from "react";

interface CodeBlockProps {
  code: string;
  label?: string;
  className?: string;
}

export function CodeBlock({ code, label, className = "" }: CodeBlockProps): ReactElement {
  return (
    <figure className={`m-0 min-w-0 ${className}`}>
      {label && (
        <figcaption className="mb-2 flex items-center gap-2 font-mono text-[0.68rem] tracking-[0.1em] text-muted uppercase">
          <span aria-hidden="true" className="inline-block h-1.5 w-1.5 rounded-full bg-primary" />
          {label}
        </figcaption>
      )}
      <div
        className="code-scroll"
        role="region"
        aria-label={label ? `Código: ${label}` : "Código de ejemplo"}
        tabIndex={0}
      >
        <pre>
          <code>{code}</code>
        </pre>
      </div>
    </figure>
  );
}
