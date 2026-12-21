import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { isValidLocale, locales } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Header } from "@/components/layout/Header";
import { SharedFooter } from "@/components/layout/SharedFooter";
import { LocaleLangSync } from "@/components/layout/LocaleLangSync";

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

interface LocaleLayoutProps {
  children: ReactNode;
  params: Promise<{ locale: string }>;
}

export default async function LocaleLayout({
  children,
  params,
}: LocaleLayoutProps) {
  const { locale } = await params;

  if (!isValidLocale(locale)) {
    notFound();
  }

  const dict = getDictionary(locale);

  return (
    <>
      <LocaleLangSync locale={locale} />
      <a href="#main-content" className="skip-link">
        {dict.a11y.skipToContent}
      </a>
      <Header locale={locale} dict={dict} />
      <main id="main-content" className="flex-1">
        {children}
      </main>
      <SharedFooter locale={locale} dict={dict} />
    </>
  );
}
