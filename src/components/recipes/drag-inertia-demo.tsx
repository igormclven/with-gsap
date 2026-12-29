"use client";

import { ArrowPathIcon } from "@heroicons/react/24/outline";
import { Draggable } from "gsap/Draggable";
import { InertiaPlugin } from "gsap/InertiaPlugin";
import { useRef, type KeyboardEvent, type ReactElement } from "react";

import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP, Draggable, InertiaPlugin);

export function DragInertiaDemo({ title }: { title: string }): ReactElement {
  const scope = useRef<HTMLDivElement>(null);
  const stageRef = useRef<HTMLDivElement>(null);
  const cardRef = useRef<HTMLButtonElement>(null);
  const draggableRef = useRef<Draggable | null>(null);

  useGSAP(
    () => {
      const stage = stageRef.current;
      const card = cardRef.current;
      if (!stage || !card) return;

      const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

      const [instance] = Draggable.create(card, {
        type: "x,y",
        bounds: stage,
        edgeResistance: 0.75,
        inertia: !reduce,
        dragClickables: true,
      });

      if (!instance) return;
      draggableRef.current = instance;

      return () => {
        instance.kill();
        draggableRef.current = null;
      };
    },
    { scope },
  );

  const moveCard = (dx: number, dy: number) => {
    const stage = stageRef.current;
    const card = cardRef.current;
    if (!stage || !card) return;

    const maxX = Math.max(0, (stage.clientWidth - card.offsetWidth) / 2 - 16);
    const maxY = Math.max(0, (stage.clientHeight - card.offsetHeight) / 2 - 16);
    const currentX = Number(gsap.getProperty(card, "x")) || 0;
    const currentY = Number(gsap.getProperty(card, "y")) || 0;

    gsap.to(card, {
      x: Math.max(-maxX, Math.min(maxX, currentX + dx)),
      y: Math.max(-maxY, Math.min(maxY, currentY + dy)),
      duration: 0.2,
      ease: "power2.out",
      overwrite: "auto",
    });
  };

  const resetCard = () => {
    const card = cardRef.current;
    if (!card) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    gsap.to(card, {
      x: 0,
      y: 0,
      duration: reduce ? 0 : 0.4,
      ease: "power3.out",
      overwrite: "auto",
    });
    draggableRef.current?.update();
  };

  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    const step = 24;
    if (event.key === "ArrowLeft") {
      event.preventDefault();
      moveCard(-step, 0);
    } else if (event.key === "ArrowRight") {
      event.preventDefault();
      moveCard(step, 0);
    } else if (event.key === "ArrowUp") {
      event.preventDefault();
      moveCard(0, -step);
    } else if (event.key === "ArrowDown") {
      event.preventDefault();
      moveCard(0, step);
    } else if (event.key.toLowerCase() === "r") {
      event.preventDefault();
      resetCard();
    }
  };

  return (
    <div ref={scope} className="flex flex-col gap-3">
      <div
        ref={stageRef}
        className="recipe-stage touch-none"
        role="group"
        aria-label="Escenario de arrastre acotado"
      >
        <button
          ref={cardRef}
          type="button"
          onKeyDown={handleKeyDown}
          aria-label="drag · Ficha arrastrable. Usa las flechas para moverla y la tecla R para centrarla."
          className="flex h-24 w-24 cursor-grab touch-none items-center justify-center rounded-2xl border-0 bg-primary font-mono text-xs font-semibold tracking-[0.08em] text-primary-ink uppercase shadow-xl active:cursor-grabbing"
        >
          drag
        </button>
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-6 top-1/2 border-t border-dashed border-line-strong"
        />
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-y-6 left-1/2 border-l border-dashed border-line-strong"
        />
      </div>
      <div className="recipe-controls">
        <p className="text-xs leading-relaxed text-muted">
          Arrastra la ficha, muévela con flechas o pulsa R para centrarla.
        </p>
        <button
          type="button"
          className="btn btn-secondary btn-sm"
          onClick={resetCard}
          aria-label={`Restablecer: ${title}`}
        >
          <ArrowPathIcon aria-hidden="true" className="h-3.5 w-3.5" />
          Restablecer
        </button>
      </div>
    </div>
  );
}
