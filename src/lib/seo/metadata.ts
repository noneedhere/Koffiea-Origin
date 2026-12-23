import type { Metadata } from "next";
import { siteConfig } from "@/config/site";
import { localizePath, type Locale } from "@/lib/i18n/config";

interface BuildPageMetadataOptions {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "website" | "article";
  imageSrc?: string | null;
  imageAlt?: string;
}

export function buildPageMetadata({
  locale,
  path,
  title,
  description,
  type = "website",
  imageSrc,
  imageAlt,
}: BuildPageMetadataOptions): Metadata {
  const canonicalPath = localizePath(locale, path);
  const idPath = localizePath("id", path);
  const enPath = localizePath("en", path);
  const ogImage = imageSrc || "/images/hero/indonesia-coffee-highland.jpg";

  return {
    title,
    description,
    alternates: {
      canonical: canonicalPath,
      languages: {
        id: idPath,
        en: enPath,
        "x-default": idPath,
      },
    },
    openGraph: {
      type,
      siteName: siteConfig.brandName,
      locale: locale === "id" ? "id_ID" : "en_US",
      url: canonicalPath,
      title,
      description,
      images: [
        {
          url: ogImage,
          alt: imageAlt || title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [ogImage],
    },
  };
}
