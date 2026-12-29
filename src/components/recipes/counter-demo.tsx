"use client";

import { PlayIcon } from "@heroicons/react/24/outline";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function CounterDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const numberRef = useRef<HTMLSpanElement>(null);
  const barRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const state = { value: 60 };

      const render = (value: number) => {
        if (numberRef.current) {
          numberRef.current.textContent = String(Math.round(value));
        }
        if (barRef.current) {
          barRef.current.style.transform = `scaleX(${Math.min(1, Math.max(0, value / 60))})`;
        }
      };

      render(60);

      const timeline = gsap.timeline({ paused: true });
      timeline.fromTo(
        state,
        { value: 0 },
        {
          value: 60,
          duration: 1.2,
          ease: "power2.out",
          snap: { value: 1 },
          onUpdate: () => render(state.value),
        },
      );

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
        <div className="w-full max-w-xs text-center">
          <p className="sr-only">
            Demostración de contador: valor final 60 fotogramas por segundo.
          </p>
          <div aria-hidden="true" className="flex items-baseline justify-center gap-2">
            <span
              ref={numberRef}
              className="font-display text-6xl leading-none font-bold tracking-[-0.06em] text-primary tabular-nums"
            >
              60
            </span>
            <span className="font-mono text-sm tracking-[0.12em] text-muted uppercase">fps</span>
          </div>
          <div
            aria-hidden="true"
            className="mx-auto mt-5 h-2 w-full overflow-hidden rounded-full bg-line"
          >
            <div
              ref={barRef}
              className="h-full origin-left rounded-full bg-gradient-to-r from-cyan to-primary"
              style={{ transform: "scaleX(1)" }}
            />
          </div>
          <p className="mt-4 font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
            tween de objeto · snap entero
          </p>
        </div>
      </div>
      <div className="recipe-controls">
        <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
          gsap.to(value, {"{ snap }"})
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
