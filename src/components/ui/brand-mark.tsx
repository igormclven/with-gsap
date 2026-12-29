import type { ReactElement } from "react";

export function BrandMark({ className }: { className?: string }): ReactElement {
  return (
    <svg viewBox="0 0 36 36" fill="none" aria-hidden="true" className={className}>
      <rect x="2.5" y="2.5" width="31" height="31" rx="9" stroke="currentColor" strokeWidth="1.6" />
      <path d="M12.2 11.4 24.4 18l-12.2 6.6V11.4Z" fill="currentColor" />
      <circle cx="27.2" cy="8.8" r="3.1" fill="var(--primary)" />
      <path d="M7.4 27.2h13.2" stroke="var(--primary)" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}
