import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { BookOpen } from "lucide-react";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { EmptyState } from "@/components/ui/EmptyState";
import { Breadcrumb } from "@/components/layout/Breadcrumb";

interface PageProps {
  params: Promise<{ locale: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isValidLocale(locale)) return {};
  const dict = getDictionary(locale);

  return {
    title: dict.learn.title,
    description: dict.learn.subtitle,
    alternates: {
      languages: {
        id: localizePath("id", "/learn"),
        en: localizePath("en", "/learn"),
      },
    },
  };
}

export default async function LearnPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.learn },
        ]}
      />

      <div className="mb-5">
        <Badge variant="terracotta">{dict.common.phaseBadge}</Badge>
      </div>

      <SectionHeading
        as="h1"
        eyebrow={dict.learn.eyebrow}
        title={dict.learn.title}
        subtitle={dict.learn.subtitle}
        bordered
      />

      <section className="mt-10" aria-labelledby="learn-categories-heading">
        <h2
          id="learn-categories-heading"
          className="font-display text-2xl font-medium text-espresso"
        >
          {dict.learn.categoriesHeading}
        </h2>

        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {dict.learn.categories.map((category, index) => (
            <article
              key={category.title}
              className="editorial-card rounded-sm p-6"
            >
              <span className="text-xs font-semibold tracking-[0.14em] text-terracotta">
                0{index + 1}
              </span>
              <h3 className="mt-2 font-display text-lg font-medium text-espresso">
                {category.title}
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                {category.description}
              </p>
            </article>
          ))}
        </div>
      </section>

      <div className="mt-10">
        <EmptyState
          icon={<BookOpen className="h-5 w-5" aria-hidden="true" />}
          title={dict.common.upcomingNoticeTitle}
          description={dict.common.upcomingNoticeBody}
        />
      </div>
    </Container>
  );
}
