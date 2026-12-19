import type { Metadata } from "next";
import type { Locale } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/getDictionary";
import { getRoutePath, type RouteKey } from "@/lib/i18n/routes";

export const SITE_URL =
  process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
  "https://www.centremedicaldelestuaire.com";

export function buildPageMetadata(locale: Locale, routeKey: RouteKey): Metadata {
  const dict = getDictionary(locale);
  const seoEntry = dict.seo[routeKey];
  const frPath = getRoutePath(routeKey, "fr");
  const enPath = getRoutePath(routeKey, "en");
  const canonicalPath = locale === "fr" ? frPath : enPath;

  return {
    title: seoEntry.title,
    description: seoEntry.description,
    alternates: {
      canonical: `${SITE_URL}${canonicalPath}`,
      languages: {
        fr: `${SITE_URL}${frPath}`,
        en: `${SITE_URL}${enPath}`,
        "x-default": `${SITE_URL}${frPath}`,
      },
    },
    openGraph: {
      type: "website",
      locale: locale === "fr" ? "fr_CM" : "en_US",
      alternateLocale: locale === "fr" ? "en_US" : "fr_CM",
      url: `${SITE_URL}${canonicalPath}`,
      siteName: dict.seo.siteName,
      title: seoEntry.title,
      description: seoEntry.description,
      images: [
        {
          url: `${SITE_URL}/logo/logo-centre-medical-estuaire.png`,
          width: 400,
          height: 400,
          alt: dict.brand.name,
        },
      ],
    },
    twitter: {
      card: "summary",
      title: seoEntry.title,
      description: seoEntry.description,
    },
  };
}
