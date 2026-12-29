import { describe, expect, it } from "vitest";

import { buildTimelineCode } from "@/lib/codegen";
import { DEFAULT_LAB_SETTINGS, type LabSettings } from "@/lib/lab-settings";

describe("buildTimelineCode", () => {
  it("genera un snippet TSX con los valores por defecto", () => {
    const code = buildTimelineCode(DEFAULT_LAB_SETTINGS);

    expect(code).toContain('"use client"');
    expect(code).toContain("gsap.timeline");
    expect(code).toContain("delay: 0.1");
    expect(code).toContain("repeat: 0");
    expect(code).toContain("yoyo: false");
    expect(code).toContain('duration: 0.9, ease: "power3.out"');
    expect(code).toContain("stagger: 0.08");
    expect(code).toContain("tl.timeScale(1)");
  });

  it("refleja repetición infinita, yoyo, velocidad y easing personalizado", () => {
    const settings: LabSettings = {
      duration: 1.25,
      delay: 0.3,
      ease: "elastic.out(1, 0.5)",
      stagger: 0.12,
      repeat: "infinite",
      yoyo: true,
      timeScale: 2,
    };

    const code = buildTimelineCode(settings);

    expect(code).toContain("delay: 0.3");
    expect(code).toContain("repeat: -1");
    expect(code).toContain("yoyo: true");
    expect(code).toContain('ease: "elastic.out(1, 0.5)"');
    expect(code).toContain("duration: 1.25");
    expect(code).toContain("stagger: 0.12");
    expect(code).toContain("tl.timeScale(2)");
  });

  it("redondea a dos decimales y soporta ease none", () => {
    const settings: LabSettings = {
      ...DEFAULT_LAB_SETTINGS,
      duration: 0.666,
      delay: 0.1234,
      stagger: 0.0333,
      ease: "none",
      repeat: "1",
      timeScale: 0.5,
    };

    const code = buildTimelineCode(settings);

    expect(code).toContain('ease: "none"');
    expect(code).toContain("duration: 0.67");
    expect(code).toContain("delay: 0.12");
    expect(code).toContain("stagger: 0.03");
    expect(code).toContain("repeat: 1");
    expect(code).toContain("tl.timeScale(0.5)");
  });
});
