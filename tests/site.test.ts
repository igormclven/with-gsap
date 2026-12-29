import { describe, expect, it } from "vitest";

import { NAV_ITEMS } from "@/content/site";
import { RECIPES, getRecipeBySlug } from "@/content/recipes";
import { HOW_IT_WORKS } from "@/content/how-it-works";
import { buildWebsiteJsonLd } from "@/content/seo";
import { HOME_CONTENT, FEATURED_RECIPE_SLUGS } from "@/content/home";
import {
  DEFAULT_SITE_URL,
  GITHUB_REPO_URL,
  SITE_NAME,
  absoluteUrl,
  normalizeSiteUrl,
} from "@/lib/site";

describe("contenido del sitio", () => {
  it("define cuatro rutas de navegación y enlaces externos seguros", () => {
    expect(NAV_ITEMS.map((item) => item.href)).toEqual([
      "/",
      "/recetas",
      "/laboratorio",
      "/como-funciona",
    ]);
    expect(GITHUB_REPO_URL).toContain("github.com/igormclven/with-gsap");
    expect(SITE_NAME).toBe("GSAP Motion Lab");
  });

  it("incluye ocho recetas únicas con código y plugin representativo", () => {
    expect(RECIPES).toHaveLength(8);
    const slugs = new Set(RECIPES.map((recipe) => recipe.slug));
    expect(slugs.size).toBe(8);

    for (const recipe of RECIPES) {
      expect(recipe.title.length).toBeGreaterThan(0);
      expect(recipe.description.length).toBeGreaterThan(20);
      expect(recipe.code.length).toBeGreaterThan(40);
      expect(getRecipeBySlug(recipe.slug)?.slug).toBe(recipe.slug);
    }

    expect(getRecipeBySlug("split-stagger")?.code).toContain("SplitText");
    expect(getRecipeBySlug("flip-sort")?.code).toContain("Flip");
    expect(getRecipeBySlug("drag-inertia")?.code).toContain("InertiaPlugin");
    expect(getRecipeBySlug("draw-svg")?.code).toContain("DrawSVGPlugin");
    expect(getRecipeBySlug("motion-path")?.code).toContain("MotionPathPlugin");
  });

  it("mantiene coherentes las recetas destacadas de la home", () => {
    for (const slug of FEATURED_RECIPE_SLUGS) {
      expect(getRecipeBySlug(slug)).toBeDefined();
    }
    expect(HOME_CONTENT.story.steps).toHaveLength(3);
    expect(HOME_CONTENT.principles.items).toHaveLength(4);
  });

  it("documenta el antes y el después de la integración con GSAP", () => {
    expect(HOW_IT_WORKS.lifecycle.oldCode).toContain("react-transition-group");
    expect(HOW_IT_WORKS.lifecycle.newCode).toContain("useGSAP");
    expect(HOW_IT_WORKS.plugins.rows.length).toBeGreaterThanOrEqual(6);
  });
});

describe("helpers de URL y SEO", () => {
  it("normaliza la URL canónica y cae al default ante valores inválidos", () => {
    expect(normalizeSiteUrl(undefined)).toBe(DEFAULT_SITE_URL);
    expect(normalizeSiteUrl("")).toBe(DEFAULT_SITE_URL);
    expect(normalizeSiteUrl("no-es-url")).toBe(DEFAULT_SITE_URL);
    expect(normalizeSiteUrl("ftp://ejemplo.com")).toBe(DEFAULT_SITE_URL);
    expect(normalizeSiteUrl("https://ejemplo.com/")).toBe("https://ejemplo.com");
    expect(normalizeSiteUrl("https://ejemplo.com/gsap/")).toBe("https://ejemplo.com/gsap");
  });

  it("construye URLs absolutas y JSON-LD sin datos inventados", () => {
    expect(absoluteUrl("/recetas")).toMatch(/^https?:\/\/.+\/recetas$/);
    expect(absoluteUrl("/")).toMatch(/\/$/);

    const jsonLd = buildWebsiteJsonLd("https://ejemplo.com");
    expect(jsonLd).toEqual({
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: SITE_NAME,
      url: "https://ejemplo.com/",
      description: expect.any(String),
      inLanguage: "es",
    });
  });
});
