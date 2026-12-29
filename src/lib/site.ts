export const SITE_NAME = "GSAP Motion Lab";

export const DEFAULT_SITE_URL = "https://with-gsap.vercel.app";

export const SITE_DESCRIPTION =
  "Laboratorio práctico de animación web con GSAP y Next.js 16: recetas interactivas, un playground de timelines y el patrón correcto para integrar movimiento accesible en React.";

export const GITHUB_REPO_URL = "https://github.com/igormclven/with-gsap";
export const GSAP_DOCS_URL = "https://gsap.com/docs/v3/";
export const GSAP_PLUGINS_URL = "https://gsap.com/docs/v3/Plugins/";
export const GSAP_REACT_URL = "https://gsap.com/resources/React/";
export const GSAP_LICENSE_URL = "https://gsap.com/standard-license/";

export function normalizeSiteUrl(value: string | undefined): string {
  const trimmed = value?.trim();
  if (!trimmed) return DEFAULT_SITE_URL;

  try {
    const url = new URL(trimmed);
    if (url.protocol !== "http:" && url.protocol !== "https:") {
      return DEFAULT_SITE_URL;
    }
    return trimmed.replace(/\/+$/, "");
  } catch {
    return DEFAULT_SITE_URL;
  }
}

export const SITE_URL = normalizeSiteUrl(process.env.NEXT_PUBLIC_SITE_URL);

export function absoluteUrl(path = "/"): string {
  return new URL(path, `${SITE_URL}/`).toString();
}
