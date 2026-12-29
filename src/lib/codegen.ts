import { getRepeatNumber, type LabSettings } from "@/lib/lab-settings";

function formatNumber(value: number): string {
  return String(Math.round(value * 100) / 100);
}

export function buildTimelineCode(settings: LabSettings): string {
  const repeat = getRepeatNumber(settings.repeat);
  const yoyo = settings.yoyo ? "true" : "false";

  return `"use client";

import { useRef } from "react";
import { gsap, useGSAP } from "@/lib/gsap";

gsap.registerPlugin(useGSAP);

export function DemoTimeline() {
  const scope = useRef<HTMLDivElement>(null);

  useGSAP(() => {
    const tl = gsap.timeline({
      delay: ${formatNumber(settings.delay)},
      repeat: ${repeat},
      yoyo: ${yoyo},
      defaults: { duration: ${formatNumber(settings.duration)}, ease: "${settings.ease}" },
    });

    tl.fromTo(
      ".lab-shape",
      { y: 56, opacity: 0, scale: 0.7 },
      { y: 0, opacity: 1, scale: 1, stagger: ${formatNumber(settings.stagger)} },
    );
    tl.timeScale(${formatNumber(settings.timeScale)});
  }, { scope });

  return <div ref={scope} />;
}
`;
}
