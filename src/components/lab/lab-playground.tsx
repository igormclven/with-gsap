"use client";

import {
  ArrowPathIcon,
  ArrowUturnLeftIcon,
  InformationCircleIcon,
  PauseIcon,
  PlayIcon,
  Squares2X2Icon,
} from "@heroicons/react/24/outline";
import { useCallback, useEffect, useMemo, useRef, useState, type ReactElement } from "react";

import { LabCode } from "@/components/lab/lab-code";
import { LabControls } from "@/components/lab/lab-controls";
import { buildTimelineCode } from "@/lib/codegen";
import { gsap, useGSAP } from "@/lib/gsap";
import {
  DEFAULT_LAB_SETTINGS,
  LAB_PRESETS,
  cloneLabSettings,
  getMatchingPreset,
  getRepeatNumber,
  loadLabSettings,
  parseLabSettings,
  saveLabSettings,
  type LabSettings,
} from "@/lib/lab-settings";
import { useReducedMotion } from "@/lib/use-reduced-motion";

export function LabPlayground(): ReactElement {
  const stageRef = useRef<HTMLDivElement>(null);
  const timelineRef = useRef<gsap.core.Timeline | null>(null);
  const progressBarRef = useRef<HTMLDivElement>(null);
  const progressFillRef = useRef<HTMLDivElement>(null);
  const progressTextRef = useRef<HTMLSpanElement>(null);

  const [settings, setSettings] = useState<LabSettings>(() =>
    cloneLabSettings(DEFAULT_LAB_SETTINGS),
  );
  const [hydrated, setHydrated] = useState(false);
  const [copied, setCopied] = useState(false);
  const copyTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    // La lectura de localStorage ocurre tras montar para evitar desajustes de hidratación.
    // oxlint-disable-next-line react/set-state-in-effect
    setSettings(loadLabSettings());
    setHydrated(true);
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    saveLabSettings(settings);
  }, [hydrated, settings]);

  useEffect(() => {
    return () => {
      if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    };
  }, []);

  const setProgressUi = useCallback((rawValue: number) => {
    const value = Math.min(1, Math.max(0, rawValue));
    const percent = Math.round(value * 100);

    if (progressFillRef.current) {
      progressFillRef.current.style.transform = `scaleX(${value})`;
    }
    if (progressBarRef.current) {
      progressBarRef.current.setAttribute("aria-valuenow", String(percent));
    }
    if (progressTextRef.current) {
      progressTextRef.current.textContent = `${percent}%`;
    }
  }, []);

  useGSAP(
    () => {
      const root = stageRef.current;
      if (!root) return;

      const shapes = gsap.utils.toArray<HTMLElement>(".lab-shape", root);

      const timeline = gsap.timeline({
        paused: true,
        delay: settings.delay,
        repeat: getRepeatNumber(settings.repeat),
        yoyo: settings.yoyo,
        defaults: {
          duration: settings.duration,
          ease: settings.ease,
        },
      });

      timeline.fromTo(
        shapes,
        { y: 56, opacity: 0, scale: 0.7 },
        {
          y: 0,
          opacity: 1,
          scale: 1,
          stagger: settings.stagger,
        },
      );
      timeline.timeScale(settings.timeScale);

      const handleUpdate = () => {
        setProgressUi(timeline.progress());
      };
      timeline.eventCallback("onUpdate", handleUpdate);

      timeline.progress(1).pause();
      setProgressUi(1);
      timelineRef.current = timeline;

      return () => {
        timeline.kill();
        if (timelineRef.current === timeline) {
          timelineRef.current = null;
        }
      };
    },
    { scope: stageRef, dependencies: [settings, hydrated], revertOnUpdate: true },
  );

  const code = useMemo(() => buildTimelineCode(settings), [settings]);
  const activePreset = getMatchingPreset(settings);

  const handleChange = useCallback(<K extends keyof LabSettings>(key: K, value: LabSettings[K]) => {
    setSettings((current) => parseLabSettings({ ...current, [key]: value }));
  }, []);

  const handleApplyPreset = useCallback((presetId: string) => {
    const preset = LAB_PRESETS.find((item) => item.id === presetId);
    if (!preset) return;
    setSettings(cloneLabSettings(preset.settings));
  }, []);

  const handleReset = useCallback(() => {
    setSettings(cloneLabSettings(DEFAULT_LAB_SETTINGS));
  }, []);

  const handlePlay = useCallback(() => {
    const timeline = timelineRef.current;
    if (!timeline) return;

    if (timeline.progress() >= 1 && !timeline.isActive()) {
      timeline.restart();
    } else {
      timeline.play();
    }
  }, []);

  const handlePause = useCallback(() => {
    timelineRef.current?.pause();
  }, []);

  const handleReverse = useCallback(() => {
    timelineRef.current?.reverse();
  }, []);

  const handleRestart = useCallback(() => {
    timelineRef.current?.restart();
  }, []);

  const handleCopy = useCallback(async () => {
    try {
      if (navigator.clipboard?.writeText) {
        await navigator.clipboard.writeText(code);
      } else if (typeof document !== "undefined") {
        const textarea = document.createElement("textarea");
        textarea.value = code;
        textarea.setAttribute("readonly", "");
        textarea.style.position = "fixed";
        textarea.style.opacity = "0";
        document.body.appendChild(textarea);
        textarea.select();
        document.execCommand("copy");
        document.body.removeChild(textarea);
      }
    } catch {
      // Si el portapapeles no está disponible, mantenemos el feedback visual.
    }

    setCopied(true);
    if (copyTimeoutRef.current) clearTimeout(copyTimeoutRef.current);
    copyTimeoutRef.current = setTimeout(() => setCopied(false), 1800);
  }, [code]);

  return (
    <div className="mt-8 grid gap-5">
      <div className="surface-card p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-3 px-1 pb-4">
          <span className="chip chip-accent">timeline · preview</span>
          <p className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
            {settings.duration.toFixed(2)} s · {settings.ease}
          </p>
        </div>

        <div
          ref={stageRef}
          className="lab-stage"
          role="img"
          aria-label="Escenario de animación del laboratorio con cuatro formas geométricas y la palabra motion"
        >
          <div className="lab-shapes" aria-hidden="true">
            <span className="lab-shape lab-shape-circle" />
            <span className="lab-shape lab-shape-square" />
            <span className="lab-shape lab-shape-triangle" />
            <span className="lab-shape lab-shape-ring" />
            <span className="lab-shape lab-shape-word">motion</span>
          </div>
        </div>

        <div className="mt-4">
          <div className="mb-2 flex items-center justify-between gap-3">
            <span className="font-mono text-[0.65rem] tracking-[0.08em] text-muted uppercase">
              progreso
            </span>
            <span ref={progressTextRef} className="field-value" aria-hidden="true">
              100%
            </span>
          </div>
          <div
            ref={progressBarRef}
            className="lab-progress"
            role="progressbar"
            aria-label="Progreso de la animación del laboratorio"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={100}
          >
            <div
              ref={progressFillRef}
              className="lab-progress-fill"
              style={{ transform: "scaleX(1)" }}
            />
          </div>
        </div>

        <div
          className="mt-4 flex flex-wrap gap-2"
          role="group"
          aria-label="Controles de reproducción"
        >
          <button
            type="button"
            className="btn btn-primary btn-sm"
            onClick={handlePlay}
            aria-label="Reproducir animación"
          >
            <PlayIcon aria-hidden="true" className="h-4 w-4" />
            Reproducir
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handlePause}
            aria-label="Pausar animación"
          >
            <PauseIcon aria-hidden="true" className="h-4 w-4" />
            Pausar
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleReverse}
            aria-label="Invertir animación"
          >
            <ArrowUturnLeftIcon aria-hidden="true" className="h-4 w-4" />
            Invertir
          </button>
          <button
            type="button"
            className="btn btn-secondary btn-sm"
            onClick={handleRestart}
            aria-label="Reiniciar animación"
          >
            <ArrowPathIcon aria-hidden="true" className="h-4 w-4" />
            Reiniciar
          </button>
        </div>

        {reducedMotion && (
          <p className="mt-4 flex items-start gap-2 rounded-xl border border-line bg-surface-2 px-3 py-2.5 text-xs leading-relaxed text-muted">
            <InformationCircleIcon
              aria-hidden="true"
              className="mt-0.5 h-4 w-4 shrink-0 text-primary"
            />
            Movimiento reducido activo: la escena muestra su estado final y solo se anima cuando
            pulsas Reproducir, Invertir o Reiniciar.
          </p>
        )}
      </div>

      <div className="grid gap-5 lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]">
        <LabControls
          settings={settings}
          activePresetId={activePreset?.id}
          onChange={handleChange}
          onApplyPreset={handleApplyPreset}
          onReset={handleReset}
        />
        <LabCode code={code} copied={copied} onCopy={handleCopy} />
      </div>

      <div className="grid gap-3 sm:grid-cols-3">
        <div className="surface-card p-4">
          <Squares2X2Icon aria-hidden="true" className="h-5 w-5 text-primary" />
          <h3 className="mt-2 font-display text-base font-bold text-ink">Persistencia local</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            Tus ajustes se guardan en localStorage con la clave gsap-lab-settings. Nada sale del
            navegador.
          </p>
        </div>
        <div className="surface-card p-4">
          <PlayIcon aria-hidden="true" className="h-5 w-5 text-primary" />
          <h3 className="mt-2 font-display text-base font-bold text-ink">Sin autoplay</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            La timeline arranca en su estado final. Solo se mueve cuando tú pulsas un control de
            reproducción.
          </p>
        </div>
        <div className="surface-card p-4">
          <ArrowPathIcon aria-hidden="true" className="h-5 w-5 text-primary" />
          <h3 className="mt-2 font-display text-base font-bold text-ink">Código sincronizado</h3>
          <p className="mt-1 text-xs leading-relaxed text-muted">
            El snippet TSX se regenera con cada cambio para que puedas copiarlo tal cual en tu
            proyecto.
          </p>
        </div>
      </div>
    </div>
  );
}
