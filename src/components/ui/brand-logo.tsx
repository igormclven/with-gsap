import type { ReactElement } from "react";

import { BrandMark } from "@/components/ui/brand-mark";
import { SITE_NAME } from "@/lib/site";

export function BrandLogo({ compact = false }: { compact?: boolean }): ReactElement {
  return (
    <span className="inline-flex items-center gap-2.5">
      <BrandMark className="h-9 w-9 shrink-0 text-ink" />
      <span className="flex flex-col leading-none">
        <span className="font-display text-[0.96rem] font-bold tracking-[-0.02em] text-ink">
          {SITE_NAME}
        </span>
        {!compact && (
          <span className="mt-1 font-mono text-[0.55rem] tracking-[0.18em] text-muted uppercase">
            timeline · react · next
          </span>
        )}
      </span>
    </span>
  );
}
