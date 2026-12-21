import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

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

  return (
    <Container size="narrow" className="py-12 sm:py-16">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.references },
        ]}
      />

      <div className="mb-5">
        <Badge variant="terracotta">{dict.common.phaseBadge}</Badge>
      </div>

      <SectionHeading
        as="h1"
        eyebrow={dict.references.eyebrow}
        title={dict.references.title}
        subtitle={dict.references.subtitle}
        bordered
      />

      <section className="mt-10" aria-labelledby="methodology-heading">
        <h2
          id="methodology-heading"
          className="font-display text-2xl font-medium text-espresso"
        >
          {dict.references.methodologyHeading}
        </h2>
        <ul className="mt-4 space-y-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
          {dict.references.methodologyPoints.map((point) => (
            <li
              key={point}
              className="editorial-card flex gap-3 rounded-sm p-4"
            >
              <span
                aria-hidden="true"
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-terracotta"
              />
              <span>{point}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-12" aria-labelledby="ref-groups-heading">
        <h2
          id="ref-groups-heading"
          className="font-display text-2xl font-medium text-espresso"
        >
          {dict.references.groupsHeading}
        </h2>
        <ol className="mt-4 divide-y editorial-rule border-y editorial-rule">
          {dict.references.groups.map((group, index) => (
            <li
              key={group}
              className="flex items-center justify-between py-3.5 text-sm sm:text-base"
            >
              <span className="font-medium text-espresso">
                <span className="mr-3 font-mono text-xs text-terracotta">
                  0{index + 1}
                </span>
                {group}
              </span>
              <Badge variant="outline">{dict.common.statusNextPhase}</Badge>
            </li>
          ))}
        </ol>
      </section>
    </Container>
  );
}
