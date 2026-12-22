import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getAssets, getReferences } from "@/lib/content/data";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ButtonLink } from "@/components/ui/Button";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { ReferencesDirectory } from "@/components/references/ReferencesDirectory";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.references.title,
    description: dict.references.subtitle,
    alternates: {
      languages: {
        id: localizePath("id", "/references"),
        en: localizePath("en", "/references"),
      },
    },
  };
}

export default async function ReferencesPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const references = getReferences();
  const assets = getAssets();

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.references },
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow={dict.references.eyebrow}
        title={dict.references.title}
        subtitle={dict.references.subtitle}
        bordered
      />

      {/* Research Methodology */}
      <section
        aria-labelledby="methodology-heading"
        className="mt-10 rounded-sm border border-deep-coffee/20 bg-soft-white p-6 sm:p-8"
      >
        <h2
          id="methodology-heading"
          className="font-display text-2xl font-medium text-espresso"
        >
          {dict.references.methodologyHeading}
        </h2>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {dict.references.methodologyIntro}
        </p>
        <ul className="mt-5 grid gap-3.5 sm:grid-cols-2">
          {dict.references.methodologyPoints.map((point, index) => (
            <li
              key={point}
              className="flex gap-3 rounded-sm border editorial-rule bg-bg-page/60 p-4 text-sm leading-relaxed text-ink-secondary"
            >
              <span className="font-mono text-xs font-semibold text-terracotta">
                0{index + 1}
              </span>
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      {/* Searchable, Categorized Reference & Asset Credit Directory */}
      <div className="mt-12">
        <ReferencesDirectory
          references={references}
          assets={assets}
          locale={locale}
          dict={dict}
        />
      </div>

      {/* Update & Corrections Policy */}
      <section
        aria-labelledby="corrections-heading"
        className="mt-14 rounded-sm border border-deep-coffee/20 bg-soft-white p-6 sm:p-8"
      >
        <h2
          id="corrections-heading"
          className="font-display text-xl font-medium text-espresso sm:text-2xl"
        >
          {dict.references.correctionsHeading}
        </h2>
        <p className="mt-2.5 max-w-3xl text-sm leading-relaxed text-ink-muted sm:text-base">
          {dict.references.correctionsBody}
        </p>
        <div className="mt-5">
          <ButtonLink
            href={localizePath(locale, "/about#feedback")}
            variant="secondary"
            size="md"
          >
            {dict.references.correctionsCta}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </section>
    </Container>
  );
}
