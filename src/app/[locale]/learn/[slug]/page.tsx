import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getAllArticleSlugs,
  getArticleBySlug,
  getRelatedArticles,
} from "@/lib/content/articles";
import {
  getAssetById,
  getOriginBySlug,
  getReferencesByIds,
  getRegionById,
} from "@/lib/content/data";
import { ArticleDetailView } from "@/components/articles/ArticleDetailView";

export function generateStaticParams() {
  return locales.flatMap((locale) =>
    getAllArticleSlugs(locale).map((slug) => ({
      locale,
      slug,
    }))
  );
}

interface PageProps {
  params: Promise<{ locale: string; slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) return {};
  const article = getArticleBySlug(locale, slug);
  if (!article) return {};

  const coverAsset = getAssetById(article.coverAssetId);
  return buildPageMetadata({
    locale,
    path: `/learn/${article.slug}`,
    title: article.title,
    description: article.excerpt,
    type: "article",
    imageSrc: coverAsset?.src,
    imageAlt: coverAsset?.alt[locale],
  });
}

export default async function ArticleDetailPage({ params }: PageProps) {
  const { locale, slug } = await params;
  if (!isValidLocale(locale)) notFound();

  const article = getArticleBySlug(locale, slug);
  if (!article) notFound();

  const dict = getDictionary(locale);
  const coverAsset = getAssetById(article.coverAssetId);
  const sources = getReferencesByIds(article.sourceIds);

  const relatedArticles = getRelatedArticles(locale, article.slug, 3).map(
    (rel) => ({
      article: rel,
      coverAsset: getAssetById(rel.coverAssetId),
    })
  );

  const relatedOrigins = article.relatedOriginSlugs
    .map((originSlug) => getOriginBySlug(originSlug))
    .filter((origin): origin is NonNullable<typeof origin> => Boolean(origin))
    .slice(0, 3)
    .map((origin) => ({
      origin,
      region: getRegionById(origin.regionId),
      coverAsset: getAssetById(origin.coverAssetId),
    }));

  return (
    <ArticleDetailView
      article={article}
      coverAsset={coverAsset}
      sources={sources}
      relatedArticles={relatedArticles}
      relatedOrigins={relatedOrigins}
      locale={locale}
      dict={dict}
    />
  );
}
