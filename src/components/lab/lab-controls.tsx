"use client";

import {
  EASES,
  LAB_LIMITS,
  LAB_PRESETS,
  REPEAT_OPTIONS,
  SPEED_OPTIONS,
  type LabSettings,
  type RepeatOption,
} from "@/lib/lab-settings";

interface LabControlsProps {
  settings: LabSettings;
  activePresetId: string | undefined;
  onChange: <K extends keyof LabSettings>(key: K, value: LabSettings[K]) => void;
  onApplyPreset: (presetId: string) => void;
  onReset: () => void;
}

export function LabControls({
  settings,
  activePresetId,
  onChange,
  onApplyPreset,
  onReset,
}: LabControlsProps) {
  const selectedEase = EASES.find((ease) => ease.value === settings.ease);

  return (
    <div className="surface-card p-5 sm:p-6">
      <div className="flex items-center justify-between gap-3">
        <div>
          <h2 className="font-display text-xl font-bold tracking-[-0.02em] text-ink">Parámetros</h2>
          <p className="mt-1 text-xs text-muted">Cambia un valor y pulsa Reproducir.</p>
        </div>
        <button type="button" className="btn btn-ghost btn-sm" onClick={onReset}>
          Restablecer
        </button>
      </div>

      <div className="mt-5 flex flex-wrap gap-2" role="group" aria-label="Presets">
        {LAB_PRESETS.map((preset) => (
          <button
            key={preset.id}
            type="button"
            className="preset-button"
            aria-pressed={activePresetId === preset.id}
            title={preset.description}
            onClick={() => onApplyPreset(preset.id)}
          >
            {preset.name}
          </button>
        ))}
      </div>

      <div className="mt-6 grid gap-5">
        <div>
          <div className="field-label">
            <label htmlFor="lab-duration">Duración</label>
            <span className="field-value">{settings.duration.toFixed(2)} s</span>
          </div>
          <input
            id="lab-duration"
            type="range"
            min={LAB_LIMITS.duration.min}
            max={LAB_LIMITS.duration.max}
            step={LAB_LIMITS.duration.step}
            value={settings.duration}
            onChange={(event) => onChange("duration", Number(event.target.value))}
            className="field-range"
            aria-valuetext={`${settings.duration.toFixed(2)} segundos`}
          />
        </div>

        <div>
          <div className="field-label">
            <label htmlFor="lab-delay">Retardo</label>
            <span className="field-value">{settings.delay.toFixed(2)} s</span>
          </div>
          <input
            id="lab-delay"
            type="range"
            min={LAB_LIMITS.delay.min}
            max={LAB_LIMITS.delay.max}
            step={LAB_LIMITS.delay.step}
            value={settings.delay}
            onChange={(event) => onChange("delay", Number(event.target.value))}
            className="field-range"
            aria-valuetext={`${settings.delay.toFixed(2)} segundos`}
          />
        </div>

        <div>
          <div className="field-label">
            <label htmlFor="lab-stagger">Stagger</label>
            <span className="field-value">{settings.stagger.toFixed(2)} s</span>
          </div>
          <input
            id="lab-stagger"
            type="range"
            min={LAB_LIMITS.stagger.min}
            max={LAB_LIMITS.stagger.max}
            step={LAB_LIMITS.stagger.step}
            value={settings.stagger}
            onChange={(event) => onChange("stagger", Number(event.target.value))}
            className="field-range"
            aria-valuetext={`${settings.stagger.toFixed(2)} segundos`}
          />
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div>
            <label htmlFor="lab-ease" className="field-label">
              <span>Easing</span>
            </label>
            <select
              id="lab-ease"
              className="field-select"
              value={settings.ease}
              onChange={(event) => onChange("ease", event.target.value as LabSettings["ease"])}
            >
              {EASES.map((ease) => (
                <option key={ease.value} value={ease.value}>
                  {ease.label}
                </option>
              ))}
            </select>
            {selectedEase && (
              <p className="mt-1.5 text-[0.7rem] leading-relaxed text-muted">{selectedEase.hint}</p>
            )}
          </div>

          <div>
            <label htmlFor="lab-repeat" className="field-label">
              <span>Repeticiones</span>
            </label>
            <select
              id="lab-repeat"
              className="field-select"
              value={settings.repeat}
              onChange={(event) => onChange("repeat", event.target.value as RepeatOption)}
            >
              {REPEAT_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 sm:items-end">
          <div>
            <label htmlFor="lab-speed" className="field-label">
              <span>Velocidad</span>
            </label>
            <select
              id="lab-speed"
              className="field-select"
              value={String(settings.timeScale)}
              onChange={(event) => onChange("timeScale", Number(event.target.value))}
            >
              {SPEED_OPTIONS.map((option) => (
                <option key={option.value} value={option.value}>
                  {option.label}
                </option>
              ))}
            </select>
          </div>

          <label
            htmlFor="lab-yoyo"
            className="flex min-h-11 cursor-pointer items-center gap-3 rounded-xl border border-line bg-bg px-3 py-2 text-sm text-ink"
          >
            <input
              id="lab-yoyo"
              type="checkbox"
              checked={settings.yoyo}
              onChange={(event) => onChange("yoyo", event.target.checked)}
              className="h-4 w-4 shrink-0 accent-[var(--primary)]"
            />
            Yoyo (ida y vuelta)
          </label>
        </div>
      </div>
    </div>
  );
}
