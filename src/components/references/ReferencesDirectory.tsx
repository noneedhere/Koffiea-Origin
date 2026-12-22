"use client";

import { useMemo, useState } from "react";
import { BookMarked, ExternalLink, RotateCcw, SlidersHorizontal } from "lucide-react";
import type { Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { filterReferences } from "@/lib/search/filters";
import type {
  ImageAsset,
  ReferenceCategory,
  SourceReference,
} from "@/types";
import { SearchBar } from "@/components/ui/SearchBar";
import { Badge } from "@/components/ui/Badge";
import { EmptyState } from "@/components/ui/EmptyState";

const CATEGORY_ORDER: ReferenceCategory[] = [
  "botany",
  "government",
  "history_culture",
  "health",
  "assets_maps",
];

interface ReferencesDirectoryProps {
  references: SourceReference[];
  assets: ImageAsset[];
  locale: Locale;
  dict: Dictionary;
}

export function ReferencesDirectory({
  references,
  assets,
  locale,
  dict,
}: ReferencesDirectoryProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<
    ReferenceCategory | ""
  >("");

  const r = dict.references;

  const filteredRefs = useMemo(
    () =>
      filterReferences(references, {
        query,
        category: selectedCategory,
      }),
    [references, query, selectedCategory]
  );

  const filteredAssets = useMemo(() => {
    if (selectedCategory && selectedCategory !== "assets_maps") {
      return [];
    }
    const q = query.trim().toLowerCase();
    if (!q) return assets;
    return assets.filter((asset) =>
      [
        asset.id,
        asset.creator,
        asset.sourceName,
        asset.license,
        asset.alt[locale],
        asset.attributionText,
      ]
        .join(" ")
        .toLowerCase()
        .includes(q)
    );
  }, [assets, selectedCategory, query, locale]);

  const groupedRefs = useMemo(() => {
    const groups = new Map<ReferenceCategory, SourceReference[]>();
    for (const cat of CATEGORY_ORDER) {
      const items = filteredRefs.filter((item) => item.category === cat);
      if (items.length > 0) {
        groups.set(cat, items);
      }
    }
    return groups;
  }, [filteredRefs]);

  const hasActiveFilter = Boolean(query || selectedCategory);
  const totalMatches = filteredRefs.length + filteredAssets.length;

  const showingLabel = r.showingCount
    .replace("{count}", String(filteredRefs.length))
    .replace("{assets}", String(filteredAssets.length));

  const handleReset = () => {
    setQuery("");
    setSelectedCategory("");
  };

  return (
    <div className="space-y-10">
      {/* Compact Search & Category Filter */}
      <div className="editorial-card rounded-sm p-4 sm:p-5">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <SearchBar
            value={query}
            onChange={setQuery}
            placeholder={r.searchPlaceholder}
            ariaLabel={r.searchLabel}
            clearLabel={r.clearSearch}
            className="w-full sm:max-w-lg"
          />
          <p className="text-xs font-medium text-coffee-brown">
            {showingLabel}
          </p>
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t editorial-rule pt-4">
          <div
            role="group"
            aria-label={r.allGroups}
            className="flex flex-wrap items-center gap-2"
          >
            <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
              <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
              {locale === "id" ? "Kelompok:" : "Group:"}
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
              {r.allGroups}
            </button>
            {CATEGORY_ORDER.map((category) => {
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
                  {r.groupLabels[category]}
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
              {r.resetFilters}
            </button>
          ) : null}
        </div>
      </div>

      {totalMatches === 0 ? (
        <EmptyState
          icon={<BookMarked className="h-5 w-5" aria-hidden="true" />}
          title={r.emptyTitle}
          description={r.emptyDescription}
          action={
            <button
              type="button"
              onClick={handleReset}
              className="inline-flex items-center gap-2 rounded-sm bg-espresso px-4 py-2 text-xs font-medium text-soft-white transition-colors hover:bg-deep-coffee"
            >
              <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
              {r.resetFilters}
            </button>
          }
        />
      ) : (
        <div className="space-y-12">
          {/* Reference Groups — Clean Archival Divider Layout */}
          {CATEGORY_ORDER.map((category) => {
            const items = groupedRefs.get(category);
            if (!items || items.length === 0) return null;

            return (
              <section
                key={category}
                aria-labelledby={`ref-group-${category}`}
              >
                <div className="flex items-baseline justify-between border-b-2 border-espresso/20 pb-2.5">
                  <h2
                    id={`ref-group-${category}`}
                    className="font-display text-2xl font-medium text-espresso"
                  >
                    {r.groupLabels[category]}
                  </h2>
                  <span className="font-mono text-xs text-ink-muted">
                    {items.length}
                  </span>
                </div>

                <ul className="divide-y editorial-rule border-b editorial-rule">
                  {items.map((ref) => (
                    <li
                      key={ref.id}
                      id={ref.id}
                      className="scroll-mt-24 py-5 transition-colors target:bg-warm-sand/25 target:px-4"
                    >
                      <div className="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between">
                        <div className="min-w-0 flex-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <span className="rounded-sm bg-bg-subtle px-2 py-0.5 font-mono text-xs font-semibold text-coffee-brown">
                              {ref.id}
                            </span>
                            <Badge variant="outline" className="text-[10px]">
                              {ref.sourceType}
                            </Badge>
                            {ref.publicationYear ? (
                              <span className="text-xs text-ink-muted">
                                {ref.publicationYear}
                              </span>
                            ) : null}
                            {ref.doi ? (
                              <span className="font-mono text-[11px] text-ink-muted">
                                DOI: {ref.doi}
                              </span>
                            ) : null}
                          </div>

                          <h3 className="mt-2 font-display text-lg font-medium leading-snug text-espresso">
                            {ref.title}
                          </h3>
                          <p className="mt-1 text-sm text-ink-secondary">
                            {ref.organization}
                          </p>
                          <p className="mt-2 text-xs leading-relaxed text-ink-muted">
                            {ref.reuseRestrictions[locale]}
                          </p>
                          {ref.limitations ? (
                            <p className="mt-1.5 text-xs leading-relaxed text-coffee-brown">
                              <strong>{r.limitationsLabel}:</strong>{" "}
                              {ref.limitations[locale]}
                            </p>
                          ) : null}
                          <p className="mt-2 text-[11px] text-ink-muted">
                            {r.licenseLabel}:{" "}
                            {ref.licenseUrl ? (
                              <a
                                href={ref.licenseUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="underline decoration-deep-coffee/30 underline-offset-2 hover:text-espresso"
                              >
                                {ref.license}
                              </a>
                            ) : (
                              ref.license
                            )}{" "}
                            · {r.accessedLabel}: {ref.accessedAt}
                          </p>
                        </div>

                        <a
                          href={ref.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-sm border border-deep-coffee/25 bg-soft-white px-3 py-1.5 text-xs font-medium text-coffee-brown transition-colors hover:border-deep-coffee/50 hover:text-espresso"
                        >
                          {r.openSourceLabel}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      </div>
                    </li>
                  ))}
                </ul>
              </section>
            );
          })}

          {/* Visual & Map Assets Attribution Registry */}
          {filteredAssets.length > 0 ? (
            <section aria-labelledby="assets-registry-heading">
              <div className="flex items-baseline justify-between border-b-2 border-espresso/20 pb-2.5">
                <h2
                  id="assets-registry-heading"
                  className="font-display text-2xl font-medium text-espresso"
                >
                  {r.assetsSubheading}
                </h2>
                <span className="font-mono text-xs text-ink-muted">
                  {filteredAssets.length}
                </span>
              </div>
              <p className="mt-3 text-sm text-ink-muted">{r.assetsSubintro}</p>

              <ul className="mt-4 divide-y editorial-rule border-y editorial-rule">
                {filteredAssets.map((asset) => (
                  <li
                    key={asset.id}
                    id={asset.id}
                    className="scroll-mt-24 py-4 target:bg-warm-sand/25 target:px-4"
                  >
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="rounded-sm bg-bg-subtle px-2 py-0.5 font-mono text-[11px] font-semibold text-coffee-brown">
                            {asset.id}
                          </span>
                          <Badge variant="outline" className="text-[10px]">
                            {asset.subjectType}
                          </Badge>
                          <span className="text-xs font-medium text-ink-secondary">
                            {asset.creator}
                          </span>
                        </div>
                        <p className="mt-1.5 text-sm text-espresso">
                          {asset.alt[locale]}
                        </p>
                        <p className="mt-1 text-xs text-ink-muted">
                          {r.licenseLabel}:{" "}
                          {asset.licenseUrl ? (
                            <a
                              href={asset.licenseUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="underline decoration-deep-coffee/30 underline-offset-2 hover:text-espresso"
                            >
                              {asset.license}
                            </a>
                          ) : (
                            asset.license
                          )}{" "}
                          · {asset.sourceName} · {r.accessedLabel}:{" "}
                          {asset.accessedAt}
                        </p>
                        {asset.modificationNotes ? (
                          <p className="mt-1 text-[11px] text-ink-muted">
                            {asset.modificationNotes}
                          </p>
                        ) : null}
                      </div>

                      {asset.sourceUrl ? (
                        <a
                          href={asset.sourceUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex shrink-0 items-center gap-1.5 self-start rounded-sm border border-deep-coffee/25 bg-soft-white px-3 py-1.5 text-xs font-medium text-coffee-brown transition-colors hover:border-deep-coffee/50 hover:text-espresso"
                        >
                          {r.openSourceLabel}
                          <ExternalLink className="h-3 w-3" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          ) : null}
        </div>
      )}
    </div>
  );
}
