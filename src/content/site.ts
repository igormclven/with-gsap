import {
  GITHUB_REPO_URL,
  GSAP_DOCS_URL,
  GSAP_LICENSE_URL,
  GSAP_PLUGINS_URL,
  GSAP_REACT_URL,
} from "@/lib/site";

export const NAV_ITEMS = [
  { href: "/", label: "Inicio" },
  { href: "/recetas", label: "Recetas" },
  { href: "/laboratorio", label: "Laboratorio" },
  { href: "/como-funciona", label: "Cómo funciona" },
] as const;

export type NavItem = (typeof NAV_ITEMS)[number];

export const FOOTER_NAV = NAV_ITEMS;

export const FOOTER_RESOURCES = [
  { href: GITHUB_REPO_URL, label: "Repositorio en GitHub", external: true },
  { href: GSAP_DOCS_URL, label: "Documentación de GSAP", external: true },
  { href: GSAP_PLUGINS_URL, label: "Plugins de GSAP", external: true },
  { href: GSAP_REACT_URL, label: "GSAP + React", external: true },
  { href: GSAP_LICENSE_URL, label: "Licencia estándar de GSAP", external: true },
] as const;

export const HEADER_GITHUB_LABEL = "Abrir repositorio with-gsap en GitHub";
