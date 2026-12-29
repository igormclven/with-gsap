import AxeBuilder from "@axe-core/playwright";
import { expect, test, type Locator, type Page } from "@playwright/test";

const MAIN_PAGES = ["/", "/recetas", "/laboratorio", "/como-funciona"] as const;

async function setRangeValue(page: Page, label: string, value: string): Promise<void> {
  const input = page.getByLabel(label, { exact: true });
  await input.evaluate((element, nextValue) => {
    const range = element as HTMLInputElement;
    const setter = Object.getOwnPropertyDescriptor(window.HTMLInputElement.prototype, "value")?.set;
    setter?.call(range, nextValue);
    range.dispatchEvent(new Event("input", { bubbles: true }));
    range.dispatchEvent(new Event("change", { bubbles: true }));
  }, value);
}

async function readTranslate(locator: Locator): Promise<{ x: number; y: number }> {
  return locator.evaluate((element) => {
    const transform = window.getComputedStyle(element).transform;
    if (!transform || transform === "none") return { x: 0, y: 0 };
    const match = transform.match(/matrix\(([^)]+)\)/);
    if (!match?.[1]) return { x: 0, y: 0 };
    const values = match[1].split(",").map((part) => Number(part.trim()));
    return { x: values[4] ?? 0, y: values[5] ?? 0 };
  });
}

async function expectNoHorizontalOverflow(page: Page): Promise<void> {
  await expect(page.locator("h1").first()).toBeVisible();
  const overflow = await page.evaluate(
    () => document.documentElement.scrollWidth - window.innerWidth,
  );
  expect(overflow).toBeLessThanOrEqual(1);
}

test.describe("Inicio", () => {
  test("presenta hero, navegación, historia y contenido sin errores de consola", async ({
    page,
  }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/");
    await expect(page).toHaveTitle(/GSAP Motion Lab/);
    await expect(page.locator("html")).toHaveAttribute("lang", "es");
    await expect(page.getByRole("heading", { level: 1 })).toHaveCount(1);
    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Movimiento que explica, no solo decora\./,
      }),
    ).toBeVisible();

    const mainNav = page.getByRole("navigation", {
      name: "Navegación principal",
    });
    await expect(mainNav).toBeVisible();
    for (const label of ["Inicio", "Recetas", "Laboratorio", "Cómo funciona"]) {
      await expect(mainNav.getByRole("link", { name: label })).toBeVisible();
    }
    await expect(page.getByRole("button", { name: "Abrir menú" })).toBeHidden();

    const introButton = page.getByRole("button", {
      name: "Reproducir introducción",
    });
    await expect(introButton).toBeVisible();
    await introButton.click();
    await expect(page.getByRole("img", { name: /Escena de demostración/ })).toBeVisible();

    await expect(page.locator(".story-step")).toHaveCount(3);
    for (const title of ["Revelar", "Guiar", "Transformar"]) {
      await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    }
    await expect(page.locator(".pin-spacer")).toHaveCount(1);

    await expect(page.locator('a[href="/recetas#split-stagger"]')).toHaveCount(1);
    await expect(page.locator('a[href="/laboratorio"]').first()).toBeVisible();

    const jsonLd = await page.locator('script[type="application/ld+json"]').textContent();
    expect(jsonLd).toContain('"@type":"WebSite"');
    expect(jsonLd).toContain('"inLanguage":"es"');

    const canonical = await page.locator('link[rel="canonical"]').getAttribute("href");
    expect(canonical).toContain("with-gsap.vercel.app");

    expect(errors).toEqual([]);
  });

  test("respeta prefers-reduced-motion sin pin ni animaciones automáticas", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");

    await expect(
      page.getByRole("heading", {
        level: 1,
        name: /Movimiento que explica, no solo decora\./,
      }),
    ).toBeVisible();
    await expect(page.locator(".pin-spacer")).toHaveCount(0);
    await expect(page.locator(".story-step")).toHaveCount(3);
    for (const title of ["Revelar", "Guiar", "Transformar"]) {
      await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    }

    await page.getByRole("link", { name: "Ver las ocho recetas" }).click();
    await expect(page).toHaveURL(/\/recetas$/);
    await expect(page.locator(".recipe-card")).toHaveCount(8);
    await expect(page.getByRole("heading", { name: "Entrada tipográfica" })).toBeVisible();
    await expect(page.locator("#split-stagger .recipe-stage h3").first()).toContainText(
      "Cada línea entra a su ritmo.",
    );
  });
});

