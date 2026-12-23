import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";
import { locales, localizePath } from "@/lib/i18n/config";
import { getOrigins } from "@/lib/content/data";
import { getArticlesByLocale } from "@/lib/content/articles";

export const dynamic = "force-static";

function toAbsoluteUrl(path: string): string {
  return `${siteConfig.siteUrl}${path}`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const entries: MetadataRoute.Sitemap = [];
  const staticPaths = ["/", "/learn", "/origins", "/about", "/references"];
  const buildDate = new Date("2026-12-24T00:00:00Z");

  // 5 main hub pages x 2 locales
  for (const path of staticPaths) {
    for (const locale of locales) {
      entries.push({
        url: toAbsoluteUrl(localizePath(locale, path)),
        lastModified: buildDate,
        changeFrequency: path === "/" ? "weekly" : "monthly",
        priority: path === "/" ? 1.0 : 0.85,
        alternates: {
          languages: {
            id: toAbsoluteUrl(localizePath("id", path)),
            en: toAbsoluteUrl(localizePath("en", path)),
          },
        },
      });
    }
  }

  // 8 documented Indonesian origins x 2 locales
  const origins = getOrigins();
  for (const origin of origins) {
    const path = `/origins/${origin.slug}`;
    const updated = new Date(`${origin.updatedAt}T00:00:00Z`);
    for (const locale of locales) {
      entries.push({
        url: toAbsoluteUrl(localizePath(locale, path)),
        lastModified: updated,
        changeFrequency: "monthly",
        priority: 0.8,
        alternates: {
          languages: {
            id: toAbsoluteUrl(localizePath("id", path)),
            en: toAbsoluteUrl(localizePath("en", path)),
          },
        },
      });
    }
  }

  // Verified Learn articles per locale
  for (const locale of locales) {
    const articles = getArticlesByLocale(locale);
    for (const article of articles) {
      const path = `/learn/${article.slug}`;
      entries.push({
        url: toAbsoluteUrl(localizePath(locale, path)),
        lastModified: new Date(`${article.updatedAt}T00:00:00Z`),
        changeFrequency: "monthly",
        priority: 0.75,
        alternates: {
          languages: {
            id: toAbsoluteUrl(localizePath("id", path)),
            en: toAbsoluteUrl(localizePath("en", path)),
          },
        },
      });
    }
  }

  return entries;
}
