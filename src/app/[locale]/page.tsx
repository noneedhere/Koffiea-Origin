import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Compass } from "lucide-react";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { buildPageMetadata } from "@/lib/seo/metadata";
import {
  getAssetById,
  getFAQs,
  getFeaturedOrigins,
  getOriginBySlug,
  getOrigins,
  getReferences,
  getRegions,
} from "@/lib/content/data";
import { getArticlesByLocale } from "@/lib/content/articles";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { HeroSection } from "@/components/sections/HeroSection";
import { HomeComparisonCards } from "@/components/sections/HomeComparisonCards";
import { FAQAccordion } from "@/components/ui/FAQAccordion";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return buildPageMetadata({
    locale,
    path: "/",
    title: dict.meta.siteTitle,
    description: dict.meta.siteDescription,
  });
}

export default async function HomePage({ params }: PageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const h = dict.home;

  const allOrigins = getOrigins();
  const featuredOrigins = getFeaturedOrigins(6);
  const regions = getRegions();
  const articles = getArticlesByLocale(locale);
  const references = getReferences();
  const faqs = getFAQs().slice(0, 4);

  const heroAsset = getAssetById("ASSET-HERO-INDONESIA-HIGHLAND");
  const gayoOrigin = getOriginBySlug("gayo") ?? allOrigins[0]!;

  return (
    <div>
      {/* 1. Asymmetric Editorial Hero + Floating Specimen Card + 4-Stat Strip */}
      <HeroSection
        locale={locale}
        eyebrow={h.eyebrow}
        title={h.title}
        subtitle={h.subtitle}
        primaryCta={dict.common.exploreOrigins}
        secondaryCta={dict.common.startLearning}
        heroAsset={heroAsset}
        specimen={{
          eyebrow: h.heroSpecimenLabel,
          name: gayoOrigin.name[locale],
          badge: h.heroSpecimenBadge,
          href: localizePath(locale, `/origins/${gayoOrigin.slug}`),
        }}
        stats={[
          { value: String(allOrigins.length), label: h.statsOrigins },
          { value: String(regions.length), label: h.statsRegions },
          { value: String(articles.length), label: h.statsArticles },
          { value: String(references.length), label: h.statsSources },
        ]}
      />

      {/* 2. Three Gateways Into Coffee (Taxonomy, Processing & Science) */}
      <section className="py-16 sm:py-22" aria-labelledby="explore-gateways-heading">
        <Container>
          <SectionHeading
            eyebrow={h.exploreEyebrow}
            title={h.exploreTitle}
            subtitle={h.exploreSubtitle}
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {h.exploreCards.map((card) => {
              const asset = getAssetById(card.assetId);
              return (
                <Link
                  key={card.title}
                  href={localizePath(locale, card.href)}
                  className="group flex flex-col overflow-hidden rounded-2xl border border-deep-coffee/12 bg-soft-white shadow-[0_2px_12px_rgba(36,24,16,0.04)] transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-coffee/30"
                >
                  <div className="aspect-[16/10] w-full overflow-hidden bg-bg-subtle">
                    {asset?.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={asset.src}
                        alt={asset.alt[locale]}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </div>
                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <h3 className="font-display text-xl font-medium text-espresso transition-colors group-hover:text-coffee-brown">
                        {card.title}
                      </h3>
                      <p className="mt-2 text-sm text-ink-muted">
                        {card.descriptors}
                      </p>
                    </div>
                    <div className="mt-5 flex items-center justify-between border-t editorial-rule pt-4 text-xs">
                      <span className="text-ink-muted">{card.meta}</span>
                      <span className="inline-flex items-center gap-1 font-semibold text-coffee-brown transition-colors group-hover:text-espresso">
                        {card.cta}
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 3. Curated Archive — 3x2 Iconic Indonesian Origins (Clean Scannable Cards) */}
      <section
        className="border-t editorial-rule bg-soft-white/60 py-16 sm:py-22"
        aria-labelledby="curated-archive-heading"
      >
        <Container>
          <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
            <SectionHeading
              eyebrow={h.archiveEyebrow}
              title={h.archiveTitle}
              subtitle={h.archiveSubtitle}
            />
            <Link
              href={localizePath(locale, "/origins")}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-coffee-brown transition-colors hover:text-espresso"
            >
              <span>{h.archiveBrowseAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featuredOrigins.map((origin) => {
              const asset = getAssetById(origin.coverAssetId);
              const elevation = origin.altitudeMeters
                ? `${origin.altitudeMeters.min.toLocaleString()}–${origin.altitudeMeters.max.toLocaleString()} ${dict.origins.elevationUnit}`
                : null;

              return (
                <Link
                  key={origin.id}
                  href={localizePath(locale, `/origins/${origin.slug}`)}
                  className="group overflow-hidden rounded-2xl border border-deep-coffee/12 bg-soft-white shadow-[0_2px_12px_rgba(36,24,16,0.03)] transition-all duration-200 hover:-translate-y-0.5 hover:border-deep-coffee/30"
                >
                  <div className="aspect-[4/3] w-full overflow-hidden bg-bg-subtle">
                    {asset?.src ? (
                      // eslint-disable-next-line @next/next/no-img-element
                      <img
                        src={asset.src}
                        alt={asset.alt[locale]}
                        loading="lazy"
                        className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                      />
                    ) : null}
                  </div>
                  <div className="p-5">
                    <h3 className="font-display text-xl font-medium text-espresso transition-colors group-hover:text-coffee-brown">
                      {origin.name[locale]}
                    </h3>
                    <p className="mt-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-terracotta">
                      {origin.province[locale]}
                      {elevation ? ` · ${elevation}` : ""}
                    </p>
                    <p className="mt-2.5 text-xs text-ink-muted">
                      {origin.processingMethods.slice(0, 2).join(" · ")}
                      {origin.geographicalIndication
                        ? ` · ${dict.origins.giBadge}`
                        : ""}
                    </p>
                  </div>
                </Link>
              );
            })}
          </div>
        </Container>
      </section>

      {/* 4. Contrasting Soft Botanical-Olive Interactive Atlas Hook Banner */}
      <section className="py-12 sm:py-16" aria-labelledby="atlas-banner-heading">
        <Container>
          <div className="rounded-2xl border border-muted-olive/25 bg-gradient-to-br from-[#EAEFE5] via-[#EEF1E8] to-[#F3EEE3] px-7 py-10 sm:px-12 sm:py-14">
            <div className="max-w-2xl">
              <p className="inline-flex items-center gap-2 text-xs font-semibold tracking-[0.15em] uppercase text-espresso/80">
                <Compass className="h-4 w-4 text-muted-olive" aria-hidden="true" />
                <span>{h.atlasBannerEyebrow}</span>
              </p>
              <h2
                id="atlas-banner-heading"
                className="mt-3 font-display text-3xl font-medium leading-tight text-espresso sm:text-4xl"
              >
                {h.atlasBannerTitle}
              </h2>
              <p className="mt-4 text-sm leading-relaxed text-ink-secondary sm:text-base">
                {h.atlasBannerBody}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-4">
                <Link
                  href={localizePath(locale, "/origins")}
                  className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-medium text-soft-white shadow-xs transition-colors hover:bg-deep-coffee"
                >
                  <span>{h.atlasBannerCta}</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <span className="text-xs font-medium text-ink-muted">
                  {h.atlasBannerNote}
                </span>
              </div>
            </div>
          </div>
        </Container>
      </section>

      {/* 5. Side-by-Side Comparative Analysis Cards (A vs B) */}
      <section className="py-16 sm:py-22" aria-labelledby="compare-heading">
        <Container>
          <SectionHeading
            eyebrow={h.compareEyebrow}
            title={h.compareTitle}
            subtitle={h.compareSubtitle}
          />
          <div className="mt-10">
            <HomeComparisonCards cards={h.compareCards} locale={locale} />
          </div>
        </Container>
      </section>

      {/* 6. Editorial Authority Paragraph + 4-Card Typographic Resource Hub */}
      <section
        className="border-t editorial-rule bg-soft-white/60 py-16 sm:py-20"
        aria-label={h.authorityLinkLabel}
      >
        <Container>
          <div className="max-w-4xl">
            <p className="text-base leading-[1.85] text-ink-secondary sm:text-lg">
              {h.authorityBody}{" "}
              <Link
                href={localizePath(locale, "/references")}
                className="font-medium text-coffee-brown underline decoration-coffee-brown/40 underline-offset-4 transition-colors hover:text-espresso"
              >
                {h.authorityLinkLabel} &rarr;
              </Link>
            </p>
          </div>

          <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {h.utilityCards.map((card) => (
              <Link
                key={card.title}
                href={localizePath(locale, card.href)}
                className="group rounded-xl border border-deep-coffee/12 bg-bg-subtle/75 p-5 transition-all hover:border-deep-coffee/30 hover:bg-bg-subtle"
              >
                <h3 className="font-display text-lg font-medium text-espresso transition-colors group-hover:text-coffee-brown">
                  {card.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {card.description}
                </p>
              </Link>
            ))}
          </div>
        </Container>
      </section>

      {/* 7. Compact FAQ Accordion Preview */}
      <section className="py-16 sm:py-20" aria-labelledby="home-faq-heading">
        <Container>
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="text-xs font-semibold tracking-[0.14em] uppercase text-terracotta">
                {h.faqEyebrow}
              </p>
              <h2
                id="home-faq-heading"
                className="mt-2 font-display text-2xl font-medium text-espresso sm:text-3xl"
              >
                {h.faqTitle}
              </h2>
            </div>
            <Link
              href={localizePath(locale, "/about#faq")}
              className="inline-flex shrink-0 items-center gap-1.5 text-sm font-semibold text-coffee-brown transition-colors hover:text-espresso"
            >
              <span>{h.faqViewAll}</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="mt-8 overflow-hidden rounded-2xl border border-deep-coffee/14 shadow-[0_2px_12px_rgba(36,24,16,0.03)]">
            <FAQAccordion
              items={faqs}
              locale={locale}
              categoryLabels={dict.about.faqCategoryLabels}
            />
          </div>
        </Container>
      </section>
    </div>
  );
}
