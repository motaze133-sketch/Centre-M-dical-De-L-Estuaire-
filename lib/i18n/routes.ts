import type { Locale } from "./config";

export type RouteKey =
  | "home"
  | "about"
  | "founder"
  | "specialties"
  | "examinations"
  | "advice"
  | "contact";

export const routeMap: Record<RouteKey, Record<Locale, string>> = {
  home: {
    fr: "/fr",
    en: "/en",
  },
  about: {
    fr: "/fr/a-propos",
    en: "/en/about",
  },
  founder: {
    fr: "/fr/notre-fondateur",
    en: "/en/our-founder",
  },
  specialties: {
    fr: "/fr/specialites",
    en: "/en/specialties",
  },
  examinations: {
    fr: "/fr/examens",
    en: "/en/examinations",
  },
  advice: {
    fr: "/fr/conseils",
    en: "/en/health-advice",
  },
  contact: {
    fr: "/fr/contact",
    en: "/en/contact",
  },
};

export function getRoutePath(key: RouteKey, locale: Locale): string {
  return routeMap[key][locale];
}

export function getLocalizedPath(currentPathname: string, targetLocale: Locale): string {
  const normalized = currentPathname.replace(/\/+$/, "") || "/fr";

  for (const key of Object.keys(routeMap) as RouteKey[]) {
    const entry = routeMap[key];
    if (entry.fr === normalized || entry.en === normalized) {
      return entry[targetLocale];
    }
  }

  // Fallback: replace leading locale segment
  const withoutLocale = normalized.replace(/^\/(fr|en)(?=\/|$)/, "");
  return `/${targetLocale}${withoutLocale}`;
}
