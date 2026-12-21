import Link from "next/link";
import { siteConfig, getLocalizedValue } from "@/config/site";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { Dictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { BrandMark } from "./BrandMark";
import { LanguageSwitcher } from "./LanguageSwitcher";

interface SharedFooterProps {
  locale: Locale;
  dict: Dictionary;
}

export function SharedFooter({ locale, dict }: SharedFooterProps) {
  const exploreLinks = [
    { label: dict.nav.home, path: "/" },
    { label: dict.nav.learn, path: "/learn" },
    { label: dict.nav.origins, path: "/origins" },
    { label: dict.nav.references, path: "/references" },
  ];

  const projectLinks = [
    { label: dict.nav.about, path: "/about" },
    { label: dict.footer.faqLink, path: "/about#faq" },
    { label: dict.footer.feedbackLink, path: "/about#feedback" },
    { label: dict.footer.contactLink, path: "/about#contact" },
  ];

  return (
    <footer className="mt-20 border-t border-deep-coffee/20 bg-espresso text-parchment">
      <Container className="py-14 sm:py-16">
        <div className="grid gap-10 md:grid-cols-12">
          {/* Brand & Mission */}
          <div className="md:col-span-5">
            <Link href={localizePath(locale, "/")} className="inline-block">
              <BrandMark
                inverted
                showSubtitle
                subtitle={getLocalizedValue(siteConfig.tagline, locale)}
              />
            </Link>
            <p className="mt-4 max-w-md text-sm leading-relaxed text-warm-sand/85">
              {dict.footer.mission}
            </p>
            <div className="mt-6">
              <LanguageSwitcher
                currentLocale={locale}
                ariaLabel={dict.a11y.languageSwitcher}
                inverted
              />
            </div>
          </div>

          {/* Explore Links */}
          <div className="md:col-span-3">
            <h2 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-warm-sand">
              {dict.footer.exploreHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {exploreLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    href={localizePath(locale, item.path)}
                    className="text-parchment/85 transition-colors hover:text-warm-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Project & Transparency Links */}
          <div className="md:col-span-4">
            <h2 className="font-sans text-xs font-semibold tracking-[0.14em] uppercase text-warm-sand">
              {dict.footer.projectHeading}
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {projectLinks.map((item) => (
                <li key={item.path}>
                  <Link
                    href={localizePath(locale, item.path)}
                    className="text-parchment/85 transition-colors hover:text-warm-sand"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-5 border-t border-warm-sand/15 pt-4 text-xs leading-relaxed text-warm-sand/75">
              {dict.footer.creditsNote}
            </p>
          </div>
        </div>

        {/* Bottom Archival Bar */}
        <div className="mt-12 flex flex-col gap-3 border-t border-warm-sand/15 pt-6 text-xs text-warm-sand/75 sm:flex-row sm:items-center sm:justify-between">
          <p>{dict.footer.copyright}</p>
          <div className="flex flex-wrap items-center gap-4">
            <a
              href={siteConfig.developer.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-parchment"
            >
              GitHub
            </a>
            <a
              href={siteConfig.developer.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="transition-colors hover:text-parchment"
            >
              LinkedIn
            </a>
            <a
              href={`mailto:${siteConfig.developer.links.email}`}
              className="transition-colors hover:text-parchment"
            >
              {siteConfig.developer.links.email}
            </a>
          </div>
        </div>
      </Container>
    </footer>
  );
}
