"use client";

import { PlayIcon } from "@heroicons/react/24/outline";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useRef, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollScrubDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const fillRef = useRef<HTMLDivElement>(null);
  const percentRef = useRef<HTMLSpanElement>(null);
  const orbitDotRef = useRef<HTMLDivElement>(null);
  const replayRef = useRef<() => void>(() => {});

  useGSAP(
    () => {
      const root = scope.current;
      if (!root) return;

      const state = { value: 1 };
      let replayTween: gsap.core.Tween | null = null;

      const render = (raw: number) => {
        const value = Math.min(1, Math.max(0, raw));
        if (fillRef.current) {
          fillRef.current.style.transform = `scaleX(${value})`;
        }
        if (percentRef.current) {
          percentRef.current.textContent = `${Math.round(value * 100)}%`;
        }
        if (orbitDotRef.current) {
          orbitDotRef.current.style.transform = `translate(-50%, -50%) rotate(${value * 360}deg) translateY(-4.35rem)`;
        }
      };

      render(1);

      replayRef.current = () => {
        replayTween?.kill();
        state.value = 0;
        render(0);
        replayTween = gsap.to(state, {
          value: 1,
          duration: 1.5,
          ease: "power2.inOut",
          onUpdate: () => render(state.value),
        });
      };

      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const trigger = ScrollTrigger.create({
          trigger: root,
          start: "top 80%",
          end: "bottom 20%",
          scrub: 0.4,
          onUpdate: (self) => {
            if (!replayTween?.isActive()) {
              state.value = self.progress;
              render(self.progress);
            }
          },
        });
        return () => trigger.kill();
      });

      return () => {
        replayTween?.kill();
        mm.revert();
        replayRef.current = () => {};
      };
    },
    { scope },
  );

  return (
    <div ref={scope} className="flex flex-col gap-3">
      <div className="recipe-stage">
        <div
          className="relative flex h-44 w-44 items-center justify-center rounded-full border border-dashed border-line-strong"
          aria-hidden="true"
        >
          <div className="absolute inset-6 rounded-full border border-line" />
          <div
            ref={orbitDotRef}
            className="absolute top-1/2 left-1/2 h-4 w-4 rounded-full bg-coral shadow-[0_0_0_5px_color-mix(in_srgb,var(--coral)_20%,transparent)]"
          />
          <div className="text-center">
            <span
              ref={percentRef}
              className="block font-display text-4xl font-bold tracking-[-0.04em] text-ink tabular-nums"
            >
              100%
            </span>
            <span className="mt-1 block font-mono text-[0.6rem] tracking-[0.1em] text-muted uppercase">
              scroll progress
            </span>
          </div>
        </div>
      </div>
      <div className="recipe-controls">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="h-2 max-w-40 flex-1 overflow-hidden rounded-full bg-line">
            <div
              ref={fillRef}
              className="h-full origin-left rounded-full bg-gradient-to-r from-cyan to-primary"
              style={{ transform: "scaleX(1)" }}
            />
          </div>
          <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
            scrub 0.4
          </span>
        </div>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={() => replayRef.current()}
          aria-label={`Reproducir: ${title}`}
        >
          <PlayIcon aria-hidden="true" className="h-3.5 w-3.5" />
          Reproducir
        </button>
      </div>
    </div>
  );
}
