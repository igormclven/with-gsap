import {
  ArrowUpRightIcon,
  CheckIcon,
  CpuChipIcon,
  DevicePhoneMobileIcon,
  ServerStackIcon,
} from "@heroicons/react/24/outline";
import type { Metadata } from "next";
import type { ReactElement } from "react";

import { CodeBlock } from "@/components/ui/code-block";
import { Reveal } from "@/components/ui/reveal";
import { SectionHeading } from "@/components/ui/section-heading";
import { HOW_IT_WORKS } from "@/content/how-it-works";
import {
  GITHUB_REPO_URL,
  GSAP_DOCS_URL,
  GSAP_LICENSE_URL,
  GSAP_PLUGINS_URL,
  GSAP_REACT_URL,
} from "@/lib/site";

export const metadata: Metadata = {
  title: "Cómo funciona",
  description:
    "Guía técnica de GSAP en Next.js 16 y React 19: Server Components, islas cliente, useGSAP, cleanup, plugins, ScrollTrigger, accesibilidad y rendimiento.",
  alternates: {
    canonical: "/como-funciona",
  },
  openGraph: {
    title: "Cómo funciona | GSAP Motion Lab",
    description: "El patrón correcto para integrar GSAP en React y Next.js sin fugas ni saltos.",
    url: "/como-funciona",
  },
};

const REFERENCES = [
  { href: GSAP_DOCS_URL, label: "Documentación de GSAP" },
  { href: GSAP_REACT_URL, label: "GSAP + React: useGSAP" },
  { href: GSAP_PLUGINS_URL, label: "Catálogo de plugins" },
  { href: GSAP_LICENSE_URL, label: "Licencia estándar" },
  { href: GITHUB_REPO_URL, label: "Código fuente en GitHub" },
];

