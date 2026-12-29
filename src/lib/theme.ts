export const THEME_STORAGE_KEY = "gsap-lab-theme";
export const THEME_EVENT = "gsap-lab-theme-change";
export const THEME_MEDIA_QUERY = "(prefers-color-scheme: light)";

export type Theme = "dark" | "light";

export function isTheme(value: unknown): value is Theme {
  return value === "dark" || value === "light";
}

export function resolveTheme(stored: string | null | undefined, prefersLight: boolean): Theme {
  if (isTheme(stored)) return stored;
  return prefersLight ? "light" : "dark";
}

export function buildThemeInitScript(): string {
  return `(function(){try{var k=${JSON.stringify(
    THEME_STORAGE_KEY,
  )};var s=localStorage.getItem(k);var t=s==="light"||s==="dark"?s:window.matchMedia(${JSON.stringify(
    THEME_MEDIA_QUERY,
  )}).matches?"light":"dark";document.documentElement.dataset.theme=t;document.documentElement.style.colorScheme=t;}catch(e){document.documentElement.dataset.theme="dark";}})();`;
}

export function getDocumentTheme(): Theme {
  if (typeof document === "undefined") return "dark";
  const value = document.documentElement.dataset.theme;
  return isTheme(value) ? value : "dark";
}

export function applyTheme(theme: Theme, persist = true): void {
  if (typeof document === "undefined") return;

  document.documentElement.dataset.theme = theme;
  document.documentElement.style.colorScheme = theme;

  if (persist && typeof window !== "undefined") {
    try {
      window.localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Almacenamiento bloqueado: el tema sigue funcionando en la sesión.
    }
  }

  if (typeof window !== "undefined") {
    window.dispatchEvent(new CustomEvent(THEME_EVENT, { detail: theme }));
  }
}
