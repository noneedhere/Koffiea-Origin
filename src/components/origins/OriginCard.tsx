import Link from "next/link";
import { ArrowRight, Award, MapPin, Mountain } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { CoffeeOrigin, ImageAsset, Region } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface OriginCardProps {
  origin: CoffeeOrigin;
  region?: Region;
  coverAsset?: ImageAsset;
  locale: Locale;
  isSelected?: boolean;
  onFocusMap?: (slug: string) => void;
  labels: {
    giBadge: string;
    elevationUnit: string;
    focusOnMap: string;
    viewProfile: string;
    speciesLabels: Record<string, string>;
  };
}

export function OriginCard({
  origin,
  region,
  coverAsset,
  locale,
  isSelected = false,
  onFocusMap,
  labels,
}: OriginCardProps) {
  const detailHref = localizePath(locale, `/origins/${origin.slug}`);
  const elevationText = origin.altitudeMeters
    ? `${origin.altitudeMeters.min.toLocaleString()}–${origin.altitudeMeters.max.toLocaleString()} ${labels.elevationUnit}`
    : null;

  return (
    <article
      className={`editorial-card editorial-card-interactive flex flex-col overflow-hidden rounded-sm ${
        isSelected ? "ring-2 ring-terracotta/70 border-terracotta" : ""
      }`}
    >
      {/* Editorial Cover Image */}
      <Link
        href={detailHref}
        className="group relative block aspect-[16/10] w-full overflow-hidden bg-bg-subtle"
      >
        {coverAsset?.src ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img
            src={coverAsset.src}
            alt={coverAsset.alt[locale]}
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
          />
        ) : (
          <div className="flex h-full w-full items-center justify-center bg-bg-subtle text-xs font-mono text-ink-muted">
            {origin.coordinates.lat.toFixed(2)}°, {origin.coordinates.lon.toFixed(2)}°
          </div>
        )}

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {region ? (
            <span className="rounded-sm bg-espresso/85 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-soft-white backdrop-blur-[2px]">
              {region.name[locale]}
            </span>
          ) : null}
          {origin.geographicalIndication ? (
            <span className="inline-flex items-center gap-1 rounded-sm bg-soft-white/95 px-2 py-1 text-[10px] font-semibold tracking-wider uppercase text-coffee-brown shadow-xs">
              <Award className="h-3 w-3 text-terracotta" aria-hidden="true" />
              {labels.giBadge}
            </span>
          ) : null}
        </div>
      </Link>

      {/* Card Body */}
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1 font-medium text-coffee-brown">
            <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
            {origin.province[locale]}
          </span>
          {elevationText ? (
            <span className="inline-flex items-center gap-1">
              <Mountain className="h-3.5 w-3.5 text-ink-muted/70" aria-hidden="true" />
              {elevationText}
            </span>
          ) : null}
        </div>

        <h3 className="mt-2.5 font-display text-xl font-medium leading-snug text-espresso">
          <Link
            href={detailHref}
            className="transition-colors hover:text-coffee-brown"
          >
            {origin.name[locale]}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-muted">
          {origin.summary[locale]}
        </p>

        {/* Species & Processing Tags */}
        <div className="mt-4 flex flex-wrap gap-1.5">
          {origin.species.map((sp) => (
            <Badge key={sp} variant="default" className="text-[10px]">
              {labels.speciesLabels[sp] ?? sp}
            </Badge>
          ))}
          {origin.processingMethods.slice(0, 2).map((proc) => (
            <Badge key={proc} variant="outline" className="text-[10px]">
              {proc}
            </Badge>
          ))}
        </div>

        {/* Footer Actions */}
        <div className="mt-5 flex items-center justify-between gap-2 border-t editorial-rule pt-4">
          {onFocusMap ? (
            <button
              type="button"
              onClick={() => onFocusMap(origin.slug)}
              className="inline-flex items-center gap-1.5 text-xs font-medium text-ink-muted transition-colors hover:text-espresso"
            >
              <MapPin className="h-3.5 w-3.5 text-terracotta" aria-hidden="true" />
              {labels.focusOnMap}
            </button>
          ) : (
            <span />
          )}

          <Link
            href={detailHref}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-coffee-brown transition-colors hover:text-espresso"
          >
            {labels.viewProfile}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
