"use client";

import { useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { Compass, RotateCcw, SlidersHorizontal } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { filterOrigins } from "@/lib/search/filters";
import type { CoffeeOrigin, CoffeeSpecies, ImageAsset, Region } from "@/types";
import { SearchBar } from "@/components/ui/SearchBar";
import { EmptyState } from "@/components/ui/EmptyState";
import { OriginCard } from "./OriginCard";

const CoffeeAtlasMap = dynamic(
  () => import("@/components/map/CoffeeAtlasMap").then((mod) => mod.CoffeeAtlasMap),
  {
    ssr: false,
    loading: () => (
      <div className="flex h-[360px] w-full items-center justify-center rounded-sm border border-deep-coffee/20 bg-bg-subtle/70 text-sm text-ink-muted sm:h-[430px] lg:h-[470px]">
        Loading Indonesian Coffee Atlas…
      </div>
    ),
  }
);

interface OriginsExplorerProps {
  origins: CoffeeOrigin[];
  regions: Region[];
  assets: ImageAsset[];
  locale: Locale;
  dict: Dictionary;
}

export function OriginsExplorer({
  origins,
  regions,
  assets,
  locale,
  dict,
}: OriginsExplorerProps) {
  const atlasSectionRef = useRef<HTMLElement | null>(null);

  const [query, setQuery] = useState("");
  const [regionId, setRegionId] = useState("");
  const [province, setProvince] = useState("");
  const [species, setSpecies] = useState<CoffeeSpecies | "">("");
  const [selectedSlug, setSelectedSlug] = useState<string | null>(null);

  const regionById = useMemo(
    () => new Map(regions.map((r) => [r.id, r])),
    [regions]
  );
  const assetById = useMemo(
    () => new Map(assets.map((a) => [a.id, a])),
    [assets]
  );

  const availableProvinces = useMemo(() => {
    const set = new Set<string>();
    for (const origin of origins) {
      if (!regionId || origin.regionId === regionId) {
        set.add(origin.province[locale]);
      }
    }
    return Array.from(set).sort((a, b) => a.localeCompare(b));
  }, [origins, regionId, locale]);

  const availableSpecies = useMemo(() => {
    const set = new Set<CoffeeSpecies>();
    for (const origin of origins) {
      for (const sp of origin.species) {
        set.add(sp);
      }
    }
    return Array.from(set);
  }, [origins]);

  const filteredOrigins = useMemo(
    () =>
      filterOrigins(origins, {
        query,
        regionId: regionId || undefined,
        province: province || undefined,
        species,
        locale,
      }),
    [origins, query, regionId, province, species, locale]
  );

  const hasActiveFilter = Boolean(query || regionId || province || species);

  const handleResetFilters = () => {
    setQuery("");
    setRegionId("");
    setProvince("");
    setSpecies("");
    setSelectedSlug(null);
  };

  const handleSelectRegion = (nextRegionId: string) => {
    setRegionId(nextRegionId);
    setProvince("");
    setSelectedSlug(null);
  };

  const handleFocusOnMap = (slug: string) => {
    setSelectedSlug(slug);
    atlasSectionRef.current?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const showingLabel = dict.origins.showingCount
    .replace("{count}", String(filteredOrigins.length))
    .replace("{total}", String(origins.length));

  return (
    <div className="space-y-12">
      {/* Interactive Coffee Atlas Section */}
      <section
        ref={atlasSectionRef}
        aria-labelledby="coffee-atlas-heading"
        className="scroll-mt-24"
      >
        <div className="mb-4 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
          <div>
            <h2
              id="coffee-atlas-heading"
              className="font-display text-2xl font-medium text-espresso"
            >
              {dict.origins.atlasTitle}
            </h2>
            <p className="mt-1 text-sm text-ink-muted">
              {dict.origins.atlasSubtitle}
            </p>
          </div>
          <p className="text-xs font-medium text-coffee-brown">{showingLabel}</p>
        </div>

        <CoffeeAtlasMap
          origins={filteredOrigins}
          locale={locale}
          selectedSlug={selectedSlug}
          onSelectOrigin={setSelectedSlug}
          labels={{
            resetView: dict.origins.atlasResetView,
            zoomIn: dict.origins.atlasZoomIn,
            zoomOut: dict.origins.atlasZoomOut,
            loading: dict.origins.atlasLoading,
            error: dict.origins.atlasError,
            viewProfile: dict.origins.viewProfile,
            elevationUnit: dict.origins.elevationUnit,
            coordinatesNote: dict.origins.atlasCoordinatesNote,
          }}
        />

        {/* Keyboard-Accessible Quick Jump List (Always available as non-mouse map fallback) */}
        <div className="mt-3 rounded-sm border editorial-rule bg-soft-white px-4 py-3">
          <div className="flex flex-wrap items-center gap-2">
            <span className="mr-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
              {dict.origins.atlasFallbackToggle}:
            </span>
            {filteredOrigins.map((origin) => {
              const active = origin.slug === selectedSlug;
              return (
                <div key={origin.id} className="inline-flex items-center">
                  <button
                    type="button"
                    onClick={() => setSelectedSlug(origin.slug)}
                    className={`rounded-l-sm border px-2.5 py-1 text-xs transition-colors ${
                      active
                        ? "border-espresso bg-espresso text-soft-white"
                        : "border-deep-coffee/20 bg-bg-page text-ink-secondary hover:border-deep-coffee/45 hover:text-espresso"
                    }`}
                  >
                    {origin.name[locale].replace(/^Kopi Arabika\s+/i, "").replace(/\s+Arabica Coffee$/i, "")}
                  </button>
                  <Link
                    href={localizePath(locale, `/origins/${origin.slug}`)}
                    aria-label={`${dict.origins.viewProfile}: ${origin.name[locale]}`}
                    className="rounded-r-sm border border-l-0 border-deep-coffee/20 bg-soft-white px-1.5 py-1 text-xs text-coffee-brown transition-colors hover:bg-bg-subtle hover:text-espresso"
                  >
                    &rarr;
                  </Link>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Filter & Search Bar */}
      <section aria-label={dict.origins.searchLabel} className="space-y-4">
        <div className="editorial-card rounded-sm p-4 sm:p-5">
          <div className="grid gap-3.5 md:grid-cols-12">
            <div className="md:col-span-6">
              <SearchBar
                value={query}
                onChange={(val) => {
                  setQuery(val);
                  setSelectedSlug(null);
                }}
                placeholder={dict.origins.searchPlaceholder}
                ariaLabel={dict.origins.searchLabel}
                clearLabel={dict.origins.clearSearch}
              />
            </div>

            <div className="md:col-span-3">
              <label htmlFor="origin-province-filter" className="sr-only">
                {dict.origins.filterProvince}
              </label>
              <select
                id="origin-province-filter"
                value={province}
                onChange={(e) => {
                  setProvince(e.target.value);
                  setSelectedSlug(null);
                }}
                className="w-full rounded-sm border border-deep-coffee/25 bg-soft-white px-3 py-2.5 text-sm text-espresso focus:border-coffee-brown focus:outline-none"
              >
                <option value="">{dict.origins.allProvinces}</option>
                {availableProvinces.map((prov) => (
                  <option key={prov} value={prov}>
                    {prov}
                  </option>
                ))}
              </select>
            </div>

            <div className="md:col-span-3">
              <label htmlFor="origin-species-filter" className="sr-only">
                {dict.origins.filterSpecies}
              </label>
              <select
                id="origin-species-filter"
                value={species}
                onChange={(e) => {
                  setSpecies(e.target.value as CoffeeSpecies | "");
                  setSelectedSlug(null);
                }}
                className="w-full rounded-sm border border-deep-coffee/25 bg-soft-white px-3 py-2.5 text-sm text-espresso focus:border-coffee-brown focus:outline-none"
              >
                <option value="">{dict.origins.allSpecies}</option>
                {availableSpecies.map((sp) => (
                  <option key={sp} value={sp}>
                    {dict.origins.speciesLabels[sp]}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Region Filter Tabs + Reset */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 border-t editorial-rule pt-4">
            <div
              role="group"
              aria-label={dict.origins.filterRegion}
              className="flex flex-wrap items-center gap-2"
            >
              <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted">
                <SlidersHorizontal className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.origins.filterRegion}:
              </span>
              <button
                type="button"
                onClick={() => handleSelectRegion("")}
                aria-pressed={regionId === ""}
                className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                  regionId === ""
                    ? "border-espresso bg-espresso text-soft-white"
                    : "border-deep-coffee/20 bg-bg-page text-ink-secondary hover:border-deep-coffee/45 hover:text-espresso"
                }`}
              >
                {dict.origins.allRegions}
              </button>
              {regions.map((region) => {
                const active = regionId === region.id;
                return (
                  <button
                    key={region.id}
                    type="button"
                    onClick={() => handleSelectRegion(region.id)}
                    aria-pressed={active}
                    className={`rounded-sm border px-3 py-1.5 text-xs font-medium transition-colors ${
                      active
                        ? "border-espresso bg-espresso text-soft-white"
                        : "border-deep-coffee/20 bg-bg-page text-ink-secondary hover:border-deep-coffee/45 hover:text-espresso"
                    }`}
                  >
                    {region.name[locale]}
                  </button>
                );
              })}
            </div>

            {hasActiveFilter ? (
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-terracotta transition-colors hover:text-espresso"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.origins.resetFilters}
              </button>
            ) : null}
          </div>
        </div>

        {/* Origin Directory Cards or Empty State */}
        {filteredOrigins.length > 0 ? (
          <div className="grid gap-6 pt-2 sm:grid-cols-2 lg:grid-cols-3">
            {filteredOrigins.map((origin) => (
              <OriginCard
                key={origin.id}
                origin={origin}
                region={regionById.get(origin.regionId)}
                coverAsset={
                  origin.coverAssetId
                    ? assetById.get(origin.coverAssetId)
                    : undefined
                }
                locale={locale}
                isSelected={origin.slug === selectedSlug}
                onFocusMap={handleFocusOnMap}
                labels={{
                  giBadge: dict.origins.giBadge,
                  elevationUnit: dict.origins.elevationUnit,
                  focusOnMap: dict.origins.focusOnMap,
                  viewProfile: dict.origins.viewProfile,
                  speciesLabels: dict.origins.speciesLabels,
                }}
              />
            ))}
          </div>
        ) : (
          <EmptyState
            icon={<Compass className="h-5 w-5" aria-hidden="true" />}
            title={dict.origins.emptyTitle}
            description={dict.origins.emptyDescription}
            action={
              <button
                type="button"
                onClick={handleResetFilters}
                className="inline-flex items-center gap-2 rounded-sm bg-espresso px-4 py-2 text-xs font-medium text-soft-white transition-colors hover:bg-deep-coffee"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.origins.resetFilters}
              </button>
            }
          />
        )}
      </section>
    </div>
  );
}
