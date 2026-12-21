import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Compass, ShieldCheck } from "lucide-react";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.nav.home,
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

  const pillars = [
    {
      icon: BookOpen,
      title: dict.home.pillar1Title,
      description: dict.home.pillar1Desc,
      href: localizePath(locale, "/learn"),
      cta: dict.nav.learn,
    },
    {
      icon: Compass,
      title: dict.home.pillar2Title,
      description: dict.home.pillar2Desc,
      href: localizePath(locale, "/origins"),
      cta: dict.nav.origins,
    },
    {
      icon: ShieldCheck,
      title: dict.home.pillar3Title,
      description: dict.home.pillar3Desc,
      href: localizePath(locale, "/references"),
      cta: dict.nav.references,
    },
  ];

  return (
    <div>
      {/* Editorial Hero Shell */}
      <section className="border-b editorial-rule bg-soft-white">
        <Container className="py-16 sm:py-24 lg:py-28">
          <div className="max-w-4xl">
            <Badge variant="terracotta" className="mb-6">
              {dict.common.phaseBadge}
            </Badge>
            <p className="text-xs font-semibold tracking-[0.16em] uppercase text-coffee-brown">
              {dict.home.eyebrow}
            </p>
            <h1 className="mt-4 font-display text-4xl font-medium leading-[1.12] text-espresso sm:text-5xl lg:text-[3.5rem]">
              {dict.home.title}
            </h1>
            <p className="mt-6 max-w-2xl text-base leading-relaxed text-ink-muted sm:text-lg">
              {dict.home.subtitle}
            </p>

            <div className="mt-9 flex flex-wrap items-center gap-3.5">
              <ButtonLink
                href={localizePath(locale, "/origins")}
                variant="primary"
                size="lg"
              >
                {dict.common.exploreOrigins}
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </ButtonLink>
              <ButtonLink
                href={localizePath(locale, "/learn")}
                variant="secondary"
                size="lg"
              >
                {dict.common.startLearning}
              </ButtonLink>
            </div>
          </div>
        </Container>
      </section>

      {/* Three Core Knowledge Pillars */}
      <section className="py-16 sm:py-20">
        <Container>
          <SectionHeading
            eyebrow={dict.common.statusFoundation}
            title={dict.common.plannedSections}
            subtitle={dict.common.upcomingNoticeBody}
            bordered
          />

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {pillars.map((pillar) => {
              const Icon = pillar.icon;
              return (
                <article
                  key={pillar.title}
                  className="editorial-card editorial-card-interactive flex flex-col justify-between rounded-sm p-6 sm:p-7"
                >
                  <div>
                    <div className="mb-5 inline-flex h-10 w-10 items-center justify-center rounded-sm bg-bg-subtle text-coffee-brown">
                      <Icon className="h-5 w-5" aria-hidden="true" />
                    </div>
                    <h3 className="font-display text-xl font-medium text-espresso">
                      {pillar.title}
                    </h3>
                    <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                      {pillar.description}
                    </p>
                  </div>

                  <div className="mt-6 border-t editorial-rule pt-4">
                    <ButtonLink
                      href={pillar.href}
                      variant="ghost"
                      size="sm"
                      className="-ml-3"
                    >
                      {pillar.cta}
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </ButtonLink>
                  </div>
                </article>
              );
            })}
          </div>
        </Container>
      </section>
    </div>
  );
}
