"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/getDictionary";
import { getRoutePath, type RouteKey } from "@/lib/i18n/routes";
import { centerInfo } from "@/data/center";
import { LanguageSwitcher } from "@/components/shared/LanguageSwitcher";
import { ThemeToggle } from "@/components/shared/ThemeToggle";
import { WhatsAppCTA } from "@/components/shared/WhatsAppCTA";

interface HeaderProps {
  locale: Locale;
  dict: Dictionary;
}

const navKeys: { key: RouteKey; labelKey: keyof Dictionary["nav"] }[] = [
  { key: "home", labelKey: "home" },
  { key: "about", labelKey: "about" },
  { key: "specialties", labelKey: "specialties" },
  { key: "examinations", labelKey: "examinations" },
  { key: "founder", labelKey: "founder" },
  { key: "advice", labelKey: "advice" },
  { key: "contact", labelKey: "contact" },
];

export function Header({ locale, dict }: HeaderProps) {
  const pathname = usePathname() || `/${locale}`;
  const [mobileOpen, setMobileOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  return (
    <header
      className={`sticky top-0 z-50 w-full border-b transition-colors duration-200 ${
        scrolled
          ? "border-border bg-bg-primary/95 backdrop-blur-md shadow-xs"
          : "border-border/60 bg-bg-primary/90 backdrop-blur-xs"
      }`}
    >
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-50 focus:rounded-lg focus:bg-accent focus:px-4 focus:py-2 focus:text-sm focus:font-semibold focus:text-accent-foreground"
      >
        {dict.nav.skipToContent}
      </a>

      <div className="mx-auto flex h-18 max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
        {/* Logo + Brand */}
        <Link
          href={getRoutePath("home", locale)}
          className="flex shrink-0 items-center gap-2.5 focus-visible:rounded-lg"
        >
          <div className="relative h-10 w-10 shrink-0 overflow-hidden rounded-full bg-white p-0.5 ring-1 ring-border">
            <Image
              src={centerInfo.logo}
              alt={dict.brand.name}
              width={40}
              height={40}
              className="h-full w-full object-contain"
              priority
            />
          </div>
          <div className="min-w-0">
            <span className="block whitespace-nowrap font-heading text-sm font-bold tracking-tight text-text-primary xl:text-base">
              {dict.brand.name}
            </span>
            <span className="hidden whitespace-nowrap text-xs text-text-secondary sm:block">
              {dict.brand.location}
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav aria-label="Main navigation" className="hidden items-center gap-0.5 lg:flex xl:gap-1">
          {navKeys.map((item) => {
            const href = getRoutePath(item.key, locale);
            const isActive = pathname === href;
            return (
              <Link
                key={item.key}
                href={href}
                aria-current={isActive ? "page" : undefined}
                className={`whitespace-nowrap rounded-lg px-2.5 py-2 text-sm font-medium transition-colors xl:px-3 ${
                  isActive
                    ? "bg-bg-soft text-accent-dark dark:text-accent font-semibold"
                    : "text-text-secondary hover:bg-bg-secondary hover:text-text-primary"
                }`}
              >
                {dict.nav[item.labelKey]}
              </Link>
            );
          })}
        </nav>

        {/* Desktop Actions */}
        <div className="hidden shrink-0 items-center gap-2 lg:flex">
          <LanguageSwitcher
            currentLocale={locale}
            switchToFrLabel={dict.language.switchToFr}
            switchToEnLabel={dict.language.switchToEn}
          />
          <ThemeToggle
            switchToLightLabel={dict.theme.switchToLight}
            switchToDarkLabel={dict.theme.switchToDark}
          />
          <WhatsAppCTA
            locale={locale}
            label={dict.whatsapp.ctaHeader}
            variant="header"
            className="whitespace-nowrap"
          />
        </div>

        {/* Mobile Menu Button */}
        <div className="flex items-center gap-2 lg:hidden">
          <ThemeToggle
            switchToLightLabel={dict.theme.switchToLight}
            switchToDarkLabel={dict.theme.switchToDark}
          />
          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
            aria-label={mobileOpen ? dict.nav.menuClose : dict.nav.menuOpen}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-border bg-surface text-text-primary transition-colors hover:bg-bg-soft cursor-pointer"
          >
            {mobileOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div
          id="mobile-navigation"
          className="border-t border-border bg-bg-primary px-4 pb-6 pt-4 shadow-lg lg:hidden"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navKeys.map((item) => {
              const href = getRoutePath(item.key, locale);
              const isActive = pathname === href;
              return (
                <Link
                  key={item.key}
                  href={href}
                  aria-current={isActive ? "page" : undefined}
                  onClick={() => setMobileOpen(false)}
                  className={`rounded-lg px-3.5 py-2.5 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-bg-soft text-accent-dark dark:text-accent font-semibold"
                      : "text-text-primary hover:bg-bg-secondary"
                  }`}
                >
                  {dict.nav[item.labelKey]}
                </Link>
              );
            })}
          </nav>

          <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-t border-border pt-4">
            <div className="flex items-center gap-2">
              <span className="text-xs font-medium text-text-secondary">{dict.language.label}:</span>
              <LanguageSwitcher
                currentLocale={locale}
                switchToFrLabel={dict.language.switchToFr}
                switchToEnLabel={dict.language.switchToEn}
                onSelect={() => setMobileOpen(false)}
              />
            </div>
            <ThemeToggle
              switchToLightLabel={dict.theme.switchToLight}
              switchToDarkLabel={dict.theme.switchToDark}
              showText
              lightText={dict.theme.light}
              darkText={dict.theme.dark}
            />
          </div>

          <div className="mt-4">
            <WhatsAppCTA
              locale={locale}
              label={dict.whatsapp.ctaPrimary}
              variant="primary"
              className="w-full"
            />
          </div>
        </div>
      )}
    </header>
  );
}
