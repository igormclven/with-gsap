import {
  ArrowPathIcon,
  ArrowRightIcon,
  CodeBracketIcon,
  EyeIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import Link from "next/link";
import type { ComponentType, ReactElement, SVGProps } from "react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { HOME_CONTENT } from "@/content/home";

type IconComponent = ComponentType<SVGProps<SVGSVGElement>>;

const ICONS: Record<string, IconComponent> = {
  islands: Squares2X2Icon,
  cleanup: ArrowPathIcon,
  plugins: CodeBracketIcon,
  accessibility: EyeIcon,
};

export function PrinciplesSection(): ReactElement {
  const { principles } = HOME_CONTENT;

  return (
    <section aria-labelledby="principles-title" className="py-20 sm:py-24">
      <div className="container-page">
        <SectionHeading
          eyebrow={principles.eyebrow}
          title={principles.title}
          description={principles.description}
          titleId="principles-title"
        />

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {principles.items.map((item, index) => {
            const Icon = ICONS[item.icon] ?? Squares2X2Icon;
            return (
              <Reveal key={item.title} delay={index * 0.06}>
                <article className="surface-card flex h-full flex-col p-5">
                  <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl border border-line bg-surface-2 text-primary">
                    <Icon aria-hidden="true" className="h-5 w-5" />
                  </span>
                  <h3 className="mt-4 font-display text-lg font-bold tracking-[-0.02em] text-ink">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{item.copy}</p>
                </article>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-8">
          <Link href={principles.cta.href} className="btn btn-secondary btn-sm">
            {principles.cta.label}
            <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
