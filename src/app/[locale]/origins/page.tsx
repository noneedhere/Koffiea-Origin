import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getAssets, getOrigins, getRegions } from "@/lib/content/data";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { OriginsExplorer } from "@/components/origins/OriginsExplorer";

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
  const origins = getOrigins();
  const regions = getRegions();
  const assets = getAssets();

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.origins },
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow={dict.origins.eyebrow}
        title={dict.origins.title}
        subtitle={dict.origins.subtitle}
        bordered
      />

      <div className="mt-10">
        <OriginsExplorer
          origins={origins}
          regions={regions}
          assets={assets}
          locale={locale}
          dict={dict}
        />
      </div>
    </Container>
  );
}
