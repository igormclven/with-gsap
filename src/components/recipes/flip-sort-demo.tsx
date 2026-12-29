"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { Flip } from "gsap/Flip";
import { useRef, useState, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, Flip);

const INITIAL_ORDER = ["01", "02", "03", "04"] as const;

const CARD_TONES: Record<string, string> = {
  "01": "bg-primary text-primary-ink",
  "02": "bg-coral text-primary-ink",
  "03": "bg-cyan text-primary-ink",
  "04": "border border-line-strong bg-surface text-ink",
};

export function FlipSortDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const flipStateRef = useRef<Flip.FlipState | null>(null);
  const [order, setOrder] = useState<string[]>([...INITIAL_ORDER]);

  useGSAP(
    () => {
      const state = flipStateRef.current;
      if (!state) return;
      flipStateRef.current = null;

      const cards = scope.current
        ? gsap.utils.toArray<HTMLElement>(".flip-card", scope.current)
        : [];

      Flip.from(state, {
        duration: 0.7,
        ease: "power3.inOut",
        stagger: 0.05,
        absolute: true,
        onComplete: () => {
          gsap.set(cards, { clearProps: "position,width,height,top,left" });
        },
      });
    },
    { dependencies: [order], scope },
  );

  const changeOrder = (nextOrder: string[]) => {
    const root = scope.current;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (!reduce && root) {
      const cards = gsap.utils.toArray<HTMLElement>(".flip-card", root);
      flipStateRef.current = Flip.getState(cards);
    } else {
      flipStateRef.current = null;
    }

    setOrder(nextOrder);
  };

  const isInitial = order.join(",") === INITIAL_ORDER.join(",");

  return (
    <div ref={scope} className="flex flex-col gap-3">
      <div className="recipe-stage">
        <div className="grid w-full max-w-xs grid-cols-4 gap-3">
          {order.map((id) => (
            <div
              key={id}
              className={`flip-card flex aspect-square items-center justify-center rounded-2xl font-mono text-sm font-bold ${CARD_TONES[id] ?? "bg-surface"}`}
            >
              {id}
            </div>
          ))}
        </div>
      </div>
      <div className="recipe-controls">
        <p
          aria-live="polite"
          className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase"
        >
          Orden: {order.join(" · ")}
        </p>
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={() => changeOrder([...INITIAL_ORDER])}
            disabled={isInitial}
            aria-label={`Restablecer orden: ${title}`}
          >
            <ArrowPathIcon aria-hidden="true" className="h-3.5 w-3.5" />
            Restablecer
          </button>
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={() => changeOrder([...order].reverse())}
            aria-label={`${title}: reordenar tarjetas`}
          >
            Reordenar
          </button>
        </div>
      </div>
    </div>
  );
}
