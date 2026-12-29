import type { Metadata, Viewport } from "next";
import type { ReactElement, ReactNode } from "react";

import { ThemeProvider } from "@/components/providers/theme-provider";
import { SiteShell } from "@/components/layout/site-shell";
import { fontVariables } from "@/fonts";
import { SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";
import { buildThemeInitScript } from "@/lib/theme";

import "./globals.css";

const metadataBase = new URL(`${SITE_URL}/`);

export const metadata: Metadata = {
  metadataBase,
  title: {
    default: `${SITE_NAME} — Animación web con GSAP y Next.js`,
    template: `%s | ${SITE_NAME}`,
  },
  description: SITE_DESCRIPTION,
  applicationName: SITE_NAME,
  keywords: [
    "GSAP",
    "Next.js",
    "React",
    "animación web",
    "ScrollTrigger",
    "SplitText",
    "Flip",
    "Draggable",
    "useGSAP",
    "accesibilidad",
    "movimiento reducido",
  ],
  authors: [{ name: "iGor Dev", url: "https://github.com/igormclven" }],
  creator: "iGor Dev",
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "es_ES",
    url: `${SITE_URL}/`,
    siteName: SITE_NAME,
    title: `${SITE_NAME} — Movimiento que explica`,
    description: SITE_DESCRIPTION,
    images: [
      {
        url: "/og-image.png",
        width: 1200,
        height: 630,
        alt: "GSAP Motion Lab: laboratorio de animación web con GSAP, Next.js y React.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Movimiento que explica`,
    description: SITE_DESCRIPTION,
    images: ["/og-image.png"],
  },
  manifest: "/manifest.webmanifest",
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: [
    { media: "(prefers-color-scheme: dark)", color: "#0a0c0b" },
    { media: "(prefers-color-scheme: light)", color: "#f6f2e8" },
  ],
};

export default function RootLayout({ children }: { children: ReactNode }): ReactElement {
  return (
    <html lang="es" suppressHydrationWarning className={fontVariables}>
      <head>
        <script id="gsap-theme-init" dangerouslySetInnerHTML={{ __html: buildThemeInitScript() }} />
      </head>
      <body className="font-sans">
        <ThemeProvider>
          <SiteShell>{children}</SiteShell>
        </ThemeProvider>
      </body>
    </html>
  );
}
