"use client";

import { useMemo, useState } from "react";
import { BookOpen, RotateCcw, SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { filterArticles } from "@/lib/search/filters";
import type { ArticleCategory, ArticleSummary, ImageAsset } from "@/types";
import { SearchBar } from "@/components/ui/SearchBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { ArticleCard } from "./ArticleCard";

const CORE_CATEGORIES: ArticleCategory[] = [
  "fundamentals",
  "seed-to-cup",
  "health",
  "types-brewing",
  "history-culture",
];

interface LearnExplorerProps {
  articles: ArticleSummary[];
  assets: ImageAsset[];
  locale: Locale;
  dict: Dictionary;
}

export function LearnExplorer({
  articles,
  assets,
  locale,
  dict,
}: LearnExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ArticleCategory | ""
  >("");

  const assetById = useMemo(
    () => new Map(assets.map((asset) => [asset.id, asset])),
    [assets]
  );

  const filteredArticles = useMemo(
    () =>
      filterArticles(articles, {
        query,
        category: selectedCategory,
      }),
    [articles, query, selectedCategory]
  );

  const hasActiveFilter = Boolean(query || selectedCategory);

  const featuredArticle = !hasActiveFilter
    ? filteredArticles.find((a) => a.featured) ?? filteredArticles[0]
    : undefined;

  const gridArticles = featuredArticle
    ? filteredArticles.filter((a) => a.slug !== featuredArticle.slug)
    : filteredArticles;

  const showingLabel = dict.learn.showingCount
    .replace("{count}", String(filteredArticles.length))
    .replace("{total}", String(articles.length));

  const handleReset = () => {
    setQuery("");
    setSelectedCategory("");
  };

  return (
    <div className="space-y-10">
      {/* Search & Category Controls */}
      <section aria-label={dict.learn.searchLabel} className="space-y-4">
        <div className="editorial-card rounded-sm p-4 sm:p-5">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <SearchBar
              value={query}
              onChange={setQuery}
              placeholder={dict.learn.searchPlaceholder}
              ariaLabel={dict.learn.searchLabel}
              clearLabel={dict.learn.clearSearch}
              className="w-full sm:max-w-lg"
            />
            <p className="text-xs font-medium text-coffee-brown">
              {showingLabel}
            </p>
          </div>

          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t editorial-rule pt-4">
            <div
              role="group"
              aria-label={dict.learn.filterCategory}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.learn.filterCategory}:
              </span>
              <button
                type="button"
                onClick={() => setSelectedCategory("")}
                aria-pressed={selectedCategory === ""}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  selectedCategory === ""
                    ? "border-espresso bg-espresso text-soft-white"
                    : "border-deep-coffee/20 bg-bg-page text-ink-secondary hover:border-deep-coffee/45 hover:text-espresso"
                }`}
              >
                {dict.learn.allCategories}
              </button>
              {CORE_CATEGORIES.map((category) => {
                const active = selectedCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    onClick={() => setSelectedCategory(category)}
                    aria-pressed={active}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-espresso bg-espresso text-soft-white"
                        : "border-deep-coffee/20 bg-bg-page text-ink-secondary hover:border-deep-coffee/45 hover:text-espresso"
                    }`}
                  >
                    {dict.learn.categoryLabels[category]}
                  </button>
                );
              })}
            </div>

            {hasActiveFilter ? (
              <button
                type="button"
                onClick={handleReset}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta transition-colors hover:text-espresso"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.learn.resetFilters}
              </button>
            ) : null}
          </div>
        </div>
      </section>

      {/* Featured Spotlight (when unfiltered) */}
      {featuredArticle ? (
        <section aria-label={dict.learn.featuredBadge}>
          <ArticleCard
            article={featuredArticle}
            coverAsset={
              featuredArticle.coverAssetId
                ? assetById.get(featuredArticle.coverAssetId)
                : undefined
            }
            locale={locale}
            categoryLabel={dict.learn.categoryLabels[featuredArticle.category]}
            readingTimeLabel={dict.learn.readingTime}
            readArticleLabel={dict.learn.readArticle}
            featuredBadgeLabel={dict.learn.featuredBadge}
            variant="featured"
          />
        </section>
      ) : null}

      {/* Article Listing Grid or Empty State */}
      {filteredArticles.length > 0 ? (
        <section
          aria-label={dict.learn.title}
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3"
        >
          {gridArticles.map((article) => (
            <ArticleCard
              key={article.id}
              article={article}
              coverAsset={
                article.coverAssetId
                  ? assetById.get(article.coverAssetId)
                  : undefined
              }
              locale={locale}
              categoryLabel={dict.learn.categoryLabels[article.category]}
              readingTimeLabel={dict.learn.readingTime}
              readArticleLabel={dict.learn.readArticle}
            />
          ))}
        </section>
      ) : (
        <EmptyState
          icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
          title={dict.learn.emptyTitle}
          description={dict.learn.emptyDescription}
          action={
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-sm bg-espresso px-4 py-2 text-xs font-medium text-soft-white transition-colors hover:bg-deep-coffee"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {dict.learn.resetFilters}
            </button>
          }
        />
      )}
    </div>
  );
}
