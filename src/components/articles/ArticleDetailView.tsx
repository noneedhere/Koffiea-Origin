import Link from "next/link";
import { MDXRemote } from "next-mdx-remote/rsc";
import remarkGfm from "remark-gfm";
import { ArrowLeft, Calendar, Clock, ShieldCheck } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import type {
  ArticleRecord,
  ArticleSummary,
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
import { OriginCard } from "@/components/origins/OriginCard";
import { TableOfContents } from "./TableOfContents";
import { articleMdxComponents } from "./ArticleMdxComponents";
import { ArticleCard } from "./ArticleCard";

interface ArticleDetailViewProps {
  article: ArticleRecord;
  coverAsset?: ImageAsset;
  sources: SourceReference[];
  relatedArticles: Array<{
    article: ArticleSummary;
    coverAsset?: ImageAsset;
  }>;
  relatedOrigins: Array<{
    origin: CoffeeOrigin;
    region?: Region;
    coverAsset?: ImageAsset;
  }>;
  locale: Locale;
  dict: Dictionary;
}

function formatDate(dateStr: string, locale: Locale): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function ArticleDetailView({
  article,
  coverAsset,
  sources,
  relatedArticles,
  relatedOrigins,
  locale,
  dict,
}: ArticleDetailViewProps) {
  const d = dict.learn.detail;
  const categoryLabel = dict.learn.categoryLabels[article.category];
  const readingText = dict.learn.readingTime.replace(
    "{minutes}",
    String(article.readingTimeMinutes)
  );

  return (
    <article className="py-10 sm:py-14">
      <Container>
        <Breadcrumb
          ariaLabel={dict.a11y.breadcrumb}
          items={[
            { label: dict.nav.home, href: localizePath(locale, "/") },
            { label: dict.nav.learn, href: localizePath(locale, "/learn") },
            { label: article.title },
          ]}
        />

        {/* Article Header */}
        <header className="max-w-4xl border-b editorial-rule pb-8">
          <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
            <Badge variant="terracotta">{categoryLabel}</Badge>
            <span className="inline-flex items-center gap-1">
              <Clock className="h-3.5 w-3.5" aria-hidden="true" />
              {readingText}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
              {d.updatedLabel}: {formatDate(article.updatedAt, locale)}
            </span>
            {article.reviewedAt ? (
              <span>
                · {d.reviewedLabel}: {formatDate(article.reviewedAt, locale)}
              </span>
            ) : null}
          </div>

          <h1 className="mt-4 font-display text-3xl font-medium leading-[1.16] text-espresso sm:text-4xl lg:text-[2.75rem]">
            {article.title}
          </h1>

          <p className="mt-4 text-base leading-relaxed text-ink-secondary sm:text-lg">
            {article.excerpt}
          </p>

          <div className="mt-5 flex flex-wrap gap-2">
            {article.tags.map((tag) => (
              <span
                key={tag}
                className="rounded-sm border border-deep-coffee/15 bg-soft-white px-2.5 py-0.5 text-xs text-ink-muted"
              >
                #{tag}
              </span>
            ))}
          </div>
        </header>

        {/* Cover Image + Credit */}
        {coverAsset?.src ? (
          <figure className="mt-8 max-w-4xl">
            <div className="overflow-hidden rounded-sm border border-deep-coffee/15 bg-bg-subtle">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={coverAsset.src}
                alt={coverAsset.alt[locale]}
                className="aspect-[16/9] max-h-[480px] w-full object-cover"
              />
            </div>
            <AssetCredit asset={coverAsset} locale={locale} className="mt-2.5" />
          </figure>
        ) : null}

        {/* Reading Layout: Article Body + Sticky TOC */}
        <div className="mt-10 grid gap-10 lg:grid-cols-12">
          <div className="min-w-0 lg:col-span-8">
            {/* Mobile TOC */}
            <div className="lg:hidden">
              <TableOfContents headings={article.headings} title={d.tocTitle} />
            </div>

            {/* Neutral Health Evidence Notice for Coffee & Health category */}
            {article.category === "health" ? (
              <div className="mb-8 rounded-sm border border-muted-olive/35 bg-soft-white p-5">
                <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.12em] uppercase text-espresso">
                  <ShieldCheck
                    className="h-4 w-4 text-muted-olive"
                    aria-hidden="true"
                  />
                  <span>{d.healthNoticeTitle}</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-ink-muted sm:text-sm">
                  {d.healthNoticeBody}
                </p>
              </div>
            ) : null}

            {/* MDX Body (Comfortable editorial line-length) */}
            <div className="max-w-[68ch]">
              <MDXRemote
                source={article.content}
                components={articleMdxComponents}
                options={{
                  mdxOptions: {
                    remarkPlugins: [remarkGfm],
                  },
                }}
              />
            </div>

            {/* Article-Specific Bibliography */}
            <section
              aria-labelledby="article-bibliography-heading"
              className="mt-14 border-t editorial-rule pt-10"
            >
              <h2
                id="article-bibliography-heading"
                className="font-display text-2xl font-medium text-espresso"
              >
                {d.bibliographyHeading}
              </h2>
              <p className="mt-2 text-sm text-ink-muted">
                {d.bibliographyIntro}
              </p>
              <ul className="mt-5 space-y-3">
                {sources.map((source) => (
                  <SourceCitation
                    key={source.id}
                    source={source}
                    locale={locale}
                    anchorId={`ref-${source.id}`}
                  />
                ))}
              </ul>
            </section>
          </div>

          {/* Desktop TOC Sidebar */}
          <div className="hidden lg:col-span-4 lg:block">
            <TableOfContents headings={article.headings} title={d.tocTitle} />
          </div>
        </div>

        {/* Related Articles */}
        {relatedArticles.length > 0 ? (
          <section
            aria-labelledby="related-articles-heading"
            className="mt-14 border-t editorial-rule pt-10"
          >
            <div className="flex flex-wrap items-center justify-between gap-4">
              <h2
                id="related-articles-heading"
                className="font-display text-2xl font-medium text-espresso"
              >
                {d.relatedArticlesHeading}
              </h2>
              <Link
                href={localizePath(locale, "/learn")}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-coffee-brown transition-colors hover:text-espresso"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                {d.backToLearn}
              </Link>
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedArticles.map(({ article: rel, coverAsset: relCover }) => (
                <ArticleCard
                  key={rel.id}
                  article={rel}
                  coverAsset={relCover}
                  locale={locale}
                  categoryLabel={dict.learn.categoryLabels[rel.category]}
                  readingTimeLabel={dict.learn.readingTime}
                  readArticleLabel={dict.learn.readArticle}
                />
              ))}
            </div>
          </section>
        ) : null}

        {/* Related Indonesian Origins */}
        {relatedOrigins.length > 0 ? (
          <section
            aria-labelledby="related-origins-heading"
            className="mt-14 border-t editorial-rule pt-10"
          >
            <h2
              id="related-origins-heading"
              className="font-display text-2xl font-medium text-espresso"
            >
              {d.relatedOriginsHeading}
            </h2>
            <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {relatedOrigins.map(
                ({ origin, region, coverAsset: originCover }) => (
                  <OriginCard
                    key={origin.id}
                    origin={origin}
                    region={region}
                    coverAsset={originCover}
                    locale={locale}
                    labels={{
                      giBadge: dict.origins.giBadge,
                      elevationUnit: dict.origins.elevationUnit,
                      focusOnMap: dict.origins.focusOnMap,
                      viewProfile: dict.origins.viewProfile,
                      speciesLabels: dict.origins.speciesLabels,
                    }}
                  />
                )
              )}
            </div>
          </section>
        ) : null}
      </Container>
    </article>
  );
}