export default function ComoFuncionaPage(): ReactElement {
  const { hero, islands, lifecycle, plugins, scroll, accessibility, performance } = HOW_IT_WORKS;

  return (
    <div className="py-14 sm:py-20">
      <div className="container-page">
        <header className="max-w-3xl">
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1 className="mt-4 font-display text-[clamp(2.4rem,5.5vw,4rem)] leading-[0.96] font-bold tracking-[-0.045em] text-balance text-ink">
            {hero.title}
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.description}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            <span className="chip chip-accent">Server Components</span>
            <span className="chip">useGSAP</span>
            <span className="chip">matchMedia</span>
            <span className="chip">Cleanup automático</span>
          </div>
        </header>

        <div className="mt-16 grid grid-cols-1 gap-14 sm:mt-20">
          <Reveal>
            <section aria-labelledby="islands-title">
              <SectionHeading
                title={islands.title}
                description={islands.description}
                titleId="islands-title"
              />
              <div className="mt-7 grid gap-4 md:grid-cols-2">
                <div className="surface-card p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-cyan">
                      <ServerStackIcon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">
                      Servidor · HTML primero
                    </h3>
                  </div>
                  <ul className="mt-4 grid gap-2.5">
                    {islands.server.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <CheckIcon
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-cyan"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="surface-card p-5 sm:p-6">
                  <div className="flex items-center gap-3">
                    <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-line bg-surface-2 text-primary">
                      <DevicePhoneMobileIcon aria-hidden="true" className="h-5 w-5" />
                    </span>
                    <h3 className="font-display text-lg font-bold text-ink">
                      Cliente · islas con “use client”
                    </h3>
                  </div>
                  <ul className="mt-4 grid gap-2.5">
                    {islands.client.map((item) => (
                      <li
                        key={item}
                        className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                      >
                        <CheckIcon
                          aria-hidden="true"
                          className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                        />
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="lifecycle-title">
              <SectionHeading
                title={lifecycle.title}
                description={lifecycle.description}
                titleId="lifecycle-title"
              />
              <div className="mt-7 grid grid-cols-1 gap-5 lg:grid-cols-2">
                <CodeBlock code={lifecycle.oldCode} label={lifecycle.oldLabel} />
                <CodeBlock code={lifecycle.newCode} label={lifecycle.newLabel} />
              </div>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="plugins-title">
              <SectionHeading
                title={plugins.title}
                description={plugins.description}
                titleId="plugins-title"
              />
              <div className="surface-card mt-7 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[36rem] border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Plugins de GSAP usados en el laboratorio y dónde se registran
                    </caption>
                    <thead>
                      <tr className="border-b border-line bg-surface-2">
                        <th
                          scope="col"
                          className="px-4 py-3 font-mono text-[0.68rem] font-medium tracking-[0.08em] text-muted uppercase"
                        >
                          Plugin
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 font-mono text-[0.68rem] font-medium tracking-[0.08em] text-muted uppercase"
                        >
                          Para qué sirve
                        </th>
                        <th
                          scope="col"
                          className="px-4 py-3 font-mono text-[0.68rem] font-medium tracking-[0.08em] text-muted uppercase"
                        >
                          Dónde se usa
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {plugins.rows.map((row) => (
                        <tr key={row.name} className="border-b border-line last:border-b-0">
                          <th
                            scope="row"
                            className="px-4 py-3.5 align-top font-mono text-xs font-medium text-primary"
                          >
                            {row.name}
                          </th>
                          <td className="px-4 py-3.5 align-top text-muted">{row.use}</td>
                          <td className="px-4 py-3.5 align-top text-xs text-muted">{row.where}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
              <p className="mt-4 flex items-start gap-2 text-xs leading-relaxed text-muted">
                <CpuChipIcon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                Los plugins se registran por módulo con gsap.registerPlugin() y solo se cargan en
                las rutas o islas que los utilizan. Consulta la{" "}
                <a
                  href={GSAP_LICENSE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-medium text-primary underline underline-offset-4"
                >
                  licencia estándar de GSAP
                </a>{" "}
                para conocer los términos de uso.
              </p>
            </section>
          </Reveal>

          <Reveal>
            <section aria-labelledby="scroll-title">
              <SectionHeading title={scroll.title} titleId="scroll-title" />
              <ul className="mt-6 grid gap-3">
                {scroll.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="surface-card flex items-start gap-3 p-4 text-sm leading-relaxed text-muted"
                  >
                    <span
                      aria-hidden="true"
                      className="mt-2 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {bullet}
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>

          <Reveal>
            <div className="grid gap-5 lg:grid-cols-2">
              <section aria-labelledby="a11y-title" className="surface-card p-5 sm:p-6">
                <SectionHeading title={accessibility.title} titleId="a11y-title" />
                <ul className="mt-5 grid gap-3">
                  {accessibility.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <CheckIcon
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-primary"
                      />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>

              <section aria-labelledby="perf-title" className="surface-card p-5 sm:p-6">
                <SectionHeading title={performance.title} titleId="perf-title" />
                <ul className="mt-5 grid gap-3">
                  {performance.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm leading-relaxed text-muted"
                    >
                      <CheckIcon aria-hidden="true" className="mt-0.5 h-4 w-4 shrink-0 text-cyan" />
                      {bullet}
                    </li>
                  ))}
                </ul>
              </section>
            </div>
          </Reveal>

          <Reveal>
            <section
              aria-labelledby="references-title"
              className="bg-grid rounded-[1.75rem] border border-line bg-surface p-6 sm:p-8"
            >
              <h2
                id="references-title"
                className="font-display text-2xl font-bold tracking-[-0.03em] text-ink"
              >
                Referencias útiles
              </h2>
              <p className="mt-2 max-w-xl text-sm leading-relaxed text-muted">
                Documentación oficial para profundizar en cada pieza de la integración.
              </p>
              <ul className="mt-5 flex flex-wrap gap-2.5">
                {REFERENCES.map((reference) => (
                  <li key={reference.href}>
                    <a
                      href={reference.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn btn-secondary btn-sm"
                    >
                      {reference.label}
                      <ArrowUpRightIcon aria-hidden="true" className="h-3.5 w-3.5" />
                    </a>
                  </li>
                ))}
              </ul>
            </section>
          </Reveal>
        </div>
      </div>
    </div>
  );
}
