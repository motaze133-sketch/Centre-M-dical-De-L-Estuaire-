import type { MetadataRoute } from "next";
import { routeMap, type RouteKey } from "@/lib/i18n/routes";
import { SITE_URL } from "@/lib/seo/metadata";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const entries: MetadataRoute.Sitemap = [];

  for (const key of Object.keys(routeMap) as RouteKey[]) {
    const frUrl = `${SITE_URL}${routeMap[key].fr}`;
    const enUrl = `${SITE_URL}${routeMap[key].en}`;
    const priority = key === "home" ? 1.0 : key === "examinations" || key === "specialties" ? 0.9 : 0.8;

    entries.push({
      url: frUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority,
      alternates: {
        languages: {
          fr: frUrl,
          en: enUrl,
        },
      },
    });

    entries.push({
      url: enUrl,
      lastModified: now,
      changeFrequency: "monthly",
      priority,
      alternates: {
        languages: {
          fr: frUrl,
          en: enUrl,
        },
      },
    });
  }

  return entries;
}
