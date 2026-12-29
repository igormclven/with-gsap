"use client";

import { PlayIcon } from "@heroicons/react/24/outline";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { SplitText } from "gsap/SplitText";
import { useRef, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, SplitText, ScrollTrigger);

export function SplitStaggerDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const root = scope.current;
      const heading = titleRef.current;
      if (!root || !heading) return;

      const split = SplitText.create(heading, {
        type: "words,chars",
        aria: "auto",
      });

      const timeline = gsap.timeline({ paused: true }).from(split.chars, {
        yPercent: 120,
        opacity: 0,
        duration: 0.7,
        stagger: 0.035,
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
        split.revert();
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="flex flex-col gap-3">
      <div className="recipe-stage">
        <h3
          ref={titleRef}
          className="overflow-hidden px-2 py-1 text-center font-display text-2xl leading-[1.15] font-bold tracking-[-0.03em] text-ink sm:text-3xl"
        >
          Cada línea entra a su ritmo.
        </h3>
      </div>
      <div className="recipe-controls">
        <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
          SplitText · aria: auto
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
