import type { Metadata } from "next";
import type { ReactElement } from "react";

import { CtaBanner } from "@/components/home/cta-banner";
import { HeroKinetic } from "@/components/home/hero-kinetic";
import { LabTeaser } from "@/components/home/lab-teaser";
import { PrinciplesSection } from "@/components/home/principles-section";
import { RecipesTeaser } from "@/components/home/recipes-teaser";
import { ScrollStory } from "@/components/home/scroll-story";
import { buildWebsiteJsonLd } from "@/content/seo";
import { SITE_DESCRIPTION, SITE_NAME } from "@/lib/site";

export const metadata: Metadata = {
  title: {
    absolute: `${SITE_NAME} — Animación web con GSAP y Next.js`,
  },
  description: SITE_DESCRIPTION,
  alternates: {
    canonical: "/",
  },
};

export default function HomePage(): ReactElement {
  return (
    <>
      <HeroKinetic />
      <ScrollStory />
      <RecipesTeaser />
      <LabTeaser />
      <PrinciplesSection />
      <CtaBanner />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(buildWebsiteJsonLd()),
        }}
      />
    </>
  );
}
