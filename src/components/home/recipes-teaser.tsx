import { ArrowRightIcon } from "@heroicons/react/24/outline";
import Link from "next/link";
import type { ReactElement } from "react";

import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { FEATURED_RECIPE_SLUGS, HOME_CONTENT } from "@/content/home";
import { RECIPES, type Recipe } from "@/content/recipes";

function MiniPreview({ slug }: { slug: string }): ReactElement {
  if (slug === "split-stagger") {
    return (
      <div className="flex h-full flex-col justify-center gap-1.5 px-5">
        <span className="font-display text-2xl leading-none font-bold text-primary">MO</span>
        <span className="font-display text-2xl leading-none font-bold text-ink">VI</span>
        <span className="font-display text-2xl leading-none font-bold text-muted">MIENTO</span>
      </div>
    );
  }

  if (slug === "scroll-reveal") {
    return (
      <div className="flex h-full items-end justify-center gap-2 px-5 pb-6">
        <span className="h-16 w-10 rounded-t-lg bg-primary" />
        <span className="h-24 w-10 rounded-t-lg bg-cyan" />
        <span className="h-12 w-10 rounded-t-lg bg-coral" />
        <span className="h-20 w-10 rounded-t-lg border border-line-strong bg-surface" />
      </div>
    );
  }

  return (
    <div className="flex h-full items-center justify-center gap-2 px-5">
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-coral font-mono text-xs font-semibold text-primary-ink">
        01
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-xl border border-line-strong bg-surface-2 font-mono text-xs text-ink">
        02
      </span>
      <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-cyan font-mono text-xs font-semibold text-primary-ink">
        03
      </span>
    </div>
  );
}

export function RecipesTeaser(): ReactElement {
  const featured = FEATURED_RECIPE_SLUGS.map((slug) =>
    RECIPES.find((recipe) => recipe.slug === slug),
  ).filter((recipe): recipe is Recipe => Boolean(recipe));

  const { recipesSection } = HOME_CONTENT;

  return (
    <section aria-labelledby="featured-title" className="py-20 sm:py-24">
      <div className="container-page">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow={recipesSection.eyebrow}
            title={recipesSection.title}
            description={recipesSection.description}
            titleId="featured-title"
          />
          <Link
            href={recipesSection.cta.href}
            className="btn btn-secondary btn-sm shrink-0 self-start md:self-auto"
          >
            {recipesSection.cta.label}
            <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {featured.map((recipe, index) => (
            <Reveal key={recipe.slug} delay={index * 0.08}>
              <article className="surface-card group flex h-full flex-col overflow-hidden">
                <div className="bg-dots flex h-44 items-center border-b border-line bg-surface-2">
                  <MiniPreview slug={recipe.slug} />
                </div>
                <div className="flex flex-1 flex-col p-5">
                  <div className="flex items-center justify-between gap-3">
                    <span className="font-mono text-[0.68rem] tracking-[0.1em] text-muted uppercase">
                      {recipe.index} · {recipe.category}
                    </span>
                    <span className="chip">{recipe.summary}</span>
                  </div>
                  <h3 className="mt-3 font-display text-xl font-bold tracking-[-0.02em] text-ink">
                    {recipe.title}
                  </h3>
                  <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">
                    {recipe.description}
                  </p>
                  <Link
                    href={{ pathname: "/recetas", hash: recipe.slug }}
                    className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-primary transition group-hover:gap-2.5"
                  >
                    Ver receta
                    <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
