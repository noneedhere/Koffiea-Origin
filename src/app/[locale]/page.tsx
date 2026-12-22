import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, BookOpen, Compass, ShieldCheck } from "lucide-react";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import {
  getAssetById,
  getFeaturedOrigins,
  getOrigins,
  getReferences,
  getRegions,
} from "@/lib/content/data";
import { getFeaturedArticles } from "@/lib/content/articles";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";
import { JourneyTimeline } from "@/components/sections/JourneyTimeline";
import { OriginCard } from "@/components/origins/OriginCard";
import { ArticleCard } from "@/components/articles/ArticleCard";
import { AssetCredit } from "@/components/references/AssetCredit";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.meta.siteTitle,
    description: dict.meta.siteDescription,
    alternates: {
      languages: {
        id: localizePath("id", "/"),
        en: localizePath("en", "/"),
      },
    },
  };
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const allOrigins = getOrigins();
  const featuredOrigins = getFeaturedOrigins(6);
  const regions = getRegions();
  const regionById = new Map(regions.map((r) => [r.id, r]));
  const featuredArticles = getFeaturedArticles(locale, 3);
  const references = getReferences();

  const heroAsset = getAssetById("ASSET-HERO-INDONESIA-HIGHLAND");
  const introAsset = getAssetById("ASSET-ARTICLE-FUNDAMENTALS");
  const heritageAsset = getAssetById("ASSET-ARTICLE-HISTORY-INDONESIA");

  return (
    <div>
      {/* 1. Editorial Hero */}
      <HeroSection
        locale={locale}
        eyebrow={dict.home.eyebrow}
        title={dict.home.title}
        subtitle={dict.home.subtitle}
        primaryCta={dict.common.exploreOrigins}
        secondaryCta={dict.common.startLearning}
        heroAsset={heroAsset}
        stats={[
          { value: String(allOrigins.length), label: dict.home.statsOrigins },
          { value: String(regions.length), label: dict.home.statsRegions },
          { value: String(references.length), label: dict.home.statsSources },
        ]}
      />

      {/* 2. Introduction to Coffee */}
      <section className="py-16 sm:py-20" aria-labelledby="intro-coffee-heading">
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="lg:col-span-6">
              {introAsset?.src ? (
                <figure>
                  <div className="overflow-hidden rounded-sm border border-deep-coffee/15 bg-bg-subtle">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={introAsset.src}
                      alt={introAsset.alt[locale]}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover"
                    />
                  </div>
                  <AssetCredit
                    asset={introAsset}
                    locale={locale}
                    compact
                    className="mt-2"
                  />
                </figure>
              ) : null}
            </div>

            <div className="lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-terracotta">
                {dict.home.introEyebrow}
              </p>
              <h2
                id="intro-coffee-heading"
                className="mt-3 font-display text-2xl font-medium leading-snug text-espresso sm:text-3xl"
              >
                {dict.home.introTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {dict.home.introBody1}
              </p>
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {dict.home.introBody2}
              </p>
              <div className="mt-6">
                <ButtonLink
                  href={localizePath(locale, "/learn/coffee-fundamentals-species")}
                  variant="secondary"
                  size="md"
                >
                  <BookOpen className="h-4 w-4" aria-hidden="true" />
                  {dict.home.introCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 3. Indonesian Coffee Heritage */}
      <section
        className="border-y editorial-rule bg-soft-white py-16 sm:py-20"
        aria-labelledby="heritage-heading"
      >
        <Container>
          <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
            <div className="order-2 lg:order-1 lg:col-span-6">
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-terracotta">
                {dict.home.heritageEyebrow}
              </p>
              <h2
                id="heritage-heading"
                className="mt-3 font-display text-2xl font-medium leading-snug text-espresso sm:text-3xl"
              >
                {dict.home.heritageTitle}
              </h2>
              <p className="mt-4 text-base leading-relaxed text-ink-secondary">
                {dict.home.heritageBody1}
              </p>
              <p className="mt-3.5 text-base leading-relaxed text-ink-secondary">
                {dict.home.heritageBody2}
              </p>
              <div className="mt-7 flex flex-wrap items-center gap-3">
                <ButtonLink
                  href={localizePath(locale, "/origins")}
                  variant="primary"
                  size="md"
                >
                  <Compass className="h-4 w-4" aria-hidden="true" />
                  {dict.home.heritagePrimaryCta}
                </ButtonLink>
                <ButtonLink
                  href={localizePath(
                    locale,
                    "/learn/coffee-history-and-indonesian-heritage"
                  )}
                  variant="ghost"
                  size="md"
                >
                  {dict.home.heritageSecondaryCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>

            <div className="order-1 lg:order-2 lg:col-span-6">
              {heritageAsset?.src ? (
                <figure>
                  <div className="overflow-hidden rounded-sm border border-deep-coffee/15 bg-bg-subtle">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={heritageAsset.src}
                      alt={heritageAsset.alt[locale]}
                      loading="lazy"
                      className="aspect-[16/11] w-full object-cover"
                    />
                  </div>
                  <AssetCredit
                    asset={heritageAsset}
                    locale={locale}
                    compact
                    className="mt-2"
                  />
                </figure>
              ) : null}
            </div>
          </div>
        </Container>
      </section>

      {/* 4. Explore Indonesian Coffee (Featured Origins Grid + Regions Strip) */}
      <section className="py-16 sm:py-20" aria-labelledby="featured-origins-heading">
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-terracotta">
                {dict.home.originsEyebrow}
              </p>
              <h2
                id="featured-origins-heading"
                className="mt-2.5 font-display text-2xl font-medium text-espresso sm:text-3xl"
              >
                {dict.home.originsTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {dict.home.originsSubtitle}
              </p>
            </div>
            <div className="shrink-0">
              <ButtonLink
                href={localizePath(locale, "/origins")}
                variant="secondary"
                size="md"
              >
                {dict.home.originsBrowseAll}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          {/* Archipelago Regions Strip */}
          <div className="mt-7 flex flex-wrap items-center gap-2 border-y editorial-rule py-3.5">
            {regions.map((region) => (
              <Link
                key={region.id}
                href={localizePath(locale, "/origins")}
                className="rounded-sm border border-deep-coffee/20 bg-soft-white px-3 py-1 text-xs font-medium text-ink-secondary transition-colors hover:border-deep-coffee/45 hover:text-espresso"
              >
                {region.name[locale]}
              </Link>
            ))}
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredOrigins.map((origin) => (
              <OriginCard
                key={origin.id}
                origin={origin}
                region={regionById.get(origin.regionId)}
                coverAsset={getAssetById(origin.coverAssetId)}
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
        </Container>
      </section>

      {/* 5. From Seed to Cup */}
      <section className="border-y editorial-rule bg-soft-white py-16 sm:py-20">
        <Container>
          <JourneyTimeline
            eyebrow={dict.home.journeyEyebrow}
            title={dict.home.journeyTitle}
            subtitle={dict.home.journeySubtitle}
            steps={dict.home.journeySteps}
            ctaLabel={dict.home.journeyCta}
            ctaHref={localizePath(locale, "/learn/from-seed-to-cup-processing")}
          />
        </Container>
      </section>

      {/* 6. Coffee & Science (Balanced Evidence Preview) */}
      <section className="py-16 sm:py-20" aria-labelledby="coffee-science-heading">
        <Container>
          <SectionHeading
            eyebrow={dict.home.scienceEyebrow}
            title={dict.home.scienceTitle}
            subtitle={dict.home.scienceSubtitle}
          />

          <div className="mt-8 grid gap-5 md:grid-cols-3">
            {dict.home.scienceHighlights.map((item) => (
              <article
                key={item.title}
                className="editorial-card rounded-sm border-t-2 border-t-muted-olive p-6"
              >
                <h3 className="font-display text-lg font-medium text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-7 flex flex-wrap items-center gap-3">
            <ButtonLink
              href={localizePath(locale, "/learn/coffee-and-daily-health-evidence")}
              variant="primary"
              size="md"
            >
              {dict.home.sciencePrimaryCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
            <ButtonLink
              href={localizePath(locale, "/learn/caffeine-sleep-risks-and-myths")}
              variant="secondary"
              size="md"
            >
              {dict.home.scienceSecondaryCta}
            </ButtonLink>
          </div>
        </Container>
      </section>

      {/* 7. Featured Knowledge */}
      <section
        className="border-y editorial-rule bg-soft-white py-16 sm:py-20"
        aria-labelledby="featured-knowledge-heading"
      >
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-terracotta">
                {dict.home.knowledgeEyebrow}
              </p>
              <h2
                id="featured-knowledge-heading"
                className="mt-2.5 font-display text-2xl font-medium text-espresso sm:text-3xl"
              >
                {dict.home.knowledgeTitle}
              </h2>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-ink-muted sm:text-base">
                {dict.home.knowledgeSubtitle}
              </p>
            </div>
            <div className="shrink-0">
              <ButtonLink
                href={localizePath(locale, "/learn")}
                variant="secondary"
                size="md"
              >
                {dict.home.knowledgeBrowseAll}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
            </div>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredArticles.map((article) => (
              <ArticleCard
                key={article.id}
                article={article}
                coverAsset={getAssetById(article.coverAssetId)}
                locale={locale}
                categoryLabel={dict.learn.categoryLabels[article.category]}
                readingTimeLabel={dict.learn.readingTime}
                readArticleLabel={dict.learn.readArticle}
              />
            ))}
          </div>
        </Container>
      </section>

      {/* 8. Source Transparency Trust Strip */}
      <section className="pt-16 sm:pt-20" aria-labelledby="transparency-heading">
        <Container>
          <div className="rounded-sm border border-deep-coffee/20 bg-soft-white p-7 sm:p-10">
            <div className="flex flex-col gap-6 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-2xl">
                <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-muted-olive">
                  <ShieldCheck className="h-4 w-4" aria-hidden="true" />
                  {dict.home.transparencyEyebrow}
                </p>
                <h2
                  id="transparency-heading"
                  className="mt-2.5 font-display text-2xl font-medium text-espresso sm:text-3xl"
                >
                  {dict.home.transparencyTitle}
                </h2>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  {dict.home.transparencyBody}
                </p>
              </div>
              <div className="shrink-0">
                <ButtonLink
                  href={localizePath(locale, "/references")}
                  variant="primary"
                  size="lg"
                >
                  {dict.home.transparencyCta}
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </ButtonLink>
              </div>
            </div>
          </div>
        </Container>
      </section>
    </div>
  );
}
