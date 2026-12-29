"use client";

import { PlayIcon } from "@heroicons/react/24/outline";
import { MotionPathPlugin } from "gsap/MotionPathPlugin";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, MotionPathPlugin, ScrollTrigger);

export function MotionPathDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const pathRef = useRef<SVGPathElement>(null);
  const satelliteRef = useRef<SVGGElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);

  useGSAP(
    () => {
      const root = scope.current;
      const path = pathRef.current;
      const satellite = satelliteRef.current;
      if (!root || !path || !satellite) return;

      const timeline = gsap.timeline({ paused: true }).to(satellite, {
        duration: 1.8,
        ease: "power1.inOut",
        motionPath: {
          path,
          align: path,
          alignOrigin: [0.5, 0.5],
          autoRotate: true,
        },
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
        <svg
          viewBox="0 0 320 180"
          className="h-auto w-full max-w-md"
          role="img"
          aria-label="Satélite recorriendo una trayectoria Bézier"
        >
          <circle
            cx="160"
            cy="90"
            r="64"
            fill="none"
            stroke="var(--line)"
            strokeWidth="1"
            strokeDasharray="3 7"
          />
          <path
            ref={pathRef}
            d="M 32 132 C 82 32 168 24 218 80 S 282 132 292 58"
            fill="none"
            stroke="var(--line-strong)"
            strokeWidth="1.5"
            strokeDasharray="5 7"
          />
          <circle cx="32" cy="132" r="4" fill="var(--coral)" />
          <circle cx="292" cy="58" r="4" fill="var(--cyan)" />
          <g
            ref={satelliteRef}
            transform="translate(292 58)"
            style={{ transformBox: "fill-box", transformOrigin: "center" }}
          >
            <rect x="-12" y="-7" width="9" height="14" rx="2" fill="var(--cyan)" />
            <rect x="3" y="-7" width="9" height="14" rx="2" fill="var(--cyan)" />
            <circle r="8" fill="var(--primary)" />
            <circle r="3" fill="var(--bg)" />
          </g>
        </svg>
      </div>
      <div className="recipe-controls">
        <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
          MotionPathPlugin · autoRotate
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