test.describe("Navegación y tema", () => {
  test("navega en escritorio y abre el drawer móvil con diálogo nativo", async ({ page }) => {
    await page.goto("/");
    await page
      .getByRole("navigation", { name: "Navegación principal" })
      .getByRole("link", { name: "Recetas" })
      .click();
    await expect(page).toHaveURL(/\/recetas$/);
    await expect(page.getByRole("heading", { level: 1, name: /Ocho recetas/ })).toBeVisible();

    await page.setViewportSize({ width: 390, height: 844 });
    await page.getByRole("button", { name: "Abrir menú" }).click();

    const dialog = page.getByRole("dialog", { name: "Menú de navegación" });
    await expect(dialog).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Inicio" })).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Laboratorio" })).toBeVisible();
    await expect(dialog.getByRole("link", { name: "Cómo funciona" })).toBeVisible();

    await page.keyboard.press("Escape");
    await expect(dialog).toBeHidden();

    await page.getByRole("button", { name: "Abrir menú" }).click();
    await expect(dialog).toBeVisible();
    await dialog.getByRole("link", { name: "Laboratorio" }).click();
    await expect(page).toHaveURL(/\/laboratorio$/);
    await expect(dialog).toBeHidden();
    await expect(page.getByRole("heading", { level: 1, name: /Ajusta la curva/ })).toBeVisible();
  });

  test("alterna entre tema oscuro y claro y persiste al recargar", async ({ page }) => {
    await page.goto("/");
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");

    const toggle = page.getByRole("button", {
      name: "Cambiar entre tema claro y oscuro",
    });
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    expect(await page.evaluate(() => window.localStorage.getItem("gsap-lab-theme"))).toBe("light");

    await page.reload();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
    await toggle.click();
    await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  });

  test("no tiene overflow horizontal en móvil, tablet y escritorio", async ({ page }) => {
    await page.setViewportSize({ width: 390, height: 844 });
    for (const route of MAIN_PAGES) {
      await page.goto(route);
      await expectNoHorizontalOverflow(page);
    }

    await page.setViewportSize({ width: 360, height: 800 });
    await page.goto("/");
    await expectNoHorizontalOverflow(page);

    await page.setViewportSize({ width: 768, height: 900 });
    await page.goto("/");
    await expectNoHorizontalOverflow(page);
    await page.goto("/recetas");
    await expectNoHorizontalOverflow(page);
  });
});

test.describe("Recetas", () => {
  test("muestra las ocho recetas con código desplegable y las reproduce", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/recetas");
    await expect(page.getByRole("heading", { level: 1, name: /Ocho recetas/ })).toBeVisible();
    await expect(page.locator(".recipe-card")).toHaveCount(8);
    await expect(page.locator(".recipe-card details")).toHaveCount(8);

    const firstCard = page.locator("#split-stagger");
    await firstCard.locator("summary").click();
    await expect(firstCard.locator(".code-scroll")).toBeVisible();
    await expect(firstCard.locator(".code-scroll")).toContainText("SplitText");

    await firstCard.getByRole("button", { name: "Reproducir: Entrada tipográfica" }).click();
    await expect(firstCard.locator(".recipe-stage h3")).toContainText(
      "Cada línea entra a su ritmo.",
    );

    const revealCard = page.locator("#scroll-reveal");
    await revealCard.scrollIntoViewIfNeeded();
    await revealCard.getByRole("button", { name: "Reproducir: Revelado al hacer scroll" }).click();
    await expect(revealCard.locator(".reveal-card")).toHaveCount(3);

    const scrubCard = page.locator("#scroll-scrub");
    await scrubCard.scrollIntoViewIfNeeded();
    await scrubCard.getByRole("button", { name: "Reproducir: Progreso con scrub" }).click();
    await expect(scrubCard.locator(".recipe-stage")).toContainText("100%", {
      timeout: 4000,
    });

    const counterCard = page.locator("#counter");
    await counterCard.scrollIntoViewIfNeeded();
    await counterCard.getByRole("button", { name: "Reproducir: Cifras animadas" }).click();
    await expect(counterCard.locator(".tabular-nums")).toHaveText("60", {
      timeout: 4000,
    });

    expect(errors).toEqual([]);
  });

  test("reordena con Flip, restablece y arrastra la ficha con teclado", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/recetas");
    const flipCard = page.locator("#flip-sort");
    await flipCard.scrollIntoViewIfNeeded();
    await expect(flipCard.locator('[aria-live="polite"]')).toHaveText("Orden: 01 · 02 · 03 · 04");
    await flipCard.getByRole("button", { name: "Reordenar con Flip: reordenar tarjetas" }).click();
    await expect(flipCard.locator('[aria-live="polite"]')).toHaveText("Orden: 04 · 03 · 02 · 01");
    await expect(flipCard.locator(".flip-card").first()).toHaveText("04");

    await flipCard.getByRole("button", { name: "Restablecer orden: Reordenar con Flip" }).click();
    await expect(flipCard.locator('[aria-live="polite"]')).toHaveText("Orden: 01 · 02 · 03 · 04");

    const dragCard = page.locator("#drag-inertia");
    await dragCard.scrollIntoViewIfNeeded();
    const handle = dragCard.locator(".recipe-stage button");
    await handle.focus();
    await page.keyboard.press("ArrowRight");
    await expect
      .poll(async () => (await readTranslate(handle)).x, { timeout: 3000 })
      .toBeGreaterThan(5);

    await dragCard.getByRole("button", { name: "Restablecer: Arrastrar con inercia" }).click();
    await expect
      .poll(async () => Math.abs((await readTranslate(handle)).x), {
        timeout: 3000,
      })
      .toBeLessThan(1);

    await handle.focus();
    await page.keyboard.press("ArrowDown");
    await expect
      .poll(async () => (await readTranslate(handle)).y, { timeout: 3000 })
      .toBeGreaterThan(5);

    expect(errors).toEqual([]);
  });
});

