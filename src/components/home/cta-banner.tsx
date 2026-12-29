import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import type { ReactElement } from "react";

import { HOME_CONTENT } from "@/content/home";

export function CtaBanner(): ReactElement {
  const { cta } = HOME_CONTENT;

  return (
    <section aria-labelledby="cta-title" className="pb-20 sm:pb-24">
      <div className="container-page">
        <div className="bg-grid relative overflow-hidden rounded-[2rem] border border-line bg-surface px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-28 -right-24 h-72 w-72 rounded-full bg-primary/15 blur-3xl"
          />
          <div className="relative max-w-2xl">
            <span className="eyebrow">{cta.eyebrow}</span>
            <h2
              id="cta-title"
              className="mt-4 font-display text-3xl leading-[1.02] font-bold tracking-[-0.035em] text-balance text-ink sm:text-4xl lg:text-[2.65rem]"
            >
              {cta.title}
            </h2>
            <p className="mt-4 text-base leading-relaxed text-muted">{cta.description}</p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href={cta.primary.href} className="btn btn-primary">
                {cta.primary.label}
                <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
              </Link>
              <Link href={cta.secondary.href} className="btn btn-secondary">
                {cta.secondary.label}
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
