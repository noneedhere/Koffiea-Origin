import { ArrowRight } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { ImageAsset } from "@/types";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { AssetCredit } from "@/components/references/AssetCredit";

interface HeroSectionProps {
  locale: Locale;
  eyebrow: string;
  title: string;
  subtitle: string;
  primaryCta: string;
  secondaryCta: string;
  stats: Array<{ value: string; label: string }>;
  heroAsset?: ImageAsset;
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
}: HeroSectionProps) {
  return (
    <section className="border-b editorial-rule bg-soft-white">
      <Container className="py-12 sm:py-16 lg:py-20">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Editorial Copy Column */}
          <div className="lg:col-span-6">
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-terracotta">
              {eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.12] text-espresso sm:text-5xl lg:text-[3.25rem]">
              {title}
            </h1>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-ink-secondary sm:text-lg">
              {subtitle}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3.5">
              <ButtonLink
                href={localizePath(locale, "/origins")}
                variant="primary"
                size="lg"
              >
                {primaryCta}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={localizePath(locale, "/learn")}
                variant="secondary"
                size="lg"
              >
                {secondaryCta}
              </ButtonLink>
            </div>

            {/* Live Dataset Facts Strip */}
            <dl className="mt-10 grid grid-cols-3 gap-4 border-t editorial-rule pt-6">
              {stats.map((stat) => (
                <div key={stat.label}>
                  <dt className="text-[11px] leading-snug text-ink-muted">
                    {stat.label}
                  </dt>
                  <dd className="mt-1 font-display text-2xl font-semibold text-espresso sm:text-3xl">
                    {stat.value}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          {/* Framed Indonesian Highland Documentary Photography */}
          <div className="lg:col-span-6">
            {heroAsset?.src ? (
              <figure>
                <div className="overflow-hidden rounded-sm border border-deep-coffee/20 bg-bg-subtle">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={heroAsset.src}
                    alt={heroAsset.alt[locale]}
                    className="aspect-[4/3] w-full object-cover sm:aspect-[16/11]"
                  />
                </div>
                <AssetCredit asset={heroAsset} locale={locale} className="mt-2.5" />
              </figure>
            ) : null}
          </div>
        </div>
      </Container>
    </section>
  );
}
