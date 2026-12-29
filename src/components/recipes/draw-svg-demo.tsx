"use client";

import { PlayIcon } from "@heroicons/react/24/outline";
import { DrawSVGPlugin } from "gsap/DrawSVGPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, DrawSVGPlugin, ScrollTrigger);

export function DrawSvgDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const timeline = gsap.timeline({ paused: true });

      timeline
        .fromTo(
          ".draw-path",
          { drawSVG: "0%" },
          {
            drawSVG: "100%",
            duration: 1.4,
            stagger: 0.12,
            ease: "power2.inOut",
          },
        )
        .fromTo(
          ".draw-node",
          { scale: 0, opacity: 0 },
          {
            scale: 1,
            opacity: 1,
            duration: 0.35,
            stagger: 0.1,
            ease: "back.out(2)",
          },
          0.55,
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
        <svg
          viewBox="0 0 320 180"
          className="h-auto w-full max-w-md"
          role="img"
          aria-label="Órbita satelital dibujada con DrawSVGPlugin"
        >
          <circle
            cx="160"
            cy="92"
            r="62"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
            strokeDasharray="4 6"
          />
          <path
            className="draw-path"
            d="M 32 124 C 76 36 158 24 214 78 S 276 138 292 56"
            fill="none"
            stroke="var(--primary)"
            strokeWidth="3.5"
            strokeLinecap="round"
          />
          <path
            className="draw-path"
            d="M 64 52 C 122 26 206 36 246 102"
            fill="none"
            stroke="var(--cyan)"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeDasharray="1 0"
          />
          <g className="draw-node" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <circle cx="32" cy="124" r="6" fill="var(--coral)" />
          </g>
          <g className="draw-node" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <circle cx="214" cy="78" r="6" fill="var(--primary)" />
          </g>
          <g className="draw-node" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <circle cx="292" cy="56" r="7" fill="var(--cyan)" />
          </g>
          <g className="draw-node" style={{ transformBox: "fill-box", transformOrigin: "center" }}>
            <rect x="150" y="84" width="20" height="16" rx="4" fill="var(--text)" />
          </g>
        </svg>
      </div>
      <div className="recipe-controls">
        <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
          DrawSVGPlugin · stroke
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
