import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getAssetById,
  getOriginBySlug,
  getOrigins,
  getReferencesByIds,
  getRegionById,
  getRelatedOrigins,
} from "@/lib/content/data";
import { OriginDetailView } from "@/components/origins/OriginDetailView";

export function generateStaticParams() {
  const origins = getOrigins();
  return locales.flatMap((locale) =>
    origins.map((origin) => ({
      locale,
      slug: origin.slug,
    }))
  );
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const origin = getOriginBySlug(slug);
  if (!origin) return {};

  const coverAsset = getAssetById(origin.coverAssetId);
  return buildPageMetadata({
    locale,
    path: `/origins/${origin.slug}`,
    title: `${origin.name[locale]} — ${origin.province[locale]}`,
    description: origin.summary[locale],
    type: "article",
    imageSrc: coverAsset?.src,
    imageAlt: coverAsset?.alt[locale],
  });
}

export default async function OriginDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const origin = getOriginBySlug(slug);
  if (!origin) notFound();

  const dict = getDictionary(locale);
  const region = getRegionById(origin.regionId);
  const coverAsset = getAssetById(origin.coverAssetId);
  const mapAsset = getAssetById("ASSET-MAP-IDN-GEOJSON");
  const sources = getReferencesByIds([...origin.sourceIds, "GEO-02"]);
  const relatedOrigins = getRelatedOrigins(origin.slug, 3).map((rel) => ({
    origin: rel,
    region: getRegionById(rel.regionId),
    coverAsset: getAssetById(rel.coverAssetId),
  }));

  return (
    <OriginDetailView
      origin={origin}
      region={region}
      coverAsset={coverAsset}
      mapAsset={mapAsset}
      sources={sources}
      relatedOrigins={relatedOrigins}
      locale={locale}
      dict={dict}
    />
  );
}
