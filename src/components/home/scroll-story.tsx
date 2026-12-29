"use client";

import { useRef, useState, type ReactElement } from "react";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { gsap, useGSAP } from "@/lib/gsap";
import { HOME_CONTENT } from "@/content/home";

gsap.registerPlugin(useGSAP, ScrollTrigger);

export function ScrollStory(): ReactElement {
  const sectionRef = useRef<HTMLElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [activeStep, setActiveStep] = useState(0);
  const { story } = HOME_CONTENT;

  useGSAP(
    () => {
      const section = sectionRef.current;
      if (!section) return;

      let cancelled = false;

      const mm = gsap.matchMedia();
      mm.add("(min-width: 768px) and (prefers-reduced-motion: no-preference)", () => {
        const visuals = gsap.utils.toArray<HTMLElement>(".story-visual");
        const steps = gsap.utils.toArray<HTMLElement>(".story-step");
        if (visuals.length < 3 || steps.length < 3) return;

        gsap.set(visuals.slice(1), { autoAlpha: 0, y: 24 });
        gsap.set(steps, { opacity: 0.45 });
        gsap.set(steps[0]!, { opacity: 1 });
        if (progressRef.current) {
          gsap.set(progressRef.current, { scaleX: 0 });
        }

        const timeline = gsap.timeline({
          defaults: { ease: "none" },
          scrollTrigger: {
            trigger: section,
            start: "top 72px",
            end: "+=220%",
            pin: true,
            scrub: 0.6,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            onUpdate: (self) => {
              const progress = self.progress;
              const next = progress < 0.36 ? 0 : progress < 0.7 ? 1 : 2;
              setActiveStep((current) => (current === next ? current : next));
            },
          },
        });

        if (progressRef.current) {
          timeline.to(progressRef.current, { scaleX: 1 }, 0);
        }

        timeline
          .to(visuals[0]!, { autoAlpha: 0, y: -24, duration: 0.16 }, 0.2)
          .to(visuals[1]!, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.36)
          .to(visuals[1]!, { autoAlpha: 0, y: -24, duration: 0.16 }, 0.62)
          .to(visuals[2]!, { autoAlpha: 1, y: 0, duration: 0.16 }, 0.7)
          .to(steps[0]!, { opacity: 0.45, duration: 0.12 }, 0.18)
          .to(steps[1]!, { opacity: 1, duration: 0.12 }, 0.36)
          .to(steps[1]!, { opacity: 0.45, duration: 0.12 }, 0.62)
          .to(steps[2]!, { opacity: 1, duration: 0.12 }, 0.7);

        return () => {
          timeline.scrollTrigger?.kill();
          timeline.kill();
        };
      });

      if (typeof document !== "undefined" && document.fonts?.ready) {
        document.fonts.ready
          .then(() => {
            if (!cancelled) ScrollTrigger.refresh();
          })
          .catch(() => {});
      }

      return () => {
        cancelled = true;
        mm.revert();
      };
    },
    { scope: sectionRef },
  );

  return (
    <section
      ref={sectionRef}
      aria-labelledby="story-title"
      className="story-panel relative border-y border-line bg-surface/40"
    >
      <div className="container-page">
        <div className="grid items-end gap-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
          <div>
            <span className="eyebrow">{story.eyebrow}</span>
            <h2
              id="story-title"
              className="mt-4 max-w-xl font-display text-3xl leading-[1.02] font-bold tracking-[-0.035em] text-balance text-ink sm:text-4xl lg:text-[2.65rem]"
            >
              {story.title}
            </h2>
          </div>
          <p className="max-w-xl text-sm leading-relaxed text-muted sm:text-base lg:justify-self-end">
            {story.description}
          </p>
        </div>

        <div className="story-grid mt-8">
          <ol className="story-steps">
            {story.steps.map((step, index) => (
              <li
                key={step.key}
                className="story-step"
                data-step={step.key}
                data-active={activeStep === index ? "true" : "false"}
              >
                <div className="flex items-center gap-3">
                  <span className="font-mono text-[0.68rem] tracking-[0.08em] text-primary">
                    {step.number}
                  </span>
                  <h3 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">
                    {step.title}
                  </h3>
                </div>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{step.copy}</p>
              </li>
            ))}
          </ol>

          <div className="story-stage" role="img" aria-label={story.stageLabel}>
            <div className="story-visual" aria-hidden="true">
              <div className="w-full max-w-[19rem] space-y-2 px-6">
                <div className="h-7 w-4/5 rounded-lg bg-primary" />
                <div className="h-7 w-full rounded-lg bg-ink" />
                <div className="h-7 w-2/3 rounded-lg bg-ink/30" />
                <div className="mt-5 flex gap-2">
                  <div className="h-8 w-24 rounded-full bg-cyan" />
                  <div className="h-8 w-24 rounded-full border border-line-strong" />
                </div>
              </div>
            </div>

            <div className="story-visual" aria-hidden="true">
              <div className="relative flex h-56 w-56 items-center justify-center">
                <div className="absolute inset-0 rounded-full border border-dashed border-line-strong" />
                <div className="absolute inset-7 rounded-full border border-primary/50" />
                <svg viewBox="0 0 200 200" className="absolute inset-0 h-full w-full">
                  <circle
                    cx="100"
                    cy="100"
                    r="86"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="4"
                    strokeLinecap="round"
                    strokeDasharray="540"
                    strokeDashoffset="190"
                    className="text-cyan"
                    transform="rotate(-90 100 100)"
                  />
                </svg>
                <div className="text-center">
                  <span className="font-display text-4xl font-bold text-ink">62%</span>
                  <p className="mt-1 font-mono text-[0.62rem] tracking-[0.1em] text-muted uppercase">
                    scroll progress
                  </p>
                </div>
                <span className="absolute top-3 right-8 h-4 w-4 rounded-full bg-coral" />
              </div>
            </div>

            <div className="story-visual" aria-hidden="true">
              <div className="relative h-52 w-full max-w-[19rem]">
                <div className="absolute top-2 left-2 flex h-24 w-40 items-center justify-center rounded-2xl border border-line bg-surface-2 font-mono text-xs text-primary shadow-xl">
                  01 · reveal
                </div>
                <div className="absolute top-16 right-2 flex h-24 w-40 items-center justify-center rounded-2xl border border-line bg-surface-3 font-mono text-xs text-cyan shadow-xl">
                  02 · guide
                </div>
                <div className="absolute bottom-0 left-10 flex h-24 w-44 items-center justify-center rounded-2xl border border-primary/50 bg-primary font-mono text-xs font-semibold text-primary-ink shadow-xl">
                  03 · transform
                </div>
              </div>
            </div>
          </div>
        </div>

        <div
          className="mt-6 hidden h-1 overflow-hidden rounded-full bg-line md:block"
          aria-hidden="true"
        >
          <div
            ref={progressRef}
            className="h-full origin-left rounded-full bg-gradient-to-r from-cyan to-primary"
          />
        </div>
      </div>
    </section>
  );
}
