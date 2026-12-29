import { describe, expect, it } from "vitest";

import {
  DEFAULT_LAB_SETTINGS,
  EASES,
  LAB_PRESETS,
  LAB_STORAGE_KEY,
  cloneLabSettings,
  getMatchingPreset,
  getRepeatNumber,
  loadLabSettings,
  parseLabSettings,
  parseLabSettingsJson,
  saveLabSettings,
  serializeLabSettings,
  settingsEqual,
  type LabSettings,
} from "@/lib/lab-settings";

describe("lab settings", () => {
  it("define easings, presets y defaults válidos", () => {
    expect(EASES.length).toBeGreaterThanOrEqual(5);
    expect(DEFAULT_LAB_SETTINGS.ease).toBe("power3.out");
    expect(LAB_PRESETS).toHaveLength(4);

    for (const preset of LAB_PRESETS) {
      expect(parseLabSettings(preset.settings)).toEqual(preset.settings);
      expect(getMatchingPreset(preset.settings)?.id).toBe(preset.id);
    }
  });

  it("devuelve defaults ante entradas inválidas y clampa rangos", () => {
    expect(parseLabSettings(null)).toEqual(DEFAULT_LAB_SETTINGS);
    expect(parseLabSettings("texto")).toEqual(DEFAULT_LAB_SETTINGS);

    const parsed = parseLabSettings({
      duration: 99,
      delay: -4,
      stagger: 8,
      ease: "inventado",
      repeat: "muchas",
      yoyo: "sí",
      timeScale: 9,
    });

    expect(parsed.duration).toBe(2.5);
    expect(parsed.delay).toBe(0);
    expect(parsed.stagger).toBe(0.25);
    expect(parsed.ease).toBe(DEFAULT_LAB_SETTINGS.ease);
    expect(parsed.repeat).toBe(DEFAULT_LAB_SETTINGS.repeat);
    expect(parsed.yoyo).toBe(DEFAULT_LAB_SETTINGS.yoyo);
    expect(parsed.timeScale).toBe(1);
  });

  it("normaliza repeticiones numéricas y valores permitidos", () => {
    expect(parseLabSettings({ repeat: 2 }).repeat).toBe("2");
    expect(parseLabSettings({ repeat: "infinite" }).repeat).toBe("infinite");
    expect(parseLabSettings({ repeat: 7 }).repeat).toBe("0");
    expect(parseLabSettings({ timeScale: 2 }).timeScale).toBe(2);
    expect(parseLabSettings({ ease: "bounce.out" }).ease).toBe("bounce.out");
  });

  it("parsea JSON inválido sin lanzar y serializa de forma estable", () => {
    expect(parseLabSettingsJson("{")).toEqual(DEFAULT_LAB_SETTINGS);
    expect(parseLabSettingsJson(null)).toEqual(DEFAULT_LAB_SETTINGS);
    expect(parseLabSettingsJson('{"duration": 1.4}').duration).toBe(1.4);

    const settings = { ...cloneLabSettings(DEFAULT_LAB_SETTINGS), duration: 1.2 };
    expect(parseLabSettingsJson(serializeLabSettings(settings))).toEqual(settings);
  });

  it("carga y guarda usando un storage compatible y tolera fallos", () => {
    const store = new Map<string, string>();
    const storage = {
      getItem: (key: string) => store.get(key) ?? null,
      setItem: (key: string, value: string) => {
        store.set(key, value);
      },
    };

    const custom: LabSettings = {
      ...cloneLabSettings(DEFAULT_LAB_SETTINGS),
      ease: "bounce.out",
      yoyo: true,
      repeat: "infinite",
      timeScale: 2,
    };

    expect(saveLabSettings(custom, storage)).toBe(true);
    expect(store.get(LAB_STORAGE_KEY)).toBe(serializeLabSettings(custom));
    expect(loadLabSettings(storage)).toEqual(custom);

    const brokenStorage = {
      getItem: () => {
        throw new Error("bloqueado");
      },
      setItem: () => {
        throw new Error("bloqueado");
      },
    };

    expect(loadLabSettings(brokenStorage)).toEqual(DEFAULT_LAB_SETTINGS);
    expect(saveLabSettings(custom, brokenStorage)).toBe(false);
    expect(loadLabSettings(null)).toEqual(DEFAULT_LAB_SETTINGS);
  });

  it("compara ajustes y traduce repeticiones a GSAP", () => {
    expect(settingsEqual(DEFAULT_LAB_SETTINGS, cloneLabSettings(DEFAULT_LAB_SETTINGS))).toBe(true);
    expect(
      settingsEqual(DEFAULT_LAB_SETTINGS, {
        ...DEFAULT_LAB_SETTINGS,
        duration: 1.5,
      }),
    ).toBe(false);
    expect(getRepeatNumber("infinite")).toBe(-1);
    expect(getRepeatNumber("2")).toBe(2);
  });
});
