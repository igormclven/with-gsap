import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import type { ReactElement } from "react";

import { Reveal } from "@/components/ui/reveal";
import { HOME_CONTENT } from "@/content/home";

export function LabTeaser(): ReactElement {
  const { labTeaser } = HOME_CONTENT;

  return (
    <section
      aria-labelledby="lab-teaser-title"
      className="border-y border-line bg-surface/40 py-20 sm:py-24"
    >
      <div className="container-page grid items-center gap-10 lg:grid-cols-[minmax(0,0.95fr)_minmax(0,1.05fr)] lg:gap-16">
        <Reveal>
          <span className="eyebrow">{labTeaser.eyebrow}</span>
          <h2
            id="lab-teaser-title"
            className="mt-4 font-display text-3xl leading-[1.02] font-bold tracking-[-0.035em] text-balance text-ink sm:text-4xl lg:text-[2.65rem]"
          >
            {labTeaser.title}
          </h2>
          <p className="mt-4 max-w-xl text-base leading-relaxed text-muted sm:text-[1.05rem]">
            {labTeaser.description}
          </p>
          <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
            {labTeaser.bullets.map((bullet) => (
              <li key={bullet} className="flex items-start gap-2.5 text-sm text-ink">
                <span
                  aria-hidden="true"
                  className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                />
                {bullet}
              </li>
            ))}
          </ul>
          <Link href={labTeaser.cta.href} className="btn btn-primary mt-8">
            {labTeaser.cta.label}
            <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
          </Link>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="surface-card overflow-hidden p-4 sm:p-5">
            <div className="flex items-center justify-between gap-3 px-1 pb-4" aria-hidden="true">
              <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
                timeline · laboratorio
              </span>
              <span className="chip chip-accent">preview</span>
            </div>
            <div className="lab-stage min-h-[220px]" aria-hidden="true">
              <div className="lab-shapes">
                <span className="lab-shape lab-shape-circle" />
                <span className="lab-shape lab-shape-square" />
                <span className="lab-shape lab-shape-triangle" />
                <span className="lab-shape lab-shape-ring" />
                <span className="lab-shape lab-shape-word">motion</span>
              </div>
            </div>
            <div className="mt-4 rounded-2xl border border-line bg-bg p-4">
              <div className="flex items-center justify-between text-[0.68rem] text-muted">
                <span className="font-mono">duración · 0.9 s</span>
                <span className="font-mono">ease · power3.out</span>
              </div>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-line">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-cyan to-primary" />
              </div>
              <div className="mt-4 grid grid-cols-3 gap-2 font-mono text-[0.62rem] text-muted">
                <span className="rounded-lg border border-line bg-surface px-2 py-1.5 text-center">
                  stagger
                </span>
                <span className="rounded-lg border border-line bg-surface px-2 py-1.5 text-center">
                  repeat
                </span>
                <span className="rounded-lg border border-line bg-surface px-2 py-1.5 text-center">
                  yoyo
                </span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
