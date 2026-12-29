import localFont from "next/font/local";

export const fontSyne = localFont({
  src: "./syne-latin.woff2",
  variable: "--font-syne",
  weight: "400 800",
  style: "normal",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const fontDmSans = localFont({
  src: "./dm-sans-latin.woff2",
  variable: "--font-dm-sans",
  weight: "100 1000",
  style: "normal",
  display: "swap",
  fallback: ["Arial", "sans-serif"],
  adjustFontFallback: "Arial",
});

export const fontJetBrainsMono = localFont({
  src: "./jetbrains-mono-latin.woff2",
  variable: "--font-jetbrains-mono",
  weight: "100 800",
  style: "normal",
  display: "swap",
  fallback: ["ui-monospace", "monospace"],
  adjustFontFallback: "Arial",
});

export const fontVariables = `${fontSyne.variable} ${fontDmSans.variable} ${fontJetBrainsMono.variable}`;
