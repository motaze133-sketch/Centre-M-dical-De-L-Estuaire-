"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import type { Locale } from "@/lib/i18n/config";
import { getLocalizedPath } from "@/lib/i18n/routes";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  switchToFrLabel: string;
  switchToEnLabel: string;
  onSelect?: () => void;
}

export function LanguageSwitcher({
  currentLocale,
  switchToFrLabel,
  switchToEnLabel,
  onSelect,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}`;
  const frHref = getLocalizedPath(pathname, "fr");
  const enHref = getLocalizedPath(pathname, "en");

  const handlePersist = (locale: Locale) => {
    try {
      localStorage.setItem("cme-locale", locale);
    } catch {
      // Ignore storage errors
    }
    onSelect?.();
  };

  return (
    <div
      className="inline-flex items-center rounded-lg border border-border bg-surface p-0.5 text-xs font-semibold"
      role="group"
      aria-label="Language selector"
    >
      <Link
        href={frHref}
        hrefLang="fr"
        aria-label={switchToFrLabel}
        aria-current={currentLocale === "fr" ? "true" : undefined}
        onClick={() => handlePersist("fr")}
        className={`rounded-md px-2.5 py-1.5 transition-colors ${
          currentLocale === "fr"
            ? "bg-accent text-accent-foreground"
            : "text-text-secondary hover:text-text-primary"
        }`}
      >
        FR
      </Link>
      <Link
        href={enHref}
        hrefLang="en"
        aria-label={switchToEnLabel}
        aria-current={currentLocale === "en" ? "true" : undefined}
        onClick={() => handlePersist("en")}
        className={`rounded-md px-2.5 py-1.5 transition-colors ${
          currentLocale === "en"
            ? "bg-accent text-accent-foreground"
            : "text-text-secondary hover:text-text-primary"
        }`}
      >
        EN
      </Link>
    </div>
  );
}
