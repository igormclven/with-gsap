export const LAB_STORAGE_KEY = "gsap-lab-settings";

export const EASES = [
  {
    value: "power3.out",
    label: "power3.out",
    hint: "Suave y directa, ideal para interfaces.",
  },
  {
    value: "back.out(1.7)",
    label: "back.out(1.7)",
    hint: "Llega con un pequeño rebote de anticipación.",
  },
  {
    value: "elastic.out(1, 0.5)",
    label: "elastic.out(1, 0.5)",
    hint: "Oscilación elástica con amortiguación.",
  },
  {
    value: "bounce.out",
    label: "bounce.out",
    hint: "Rebotes secos al final del recorrido.",
  },
  {
    value: "none",
    label: "none",
    hint: "Sin curva: velocidad lineal constante.",
  },
] as const;

export type EaseOption = (typeof EASES)[number]["value"];

export const REPEAT_OPTIONS = [
  { value: "0", label: "Sin repetición", numeric: 0 },
  { value: "1", label: "1 repetición", numeric: 1 },
  { value: "2", label: "2 repeticiones", numeric: 2 },
  { value: "infinite", label: "Infinitas", numeric: -1 },
] as const;

export type RepeatOption = (typeof REPEAT_OPTIONS)[number]["value"];

export const SPEED_OPTIONS = [
  { value: "0.5", label: "0,5×", numeric: 0.5 },
  { value: "1", label: "1×", numeric: 1 },
  { value: "2", label: "2×", numeric: 2 },
] as const;

export type SpeedOption = (typeof SPEED_OPTIONS)[number]["value"];

export const LAB_LIMITS = {
  duration: { min: 0.2, max: 2.5, step: 0.1 },
  delay: { min: 0, max: 1, step: 0.05 },
  stagger: { min: 0, max: 0.25, step: 0.01 },
} as const;

export interface LabSettings {
  duration: number;
  delay: number;
  ease: EaseOption;
  stagger: number;
  repeat: RepeatOption;
  yoyo: boolean;
  timeScale: number;
}

export interface LabPreset {
  id: string;
  name: string;
  description: string;
  settings: LabSettings;
}

export const DEFAULT_LAB_SETTINGS: LabSettings = {
  duration: 0.9,
  delay: 0.1,
  ease: "power3.out",
  stagger: 0.08,
  repeat: "0",
  yoyo: false,
  timeScale: 1,
};

export const LAB_PRESETS: LabPreset[] = [
  {
    id: "suave",
    name: "Suave",
    description: "Entrada limpia, sin rebotes.",
    settings: {
      duration: 1,
      delay: 0.1,
      ease: "power3.out",
      stagger: 0.06,
      repeat: "0",
      yoyo: false,
      timeScale: 1,
    },
  },
  {
    id: "rebote",
    name: "Rebote",
    description: "Aterrizaje con bounce.out.",
    settings: {
      duration: 0.9,
      delay: 0,
      ease: "bounce.out",
      stagger: 0.05,
      repeat: "0",
      yoyo: false,
      timeScale: 1,
    },
  },
  {
    id: "elastico",
    name: "Elástico",
    description: "Ida y vuelta con elastic.out.",
    settings: {
      duration: 1.25,
      delay: 0,
      ease: "elastic.out(1, 0.5)",
      stagger: 0.06,
      repeat: "1",
      yoyo: true,
      timeScale: 1,
    },
  },
  {
    id: "escalonado",
    name: "Escalonado",
    description: "Más separación entre formas.",
    settings: {
      duration: 0.65,
      delay: 0,
      ease: "power3.out",
      stagger: 0.18,
      repeat: "0",
      yoyo: false,
      timeScale: 1,
    },
  },
];

export function cloneLabSettings(settings: LabSettings): LabSettings {
  return { ...settings };
}

function clampNumber(value: unknown, min: number, max: number, fallback: number): number {
  if (typeof value !== "number" || !Number.isFinite(value)) return fallback;
  const clamped = Math.min(max, Math.max(min, value));
  return Math.round(clamped * 100) / 100;
}

function isEaseOption(value: unknown): value is EaseOption {
  return EASES.some((ease) => ease.value === value);
}

