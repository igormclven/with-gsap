"use client";

import { PlayIcon, ArrowRightIcon } from "@heroicons/react/24/outline";
import { SplitText } from "gsap/SplitText";
import Link from "next/link";
import { useRef, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";
import { HOME_CONTENT } from "@/content/home";

gsap.registerPlugin(useGSAP, SplitText);

export function HeroKinetic(): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const { hero } = HOME_CONTENT;

  useGSAP(
    () => {
      const root = scope.current;
      const title = titleRef.current;
      if (!root || !title) return;

      const split = SplitText.create(title, {
        type: "words,chars",
        aria: "auto",
      });

      const timeline = gsap.timeline({
        paused: true,
        defaults: { ease: "power3.out" },
      });

      timeline
        .from(split.chars, {
          yPercent: 118,
          opacity: 0,
          duration: 0.7,
          stagger: 0.016,
        })
        .from(
          ".hero-shape",
          {
            y: 28,
            scale: 0.82,
            autoAlpha: 0,
            duration: 0.65,
            stagger: 0.07,
          },
          0.12,
        )
        .from(".hero-word", { x: 18, autoAlpha: 0, duration: 0.5 }, 0.45);

      if (progressRef.current) {
        timeline.fromTo(
          progressRef.current,
          { scaleX: 0 },
          { scaleX: 1, duration: 0.9, ease: "power2.inOut" },
          0.2,
        );
      }

      timeline.progress(1).pause();
      timelineRef.current = timeline;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        timeline.restart();
      });

      return () => {
        mm.revert();
        timeline.kill();
        timelineRef.current = null;
        split.revert();
      };
    },
    { scope },
  );

  return (
    <section
      ref={scope}
      aria-labelledby="hero-title"
      className="relative overflow-hidden pt-14 pb-16 sm:pt-20 sm:pb-24"
    >
      <div
        aria-hidden="true"
        className="bg-grid pointer-events-none absolute inset-0 opacity-40 [mask-image:radial-gradient(ellipse_at_top,black,transparent_72%)]"
      />
      <div className="container-page relative grid items-center gap-12 lg:grid-cols-[minmax(0,1.04fr)_minmax(0,0.96fr)] lg:gap-14">
        <div>
          <span className="eyebrow">{hero.eyebrow}</span>
          <h1
            ref={titleRef}
            id="hero-title"
            className="mt-5 font-display text-[clamp(2.55rem,6vw,4.55rem)] leading-[0.94] font-bold tracking-[-0.045em] text-balance text-ink"
          >
            {hero.title}
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg">
            {hero.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Link href={hero.primaryCta.href} className="btn btn-primary">
              {hero.primaryCta.label}
              <ArrowRightIcon aria-hidden="true" className="h-4 w-4" />
            </Link>
            <Link href={hero.secondaryCta.href} className="btn btn-secondary">
              {hero.secondaryCta.label}
            </Link>
          </div>

          <p className="mt-5 flex items-start gap-2 text-xs leading-relaxed text-muted">
            <span
              aria-hidden="true"
              className="mt-1.5 inline-block h-1.5 w-1.5 shrink-0 rounded-full bg-primary"
            />
            {hero.note}
          </p>

          <ul aria-label="Características del laboratorio" className="mt-7 flex flex-wrap gap-2">
            <li className="chip">8 recetas</li>
            <li className="chip">1 playground</li>
            <li className="chip">0 backend</li>
            <li className="chip chip-accent">Reduced-motion listo</li>
          </ul>
        </div>

        <div className="min-w-0">
          <div className="hero-stage" role="img" aria-label={hero.stageLabel}>
            <div className="hero-ring" aria-hidden="true" />
            <div className="hero-ring-inner" aria-hidden="true" />
            <div className="hero-orbit-dot hero-shape" aria-hidden="true" />
            <div className="hero-square hero-shape" aria-hidden="true" />
            <div className="hero-circle hero-shape" aria-hidden="true" />
            <div className="hero-pill hero-shape" aria-hidden="true" />
            <div className="hero-triangle hero-shape" aria-hidden="true" />
            <div className="hero-word" aria-hidden="true">
              timeline / intro
            </div>
            <div className="hero-ruler" aria-hidden="true">
              <div className="hero-ruler-track">
                <div ref={progressRef} className="hero-ruler-progress" />
              </div>
              <div className="hero-ruler-labels">
                <span>00:00 · reveal</span>
                <span>transform · 00:02</span>
              </div>
            </div>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[0.68rem] tracking-[0.08em] text-muted uppercase">
              gsap.timeline() · splittext · 60 fps
            </p>
            <button
              type="button"
              className="btn btn-secondary btn-sm"
              onClick={() => timelineRef.current?.restart()}
            >
              <PlayIcon aria-hidden="true" className="h-3.5 w-3.5" />
              Reproducir introducción
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