test.describe("Laboratorio", () => {
  test("actualiza el código, aplica presets, copia y persiste ajustes", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/laboratorio");
    await expect(page.getByRole("heading", { level: 1, name: /Ajusta la curva/ })).toBeVisible();
    const code = page.locator(".code-scroll pre");
    await expect(code).toContainText("duration: 0.9");
    await expect(
      page.getByRole("progressbar", { name: /Progreso de la animación/ }),
    ).toHaveAttribute("aria-valuenow", "100");

    await setRangeValue(page, "Duración", "1.5");
    await setRangeValue(page, "Retardo", "0.3");
    await page.getByLabel("Easing").selectOption("bounce.out");
    await page.getByLabel("Repeticiones").selectOption("1");
    await page.getByLabel("Yoyo (ida y vuelta)").check();
    await page.getByLabel("Velocidad").selectOption("2");

    await expect(code).toContainText("duration: 1.5");
    await expect(code).toContainText("delay: 0.3");
    await expect(code).toContainText('ease: "bounce.out"');
    await expect(code).toContainText("repeat: 1");
    await expect(code).toContainText("yoyo: true");
    await expect(code).toContainText("timeScale(2)");

    const stored = await page.evaluate(() => window.localStorage.getItem("gsap-lab-settings"));
    expect(stored).toContain('"ease":"bounce.out"');

    await page.reload();
    await expect(page.getByLabel("Easing")).toHaveValue("bounce.out", {
      timeout: 4000,
    });
    await expect(page.getByLabel("Duración")).toHaveValue("1.5");
    await expect(page.getByLabel("Yoyo (ida y vuelta)")).toBeChecked();
    await expect(code).toContainText('ease: "bounce.out"');

    await page.getByRole("button", { name: "Suave" }).click();
    await expect(page.getByLabel("Easing")).toHaveValue("power3.out");
    await expect(page.getByLabel("Duración")).toHaveValue("1");
    await expect(page.getByLabel("Yoyo (ida y vuelta)")).not.toBeChecked();
    await expect(code).toContainText('ease: "power3.out"');

    await page.getByRole("button", { name: "Restablecer" }).click();
    await expect(page.getByLabel("Easing")).toHaveValue("power3.out");
    await expect(page.getByLabel("Duración")).toHaveValue("0.9");
    await expect(code).toContainText("duration: 0.9");

    await page.getByRole("button", { name: "Copiar código generado" }).click();
    const copiedButton = page.getByRole("button", { name: "Código copiado" });
    await expect(copiedButton).toBeVisible();
    await expect(copiedButton).toContainText("Copiado");

    expect(errors).toEqual([]);
  });

  test("controla la timeline con play, pausa, reinicio e inversión", async ({ page }) => {
    const errors: string[] = [];
    page.on("pageerror", (error) => errors.push(error.message));
    page.on("console", (message) => {
      if (message.type() === "error") errors.push(message.text());
    });

    await page.goto("/laboratorio");
    const progress = page.getByRole("progressbar", {
      name: /Progreso de la animación/,
    });

    await page.getByRole("button", { name: "Reproducir animación" }).click();
    await page.waitForTimeout(300);
    await page.getByRole("button", { name: "Pausar animación" }).click();
    const paused = Number(await progress.getAttribute("aria-valuenow"));
    expect(paused).toBeGreaterThan(0);
    expect(paused).toBeLessThan(100);

    await page.waitForTimeout(250);
    expect(Number(await progress.getAttribute("aria-valuenow"))).toBe(paused);

    await page.getByRole("button", { name: "Reiniciar animación" }).click();
    await expect(progress).toHaveAttribute("aria-valuenow", "100", {
      timeout: 3000,
    });
    await page.getByRole("button", { name: "Pausar animación" }).click();

    await page.getByRole("button", { name: "Invertir animación" }).click();
    await page.waitForTimeout(200);
    await page.getByRole("button", { name: "Pausar animación" }).click();
    const reversed = Number(await progress.getAttribute("aria-valuenow"));
    expect(reversed).toBeLessThan(100);

    expect(errors).toEqual([]);
  });

  test("con movimiento reducido no hay autoplay y muestra el aviso", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/laboratorio");

    await expect(page.getByText(/Movimiento reducido activo/)).toBeVisible();
    const progress = page.getByRole("progressbar", {
      name: /Progreso de la animación/,
    });
    await expect(progress).toHaveAttribute("aria-valuenow", "100");
    await page.waitForTimeout(350);
    await expect(progress).toHaveAttribute("aria-valuenow", "100");

    await page.getByRole("button", { name: "Reproducir animación" }).click();
    await expect(progress).not.toHaveAttribute("aria-valuenow", "100", {
      timeout: 1500,
    });
    await expect(progress).toHaveAttribute("aria-valuenow", "100", {
      timeout: 4000,
    });
  });
});

