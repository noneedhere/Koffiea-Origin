import Link from "next/link";
import {
  ArrowLeft,
  Award,
  Calendar,
  Compass,
  Info,
  MapPin,
  Mountain,
  Sprout,
} from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type {
  CoffeeOrigin,
  ImageAsset,
  Region,
  SourceReference,
} from "@/types";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { AssetCredit } from "@/components/references/AssetCredit";
import { SourceCitation } from "@/components/references/SourceCitation";
import { OriginMiniMapClient } from "@/components/map/OriginMiniMapClient";
import { OriginCard } from "./OriginCard";

interface OriginDetailViewProps {
  origin: CoffeeOrigin;
  region?: Region;
  coverAsset?: ImageAsset;
  mapAsset?: ImageAsset;
  sources: SourceReference[];
  relatedOrigins: Array<{
    origin: CoffeeOrigin;
    region?: Region;
    coverAsset?: ImageAsset;
  }>;
  locale: Locale;
  dict: Dictionary;
}

function formatIsoDate(dateStr: string, locale: Locale): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function OriginDetailView({
  origin,
  region,
  coverAsset,
  mapAsset,
  sources,
  relatedOrigins,
  locale,
  dict,
}: OriginDetailViewProps) {
  const d = dict.origins.detail;

  const elevationText = origin.altitudeMeters
    ? `${origin.altitudeMeters.min.toLocaleString()}–${origin.altitudeMeters.max.toLocaleString()} ${dict.origins.elevationUnit}`
    : d.dataUnavailable;

  return (
    <article className="py-10 sm:py-14">
      <Container>
        {/* 1. Breadcrumb & Hero */}
        <Breadcrumb
          ariaLabel={dict.a11y.breadcrumb}
          items={[
            { label: dict.nav.home, href: localizePath(locale, "/") },
            { label: dict.nav.origins, href: localizePath(locale, "/origins") },
            { label: origin.name[locale] },
          ]}
        />

        <header className="border-b editorial-rule pb-8 sm:pb-10">
          <div className="flex flex-wrap items-center gap-2">
            {region ? <Badge variant="default">{region.name[locale]}</Badge> : null}
            <Badge variant="outline">{origin.province[locale]}</Badge>
            {origin.geographicalIndication ? (
              <Badge variant="terracotta">
                <Award className="h-3.5 w-3.5" aria-hidden="true" />
                {dict.origins.giBadge} · {origin.geographicalIndication.registrationNumber}
              </Badge>
            ) : null}
          </div>

          <h1 className="mt-4 font-display text-3xl font-medium leading-[1.15] text-espresso sm:text-4xl lg:text-5xl">
            {origin.name[locale]}
          </h1>

          {origin.alternativeNames.length > 0 ? (
            <p className="mt-2.5 text-xs text-ink-muted">
              {locale === "id" ? "Dikenal juga sebagai:" : "Also known as:"}{" "}
              <span className="font-medium text-ink-secondary">
                {origin.alternativeNames.join(" · ")}
              </span>
            </p>
          ) : null}

          <p className="mt-5 max-w-3xl text-base leading-relaxed text-ink-secondary sm:text-lg">
            {origin.summary[locale]}
          </p>

          {/* Cover Documentary Photo + Legal Attribution */}
          {coverAsset?.src ? (
            <figure className="mt-8">
              <div className="overflow-hidden rounded-sm border border-deep-coffee/15 bg-bg-subtle">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={coverAsset.src}
                  alt={coverAsset.alt[locale]}
                  className="aspect-[16/9] max-h-[520px] w-full object-cover"
                />
              </div>
              <AssetCredit asset={coverAsset} locale={locale} className="mt-2.5" />
            </figure>
          ) : null}
        </header>

        {/* 2. Factual Snapshot Panel */}
        <section
          aria-labelledby="snapshot-heading"
          className="mt-10 rounded-sm border border-deep-coffee/20 bg-soft-white p-6 sm:p-8"
        >
          <h2
            id="snapshot-heading"
            className="font-sans text-xs font-semibold tracking-[0.16em] uppercase text-terracotta"
          >
            {d.snapshotHeading}
          </h2>

          <dl className="mt-5 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            <div>
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-muted">
                <Sprout className="h-3.5 w-3.5 text-coffee-brown" aria-hidden="true" />
                {d.speciesLabel}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-espresso">
                {origin.species
                  .map((sp) => dict.origins.speciesLabels[sp] ?? sp)
                  .join(", ")}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-muted">
                <Mountain className="h-3.5 w-3.5 text-coffee-brown" aria-hidden="true" />
                {d.altitudeLabel}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-espresso">
                {elevationText}
              </dd>
              {origin.altitudeMeters?.note ? (
                <p className="mt-1 text-xs leading-relaxed text-ink-muted">
                  {origin.altitudeMeters.note[locale]}
                </p>
              ) : null}
            </div>

            <div>
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-muted">
                <MapPin className="h-3.5 w-3.5 text-coffee-brown" aria-hidden="true" />
                {d.regenciesLabel}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-espresso">
                {origin.regencies.join(", ")} ({origin.province[locale]})
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                {d.processingLabel}
              </dt>
              <dd className="mt-1.5 flex flex-wrap gap-1.5">
                {origin.processingMethods.map((method) => (
                  <Badge key={method} variant="default">
                    {method}
                  </Badge>
                ))}
              </dd>
            </div>

            <div>
              <dt className="text-xs font-medium uppercase tracking-wider text-ink-muted">
                {d.cultivarsLabel}
              </dt>
              <dd className="mt-1.5 text-sm text-ink-muted">
                {origin.cultivars ? origin.cultivars.join(", ") : d.dataUnavailable}
              </dd>
            </div>

            <div>
              <dt className="flex items-center gap-1.5 text-xs font-medium uppercase tracking-wider text-ink-muted">
                <Calendar className="h-3.5 w-3.5 text-coffee-brown" aria-hidden="true" />
                {d.updatedAtLabel}
              </dt>
              <dd className="mt-1.5 text-sm font-medium text-espresso">
                {formatIsoDate(origin.updatedAt, locale)}
              </dd>
            </div>
          </dl>
        </section>

        {/* Main Two-Column Editorial Narrative + Geographic Context */}
        <div className="mt-12 grid gap-10 lg:grid-cols-12">
          <div className="space-y-10 lg:col-span-7">
            {/* 3. Geography */}
            <section aria-labelledby="geography-heading">
              <h2
                id="geography-heading"
                className="font-display text-2xl font-medium text-espresso"
              >
                {d.geographyHeading}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {origin.geography[locale]}
              </p>
            </section>

            {/* 4. History & Culture */}
            <section aria-labelledby="history-heading">
              <h2
                id="history-heading"
                className="font-display text-2xl font-medium text-espresso"
              >
                {d.historyHeading}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {origin.historyAndCulture[locale]}
              </p>
            </section>

            {/* 5. Documented Characteristics (Narrative only + Honest Disclaimer) */}
            <section aria-labelledby="characteristics-heading">
              <h2
                id="characteristics-heading"
                className="font-display text-2xl font-medium text-espresso"
              >
                {d.characteristicsHeading}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {origin.sensoryProfile.description[locale]}
              </p>
              <div className="mt-4 flex gap-3 rounded-sm border border-deep-coffee/15 bg-bg-subtle/60 p-4 text-xs leading-relaxed text-ink-muted">
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-coffee-brown"
                  aria-hidden="true"
                />
                <p>{origin.sensoryProfile.disclaimer[locale]}</p>
              </div>
            </section>

            {/* 6. Cultivation & Processing */}
            <section aria-labelledby="cultivation-heading">
              <h2
                id="cultivation-heading"
                className="font-display text-2xl font-medium text-espresso"
              >
                {d.cultivationHeading}
              </h2>
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {origin.cultivationAndProcessing[locale]}
              </p>
            </section>
          </div>

          {/* Right Sidebar: Mini-Map & Official Geographical Indication */}
          <aside className="space-y-6 lg:col-span-5">
            <div className="editorial-card rounded-sm p-5">
              <h3 className="mb-3 flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-coffee-brown">
                <Compass className="h-4 w-4 text-terracotta" aria-hidden="true" />
                {d.coordinatesLabel}
              </h3>
              <OriginMiniMapClient
                name={origin.name[locale]}
                lat={origin.coordinates.lat}
                lon={origin.coordinates.lon}
                province={origin.province[locale]}
              />
              <p className="mt-3 text-xs leading-relaxed text-ink-muted">
                {origin.coordinates.precisionNote[locale]}
              </p>
            </div>

            {/* 7. Official Geographical Indication Card */}
            {origin.geographicalIndication ? (
              <div className="editorial-card rounded-sm border-l-4 border-l-terracotta p-5 sm:p-6">
                <div className="flex items-center gap-2">
                  <Award className="h-4 w-4 text-terracotta" aria-hidden="true" />
                  <h3 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-coffee-brown">
                    {d.giHeading}
                  </h3>
                </div>
                <dl className="mt-4 space-y-3 text-sm">
                  <div>
                    <dt className="text-xs text-ink-muted">{d.giOfficialName}</dt>
                    <dd className="font-medium text-espresso">
                      {origin.geographicalIndication.officialName}
                    </dd>
                  </div>
                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <dt className="text-xs text-ink-muted">{d.giRegNumber}</dt>
                      <dd className="font-mono text-xs font-semibold text-espresso">
                        {origin.geographicalIndication.registrationNumber}
                      </dd>
                    </div>
                    <div>
                      <dt className="text-xs text-ink-muted">{d.giRegDate}</dt>
                      <dd className="text-xs font-medium text-espresso">
                        {formatIsoDate(
                          origin.geographicalIndication.registrationDate,
                          locale
                        )}
                      </dd>
                    </div>
                  </div>
                  <div>
                    <Badge variant="olive">{d.giStatusRegistered}</Badge>
                  </div>
                </dl>
                {origin.geographicalIndication.notes ? (
                  <p className="mt-4 border-t editorial-rule pt-3 text-xs leading-relaxed text-ink-muted">
                    {origin.geographicalIndication.notes[locale]}
                  </p>
                ) : null}
              </div>
            ) : null}
          </aside>
        </div>

        {/* 8. References & Credits */}
        <section
          aria-labelledby="origin-references-heading"
          className="mt-14 border-t editorial-rule pt-10"
        >
          <h2
            id="origin-references-heading"
            className="font-display text-2xl font-medium text-espresso"
          >
            {d.referencesHeading}
          </h2>
          <ul className="mt-5 space-y-3">
            {sources.map((source) => (
              <SourceCitation key={source.id} source={source} locale={locale} />
            ))}
          </ul>

          {mapAsset ? (
            <div className="mt-4 rounded-sm border editorial-rule bg-soft-white px-4 py-3">
              <AssetCredit asset={mapAsset} locale={locale} />
            </div>
          ) : null}
        </section>

        {/* 9. Related Origins */}
        {relatedOrigins.length > 0 ? (
          <section
            aria-labelledby="related-origins-heading"
            className="mt-14 border-t editorial-rule pt-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2
                id="related-origins-heading"
                className="font-display text-2xl font-medium text-espresso"
              >
                {d.relatedHeading}
              </h2>
              <Link
                href={localizePath(locale, "/origins")}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-coffee-brown transition-colors hover:text-espresso"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {d.backToAtlas}
              </Link>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedOrigins.map(({ origin: rel, region: relRegion, coverAsset: relCover }) => (
                <OriginCard
                  key={rel.id}
                  origin={rel}
                  region={relRegion}
                  coverAsset={relCover}
                  locale={locale}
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
          </section>
        ) : null}
      </Container>
    </article>
  );
}
