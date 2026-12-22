import Link from "next/link";
import { ArrowRight, Clock } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { ArticleSummary, ImageAsset } from "@/types";
import { Badge } from "@/components/ui/Badge";

interface ArticleCardProps {
  article: ArticleSummary;
  coverAsset?: ImageAsset;
  locale: Locale;
  categoryLabel: string;
  readingTimeLabel: string;
  readArticleLabel: string;
  featuredBadgeLabel?: string;
  variant?: "default" | "featured";
}

function formatShortDate(dateStr: string, locale: Locale): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  if (Number.isNaN(date.getTime())) return dateStr;
  return new Intl.DateTimeFormat(locale === "id" ? "id-ID" : "en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function ArticleCard({
  article,
  coverAsset,
  locale,
  categoryLabel,
  readingTimeLabel,
  readArticleLabel,
  featuredBadgeLabel,
  variant = "default",
}: ArticleCardProps) {
  const href = localizePath(locale, `/learn/${article.slug}`);
  const readingText = readingTimeLabel.replace(
    "{minutes}",
    String(article.readingTimeMinutes)
  );

  if (variant === "featured") {
    return (
      <article className="editorial-card editorial-card-interactive grid overflow-hidden rounded-sm lg:grid-cols-12">
        <Link
          href={href}
          className="group relative block aspect-[16/10] w-full overflow-hidden bg-bg-subtle lg:col-span-6 lg:aspect-auto lg:min-h-[320px]"
        >
          {coverAsset?.src ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={coverAsset.src}
              alt={coverAsset.alt[locale]}
              className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
            />
          ) : null}
          {featuredBadgeLabel ? (
            <span className="absolute left-4 top-4 rounded-sm bg-espresso/90 px-3 py-1 text-[10px] font-semibold tracking-[0.14em] uppercase text-soft-white">
              {featuredBadgeLabel}
            </span>
          ) : null}
        </Link>

        <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-6">
          <div>
            <div className="flex flex-wrap items-center gap-3 text-xs text-ink-muted">
              <Badge variant="terracotta">{categoryLabel}</Badge>
              <span className="inline-flex items-center gap-1">
                <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                {readingText}
              </span>
              <span>· {formatShortDate(article.updatedAt, locale)}</span>
            </div>

            <h2 className="mt-4 font-display text-2xl font-medium leading-snug text-espresso sm:text-3xl">
              <Link
                href={href}
                className="transition-colors hover:text-coffee-brown"
              >
                {article.title}
              </Link>
            </h2>

            <p className="mt-3.5 text-sm leading-relaxed text-ink-muted sm:text-base">
              {article.excerpt}
            </p>
          </div>

          <div className="mt-6 flex items-center justify-between border-t editorial-rule pt-4">
            <div className="flex flex-wrap gap-1.5">
              {article.tags.slice(0, 3).map((tag) => (
                <span
                  key={tag}
                  className="text-[11px] font-medium text-ink-muted"
                >
                  #{tag}
                </span>
              ))}
            </div>
            <Link
              href={href}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-coffee-brown transition-colors hover:text-espresso"
            >
              {readArticleLabel}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className="editorial-card editorial-card-interactive flex flex-col overflow-hidden rounded-sm">
      <Link
        href={href}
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
        ) : null}
        <span className="absolute left-3 top-3 rounded-sm bg-soft-white/95 px-2.5 py-1 text-[10px] font-semibold tracking-[0.12em] uppercase text-coffee-brown shadow-xs">
          {categoryLabel}
        </span>
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-ink-muted">
          <span className="inline-flex items-center gap-1">
            <Clock className="h-3.5 w-3.5" aria-hidden="true" />
            {readingText}
          </span>
          <span>·</span>
          <span>{formatShortDate(article.updatedAt, locale)}</span>
        </div>

        <h3 className="mt-2.5 font-display text-xl font-medium leading-snug text-espresso">
          <Link
            href={href}
            className="transition-colors hover:text-coffee-brown"
          >
            {article.title}
          </Link>
        </h3>

        <p className="mt-2.5 line-clamp-3 flex-1 text-sm leading-relaxed text-ink-muted">
          {article.excerpt}
        </p>

        <div className="mt-5 flex items-center justify-between border-t editorial-rule pt-4">
          <span className="text-[11px] text-ink-muted">
            {article.sourceIds.length}{" "}
            {locale === "id" ? "referensi" : "sources"}
          </span>
          <Link
            href={href}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-coffee-brown transition-colors hover:text-espresso"
          >
            {readArticleLabel}
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </article>
  );
}
