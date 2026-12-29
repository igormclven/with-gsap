import { describe, expect, it, vi } from "vitest";

import {
  THEME_EVENT,
  THEME_MEDIA_QUERY,
  THEME_STORAGE_KEY,
  applyTheme,
  buildThemeInitScript,
  getDocumentTheme,
  isTheme,
  resolveTheme,
} from "@/lib/theme";

describe("theme helpers", () => {
  it("valida y resuelve el tema guardado con fallback al sistema", () => {
    expect(isTheme("dark")).toBe(true);
    expect(isTheme("light")).toBe(true);
    expect(isTheme("sepia")).toBe(false);

    expect(resolveTheme("light", false)).toBe("light");
    expect(resolveTheme("dark", true)).toBe("dark");
    expect(resolveTheme(null, true)).toBe("light");
    expect(resolveTheme("invalido", false)).toBe("dark");
  });

  it("genera un script anti-FOUC con la clave y la media query esperadas", () => {
    const script = buildThemeInitScript();

    expect(script).toContain(THEME_STORAGE_KEY);
    expect(script).toContain(THEME_MEDIA_QUERY);
    expect(script).toContain("dataset.theme");
    expect(script).toContain("localStorage.getItem");
  });

  it("aplica el tema al documento, persiste y emite el evento", () => {
    const listener = vi.fn();
    window.addEventListener(THEME_EVENT, listener);

    applyTheme("light");

    expect(document.documentElement.dataset.theme).toBe("light");
    expect(document.documentElement.style.colorScheme).toBe("light");
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(getDocumentTheme()).toBe("light");
    expect(listener).toHaveBeenCalledTimes(1);

    applyTheme("dark", false);
    expect(window.localStorage.getItem(THEME_STORAGE_KEY)).toBe("light");
    expect(getDocumentTheme()).toBe("dark");

    window.removeEventListener(THEME_EVENT, listener);
  });
});