test.describe("SEO, assets, cabeceras y accesibilidad", () => {
  test("sirve metadatos, sitemap, manifest, OG, iconos, cabeceras y 404", async ({
    page,
    request,
  }) => {
    const home = await request.get("/");
    expect(home.status()).toBe(200);
    expect(home.headers()["x-content-type-options"]).toBe("nosniff");
    expect(home.headers()["x-frame-options"]).toBe("SAMEORIGIN");
    expect(home.headers()["referrer-policy"]).toBe("strict-origin-when-cross-origin");
    expect(home.headers()["x-powered-by"]).toBeUndefined();

    const robots = await request.get("/robots.txt");
    expect(robots.status()).toBe(200);
    const robotsText = await robots.text();
    expect(robotsText).toContain("Sitemap:");
    expect(robotsText).toContain("with-gsap.vercel.app");

    const sitemap = await request.get("/sitemap.xml");
    expect(sitemap.status()).toBe(200);
    const sitemapText = await sitemap.text();
    for (const route of ["", "recetas", "laboratorio", "como-funciona"]) {
      expect(sitemapText).toContain(route ? `/${route}/` : "with-gsap.vercel.app/");
    }

    const manifest = await request.get("/manifest.webmanifest");
    expect(manifest.status()).toBe(200);
    const manifestJson = (await manifest.json()) as {
      name?: string;
      icons?: unknown[];
    };
    expect(manifestJson.name).toBe("GSAP Motion Lab");
    expect(manifestJson.icons?.length).toBe(2);

    for (const asset of [
      "/og-image.png",
      "/icon.svg",
      "/apple-icon.png",
      "/favicon.ico",
      "/icons/icon-192.png",
      "/icons/icon-512.png",
    ]) {
      const response = await request.get(asset);
      expect(response.status(), asset).toBe(200);
    }

    expect((await request.get("/api/hello")).status()).toBe(404);

    const notFound = await page.goto("/no-existe");
    expect(notFound?.status()).toBe(404);
    await expect(
      page.getByRole("heading", { level: 1, name: /Esta escena no existe/ }),
    ).toBeVisible();

    await page.goto("/");
    const metadata = await page.evaluate(() => ({
      canonical: document.querySelector('link[rel="canonical"]')?.getAttribute("href"),
      ogImage: document.querySelector('meta[property="og:image"]')?.getAttribute("content"),
      jsonLd: document.querySelector('script[type="application/ld+json"]')?.textContent,
      title: document.title,
    }));
    expect(metadata.canonical).toContain("with-gsap.vercel.app");
    expect(metadata.ogImage).toContain("og-image.png");
    expect(metadata.jsonLd).toContain('"@type":"WebSite"');
    expect(metadata.title).toContain("GSAP Motion Lab");

    const externalWithoutRel = await page.locator('a[target="_blank"]').evaluateAll((links) =>
      links
        .filter((link) => {
          const rel = link.getAttribute("rel") ?? "";
          return !rel.includes("noopener") || !rel.includes("noreferrer");
        })
        .map((link) => link.getAttribute("href")),
    );
    expect(externalWithoutRel).toEqual([]);
  });

  for (const route of MAIN_PAGES) {
    test(`sin violaciones de axe en ${route} (oscuro)`, async ({ page }) => {
      await page.emulateMedia({ colorScheme: "dark", reducedMotion: "reduce" });
      await page.goto(route);
      await page.waitForTimeout(250);

      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }

  for (const route of ["/", "/laboratorio"] as const) {
    test(`sin violaciones de axe en ${route} (claro)`, async ({ page }) => {
      await page.emulateMedia({
        colorScheme: "light",
        reducedMotion: "reduce",
      });
      await page.goto(route);
      await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
      await page.waitForTimeout(250);

      const results = await new AxeBuilder({ page }).analyze();
      expect(results.violations).toEqual([]);
    });
  }
});
