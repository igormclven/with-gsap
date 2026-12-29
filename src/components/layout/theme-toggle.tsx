"use client";

import { MoonIcon, SunIcon } from "@heroicons/react/24/outline";
import type { ReactElement } from "react";

import { useTheme } from "@/components/providers/theme-provider";

export function ThemeToggle(): ReactElement {
  const { toggleTheme } = useTheme();
  const label = "Cambiar entre tema claro y oscuro";

  return (
    <button
      type="button"
      onClick={toggleTheme}
      className="icon-button"
      aria-label={label}
      title={label}
    >
      <SunIcon aria-hidden="true" className="theme-icon-sun h-5 w-5" />
      <MoonIcon aria-hidden="true" className="theme-icon-moon h-5 w-5" />
    </button>
  );
}
