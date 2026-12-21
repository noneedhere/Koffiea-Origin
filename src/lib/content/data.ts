import regionsRaw from "@/data/regions.json";
import referencesRaw from "@/data/references.json";
import assetsRaw from "@/data/assets.json";
import originsRaw from "@/data/origins.json";
import faqRaw from "@/data/faq.json";
import {
  regionsFileSchema,
  referencesFileSchema,
  assetsFileSchema,
  originsFileSchema,
  faqFileSchema,
} from "./schemas";
import type {
  CoffeeOrigin,
  FAQItem,
  ImageAsset,
  ReferenceCategory,
  Region,
  SourceReference,
} from "@/types";

const regions: Region[] = regionsFileSchema.parse(regionsRaw);
const references: SourceReference[] = referencesFileSchema.parse(referencesRaw);
const assets: ImageAsset[] = assetsFileSchema.parse(assetsRaw);
const origins: CoffeeOrigin[] = originsFileSchema.parse(originsRaw);
const faqs: FAQItem[] = faqFileSchema.parse(faqRaw);

const regionById = new Map(regions.map((item) => [item.id, item]));
const referenceById = new Map(references.map((item) => [item.id, item]));
const assetById = new Map(assets.map((item) => [item.id, item]));
const originBySlug = new Map(origins.map((item) => [item.slug, item]));

export function getRegions(): Region[] {
  return regions;
}

export function getRegionById(id: string): Region | undefined {
  return regionById.get(id);
}

export function getOrigins(): CoffeeOrigin[] {
  return origins;
}

export function getFeaturedOrigins(limit = 6): CoffeeOrigin[] {
  return origins.filter((origin) => origin.featured).slice(0, limit);
}

export function getOriginBySlug(slug: string): CoffeeOrigin | undefined {
  return originBySlug.get(slug);
}

export function getRelatedOrigins(slug: string, limit = 3): CoffeeOrigin[] {
  const current = originBySlug.get(slug);
  if (!current) return [];

  return current.relatedOriginSlugs
    .map((relatedSlug) => originBySlug.get(relatedSlug))
    .filter((item): item is CoffeeOrigin => Boolean(item))
    .slice(0, limit);
}

export function getReferences(): SourceReference[] {
  return references;
}

export function getReferencesByCategory(
  category: ReferenceCategory
): SourceReference[] {
  return references.filter((ref) => ref.category === category);
}

export function getReferencesByIds(ids: string[]): SourceReference[] {
  return ids
    .map((id) => referenceById.get(id))
    .filter((item): item is SourceReference => Boolean(item));
}

export function getAssets(): ImageAsset[] {
  return assets;
}

export function getAssetById(id: string | null): ImageAsset | undefined {
  if (!id) return undefined;
  return assetById.get(id);
}

export function getFAQs(): FAQItem[] {
  return faqs;
}
