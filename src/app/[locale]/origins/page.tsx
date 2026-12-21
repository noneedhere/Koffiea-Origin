import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MapPin } from "lucide-react";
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
    title: dict.origins.title,
    description: dict.origins.subtitle,
    alternates: {
      languages: {
        id: localizePath("id", "/origins"),
        en: localizePath("en", "/origins"),
      },
    },
  };
}

export default async function OriginsPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <Container className="py-12 sm:py-16">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.origins },
        ]}
      />

      <div className="mb-5">
        <Badge variant="terracotta">{dict.common.phaseBadge}</Badge>
      </div>

      <SectionHeading
        as="h1"
        eyebrow={dict.origins.eyebrow}
        title={dict.origins.title}
        subtitle={dict.origins.subtitle}
        bordered
      />

      <section className="mt-10">
        <EmptyState
          icon={<MapPin className="h-5 w-5" aria-hidden="true" />}
          title={dict.origins.atlasTitle}
          description={dict.origins.atlasDescription}
          className="py-14"
        />
      </section>
    </Container>
  );
}
