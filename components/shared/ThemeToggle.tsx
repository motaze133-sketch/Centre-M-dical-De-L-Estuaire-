"use client";

import { Moon, Sun } from "lucide-react";
import { useTheme } from "./ThemeProvider";

interface ThemeToggleProps {
  switchToLightLabel: string;
  switchToDarkLabel: string;
  showText?: boolean;
  lightText?: string;
  darkText?: string;
}

export function ThemeToggle({
  switchToLightLabel,
  switchToDarkLabel,
  showText = false,
  lightText,
  darkText,
}: ThemeToggleProps) {
  const { theme, toggleTheme } = useTheme();
  const label = theme === "dark" ? switchToLightLabel : switchToDarkLabel;

  return (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={label}
      title={label}
      suppressHydrationWarning
      className="inline-flex items-center justify-center gap-2 rounded-lg border border-border bg-surface px-2.5 py-2 text-sm font-medium text-text-primary transition-colors hover:bg-bg-soft hover:text-accent cursor-pointer"
    >
      <Sun className="hidden h-4 w-4 text-accent dark:block" aria-hidden="true" />
      <Moon className="block h-4 w-4 text-accent dark:hidden" aria-hidden="true" />
      {showText && (
        <>
          <span className="hidden dark:inline">{lightText}</span>
          <span className="inline dark:hidden">{darkText}</span>
        </>
      )}
    </button>
  );
}