function isRepeatOption(value: unknown): value is RepeatOption {
  if (typeof value === "number") {
    return value === 0 || value === 1 || value === 2;
  }
  if (typeof value !== "string") return false;
  return REPEAT_OPTIONS.some((option) => option.value === value);
}

function normalizeRepeat(value: unknown): RepeatOption {
  if (typeof value === "number") {
    if (value === 0 || value === 1 || value === 2) return String(value) as RepeatOption;
    return DEFAULT_LAB_SETTINGS.repeat;
  }
  if (isRepeatOption(value)) return value;
  return DEFAULT_LAB_SETTINGS.repeat;
}

function normalizeSpeed(value: unknown): number {
  if (typeof value !== "number") return DEFAULT_LAB_SETTINGS.timeScale;
  return SPEED_OPTIONS.some((option) => option.numeric === value)
    ? value
    : DEFAULT_LAB_SETTINGS.timeScale;
}

export function parseLabSettings(raw: unknown): LabSettings {
  if (typeof raw !== "object" || raw === null) {
    return cloneLabSettings(DEFAULT_LAB_SETTINGS);
  }

  const candidate = raw as Record<string, unknown>;

  return {
    duration: clampNumber(
      candidate.duration,
      LAB_LIMITS.duration.min,
      LAB_LIMITS.duration.max,
      DEFAULT_LAB_SETTINGS.duration,
    ),
    delay: clampNumber(
      candidate.delay,
      LAB_LIMITS.delay.min,
      LAB_LIMITS.delay.max,
      DEFAULT_LAB_SETTINGS.delay,
    ),
    ease: isEaseOption(candidate.ease) ? candidate.ease : DEFAULT_LAB_SETTINGS.ease,
    stagger: clampNumber(
      candidate.stagger,
      LAB_LIMITS.stagger.min,
      LAB_LIMITS.stagger.max,
      DEFAULT_LAB_SETTINGS.stagger,
    ),
    repeat: normalizeRepeat(candidate.repeat),
    yoyo: typeof candidate.yoyo === "boolean" ? candidate.yoyo : DEFAULT_LAB_SETTINGS.yoyo,
    timeScale: normalizeSpeed(candidate.timeScale),
  };
}

export function parseLabSettingsJson(value: string | null): LabSettings {
  if (!value) return cloneLabSettings(DEFAULT_LAB_SETTINGS);

  try {
    return parseLabSettings(JSON.parse(value));
  } catch {
    return cloneLabSettings(DEFAULT_LAB_SETTINGS);
  }
}

export function serializeLabSettings(settings: LabSettings): string {
  return JSON.stringify(settings);
}

type StorageLike = Pick<Storage, "getItem" | "setItem">;

function getDefaultStorage(): StorageLike | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage;
  } catch {
    return null;
  }
}

export function loadLabSettings(storage: StorageLike | null = getDefaultStorage()): LabSettings {
  if (!storage) return cloneLabSettings(DEFAULT_LAB_SETTINGS);
  try {
    return parseLabSettingsJson(storage.getItem(LAB_STORAGE_KEY));
  } catch {
    return cloneLabSettings(DEFAULT_LAB_SETTINGS);
  }
}

export function saveLabSettings(
  settings: LabSettings,
  storage: StorageLike | null = getDefaultStorage(),
): boolean {
  if (!storage) return false;
  try {
    storage.setItem(LAB_STORAGE_KEY, serializeLabSettings(settings));
    return true;
  } catch {
    return false;
  }
}

export function settingsEqual(a: LabSettings, b: LabSettings): boolean {
  return (
    a.duration === b.duration &&
    a.delay === b.delay &&
    a.ease === b.ease &&
    a.stagger === b.stagger &&
    a.repeat === b.repeat &&
    a.yoyo === b.yoyo &&
    a.timeScale === b.timeScale
  );
}

export function getMatchingPreset(settings: LabSettings): LabPreset | undefined {
  return LAB_PRESETS.find((preset) => settingsEqual(preset.settings, settings));
}

export function getRepeatNumber(repeat: RepeatOption): number {
  return repeat === "infinite" ? -1 : Number(repeat);
}
