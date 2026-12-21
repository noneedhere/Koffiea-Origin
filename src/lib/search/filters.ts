import type { Locale } from "@/lib/i18n/config";
import type {
  ArticleCategory,
  ArticleSummary,
  CoffeeOrigin,
  CoffeeSpecies,
  ReferenceCategory,
  SourceReference,
} from "@/types";

export interface OriginFilterOptions {
  query?: string;
  regionId?: string;
  province?: string;
  species?: CoffeeSpecies | "";
  locale: Locale;
}

export function filterOrigins(
  origins: CoffeeOrigin[],
  options: OriginFilterOptions
): CoffeeOrigin[] {
  const normalizedQuery = (options.query ?? "").trim().toLowerCase();

  return origins.filter((origin) => {
    if (options.regionId && origin.regionId !== options.regionId) {
      return false;
    }

    if (
      options.province &&
      origin.province[options.locale].toLowerCase() !==
        options.province.toLowerCase()
    ) {
      return false;
    }

    if (options.species && !origin.species.includes(options.species)) {
      return false;
    }

    if (!normalizedQuery) return true;

    const haystack = [
      origin.name.id,
      origin.name.en,
      ...origin.alternativeNames,
      origin.province.id,
      origin.province.en,
      ...origin.regencies,
      origin.summary[options.locale],
      ...origin.tags,
      ...origin.processingMethods,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export interface ArticleFilterOptions {
  query?: string;
  category?: ArticleCategory | "";
}

export function filterArticles(
  articles: ArticleSummary[],
  options: ArticleFilterOptions
): ArticleSummary[] {
  const normalizedQuery = (options.query ?? "").trim().toLowerCase();

  return articles.filter((article) => {
    if (options.category && article.category !== options.category) {
      return false;
    }

    if (!normalizedQuery) return true;

    const haystack = [
      article.title,
      article.excerpt,
      article.category,
      ...article.tags,
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}

export interface ReferenceFilterOptions {
  query?: string;
  category?: ReferenceCategory | "";
}

export function filterReferences(
  references: SourceReference[],
  options: ReferenceFilterOptions
): SourceReference[] {
  const normalizedQuery = (options.query ?? "").trim().toLowerCase();

  return references.filter((ref) => {
    if (options.category && ref.category !== options.category) {
      return false;
    }

    if (!normalizedQuery) return true;

    const haystack = [
      ref.id,
      ref.title,
      ref.organization,
      ref.sourceType,
      ref.license,
      ref.doi ?? "",
    ]
      .join(" ")
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  });
}
