"use client";

import { PlayIcon } from "@heroicons/react/24/outline";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

const CARDS = [
  { label: "01", title: "Entra", tone: "bg-primary text-primary-ink" },
  { label: "02", title: "Aparece", tone: "bg-cyan text-primary-ink" },
  {
    label: "03",
    title: "Conserva",
    tone: "border border-line-strong bg-surface text-ink",
  },
];

export function ScrollRevealDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const cards = gsap.utils.toArray<HTMLElement>(".reveal-card", root);
      const timeline = gsap.timeline({ paused: true }).from(cards, {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: "power3.out",
      });

      timeline.progress(1).pause();
      timelineRef.current = timeline;

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: "top 85%",
          once: true,
          onEnter: () => timeline.restart(),
        });
        return () => trigger.kill();
      });

      return () => {
        mm.revert();
        timeline.kill();
        timelineRef.current = null;
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="flex flex-col gap-3">
      <div className="recipe-stage">
        <div className="grid w-full max-w-xs grid-cols-3 gap-3">
          {CARDS.map((card) => (
            <div
              key={card.label}
              className={`reveal-card flex min-h-28 flex-col justify-between rounded-2xl p-3 ${card.tone}`}
            >
              <span className="font-mono text-[0.65rem]">{card.label}</span>
              <span className="font-display text-sm font-bold sm:text-base">{card.title}</span>
            </div>
          ))}
        </div>
      </div>
      <div className="recipe-controls">
        <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
          ScrollTrigger · once: true
        </span>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => timelineRef.current?.restart()}
          aria-label={`Reproducir: ${title}`}
        >
          <PlayIcon aria-hidden="true" className="h-3.5 w-3.5" />
          Reproducir
        </button>
      </div>
    </div>
  );
}
