import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";

export interface ComparisonCardData {
  topic: string;
  tag: string;
  tagTone: string;
  title: string;
  leftLabel: string;
  rightLabel: string;
  rows: Array<{
    left: string;
    metric: string;
    right: string;
  }>;
  cta: string;
  href: string;
}

interface HomeComparisonCardsProps {
  cards: ComparisonCardData[];
  locale: Locale;
}

export function HomeComparisonCards({
  cards,
  locale,
}: HomeComparisonCardsProps) {
  return (
    <div className="grid gap-6 lg:grid-cols-3">
      {cards.map((card) => {
        const tagClasses =
          card.tagTone === "terracotta"
            ? "bg-terracotta/14 text-coffee-brown"
            : "bg-muted-olive/16 text-espresso";

        return (
          <article
            key={card.title}
            className="flex flex-col justify-between rounded-2xl border border-deep-coffee/14 bg-soft-white p-6 shadow-[0_2px_12px_rgba(36,24,16,0.04)] transition-all hover:border-deep-coffee/30"
          >
            <div>
              {/* Top Topic + Tinted Pill Tag */}
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                  {card.topic}
                </span>
                <span
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${tagClasses}`}
                >
                  {card.tag}
                </span>
              </div>

              {/* Serif A vs B Title */}
              <h3 className="mt-3 font-display text-xl font-medium text-espresso sm:text-2xl">
                {card.title}
              </h3>

              {/* Column Sub-Headers */}
              <div className="mt-4 grid grid-cols-3 items-center px-3 text-[10px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                <span>{card.leftLabel}</span>
                <span className="text-center">·</span>
                <span className="text-right">{card.rightLabel}</span>
              </div>

              {/* 3-Row Alternating Pill Mini-Table */}
              <div className="mt-2 space-y-1.5">
                {card.rows.map((row, idx) => (
                  <div
                    key={row.metric}
                    className={`grid grid-cols-3 items-center gap-2 rounded-lg px-3 py-2.5 text-xs ${
                      idx % 2 === 0 ? "bg-bg-subtle/75" : "bg-bg-page/40"
                    }`}
                  >
                    <span className="font-medium text-espresso">{row.left}</span>
                    <span className="text-center text-[11px] text-ink-muted">
                      {row.metric}
                    </span>
                    <span className="text-right font-medium text-espresso">
                      {row.right}
                    </span>
                  </div>
                ))}
              </div>
            </div>

            {/* Bottom Action Link */}
            <div className="mt-5 border-t editorial-rule pt-4">
              <Link
                href={localizePath(locale, card.href)}
                className="inline-flex items-center gap-1.5 text-xs font-semibold text-coffee-brown transition-colors hover:text-espresso"
              >
                <span>{card.cta}</span>
                <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
              </Link>
            </div>
          </article>
        );
      })}
    </div>
  );
}
