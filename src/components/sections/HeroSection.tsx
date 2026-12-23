import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { ImageAsset } from "@/types";
import { Container } from "@/components/ui/Container";
import { AssetCredit } from "@/components/references/AssetCredit";

interface HeroSpecimen {
  eyebrow: string;
  name: string;
  badge: string;
  href: string;
}

interface HeroSectionProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  stats: Array<{ value: string; label: string }>;
  heroAsset?: ImageAsset;
  specimen: HeroSpecimen;
}

export function HeroSection({
  locale,
  eyebrow,
  title,
  subtitle,
  primaryCta,
  secondaryCta,
  stats,
  heroAsset,
  specimen,
}: HeroSectionProps) {
  return (
    <section className="relative overflow-hidden border-b editorial-rule bg-gradient-to-b from-soft-white via-soft-white to-bg-page">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Left Editorial Column */}
          <div className="lg:col-span-6">
            <p className="inline-flex items-center gap-2.5 text-xs font-semibold tracking-[0.16em] uppercase text-coffee-brown">
              <span
                aria-hidden="true"
                className="h-2 w-2 rounded-full bg-terracotta"
              />
              <span>{eyebrow}</span>
            </p>

            <h1 className="mt-5 font-display text-4xl font-medium leading-[1.1] tracking-tight text-espresso sm:text-5xl lg:text-[3.45rem]">
              {title}
            </h1>

            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {subtitle}
            </p>

            {/* Dual Pill-Refined CTAs */}
            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <Link
                href={localizePath(locale, "/origins")}
                className="inline-flex items-center gap-2 rounded-full bg-espresso px-6 py-3 text-sm font-medium text-soft-white shadow-xs transition-colors hover:bg-deep-coffee"
              >
                <span>{primaryCta}</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
              <Link
                href={localizePath(locale, "/learn")}
                className="inline-flex items-center gap-2 rounded-full border border-deep-coffee/25 bg-soft-white px-6 py-3 text-sm font-medium text-espresso transition-colors hover:border-deep-coffee/50 hover:bg-bg-subtle/60"
              >
                {secondaryCta}
              </Link>
            </div>
          </div>

          {/* Right Editorial Specimen Photo Card */}
          <div className="lg:col-span-6">
            {heroAsset?.src ? (
              <figure>
                <div className="relative overflow-hidden rounded-2xl border border-deep-coffee/15 bg-bg-subtle shadow-sm">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroAsset.src}
                    alt={heroAsset.alt[locale]}
                    className="aspect-[4/3] w-full object-cover sm:aspect-[16/12]"
                  />

                  {/* Floating Frosted Specimen Card (Live Atlas Link) */}
                  <Link
                    href={specimen.href}
                    className="group absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-xl border border-soft-white/50 bg-soft-white/92 px-4 py-3.5 shadow-md backdrop-blur-md transition-all hover:bg-soft-white sm:inset-x-5 sm:bottom-5 sm:px-5"
                  >
                    <div className="min-w-0">
                      <p className="text-[10px] font-semibold tracking-[0.14em] uppercase text-ink-muted">
                        {specimen.eyebrow}
                      </p>
                      <p className="mt-0.5 truncate font-display text-base font-medium text-espresso transition-colors group-hover:text-coffee-brown sm:text-lg">
                        {specimen.name}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-muted-olive/15 px-3 py-1 text-[11px] font-semibold text-espresso">
                      {specimen.badge}
                    </span>
                  </Link>
                </div>
                <AssetCredit
                  asset={heroAsset}
                  locale={locale}
                  compact
                  className="mt-2.5 pl-1"
                />
              </figure>
            ) : null}
          </div>
        </div>

        {/* Anchored 4-Column Warm Cream Stats Strip */}
        <dl className="mt-12 grid grid-cols-2 gap-4 rounded-2xl border border-deep-coffee/12 bg-bg-subtle/80 px-6 py-6 sm:mt-14 sm:grid-cols-4 sm:gap-6 sm:px-8">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center sm:text-left">
              <dd className="font-display text-3xl font-medium text-espresso sm:text-4xl">
                {stat.value}
              </dd>
              <dt className="mt-1 text-[11px] font-semibold tracking-[0.12em] uppercase text-ink-muted">
                {stat.label}
              </dt>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
