import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getArticlesByLocale } from "@/lib/content/articles";
import { getAssets } from "@/lib/content/data";
import { Container } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { LearnExplorer } from "@/components/articles/LearnExplorer";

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
  const articles = getArticlesByLocale(locale);
  const assets = getAssets();

  return (
    <Container className="py-10 sm:py-14">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.learn },
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow={dict.learn.eyebrow}
        title={dict.learn.title}
        subtitle={dict.learn.subtitle}
        bordered
      />

      <div className="mt-10">
        <LearnExplorer
          articles={articles}
          assets={assets}
          locale={locale}
          dict={dict}
        />
      </div>
    </Container>
  );
}
