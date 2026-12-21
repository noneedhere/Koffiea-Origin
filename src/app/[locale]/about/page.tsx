import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, ExternalLink } from "lucide-react";
import { siteConfig, getLocalizedValue } from "@/config/site";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { Container } from "@/components/ui/Container";
import { Badge } from "@/components/ui/Badge";
import { ButtonLink } from "@/components/ui/Button";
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
    title: dict.about.title,
    description: dict.about.subtitle,
    alternates: {
      languages: {
        id: localizePath("id", "/about"),
        en: localizePath("en", "/about"),
      },
    },
  };
}

export default async function AboutPage({ params }: PageProps) {
  const { locale } = await params;
  if (!isValidLocale(locale)) notFound();

  const dict = getDictionary(locale);
  const devBio = getLocalizedValue(siteConfig.developer.bio, locale);
  const devRole = getLocalizedValue(siteConfig.developer.role, locale);

  const devLinks = [
    { label: "GitHub", href: siteConfig.developer.links.github },
    { label: "LinkedIn", href: siteConfig.developer.links.linkedin },
    {
      label: "Instagram (Career)",
      href: siteConfig.developer.links.instagramCareer,
    },
    {
      label: "Instagram (Personal)",
      href: siteConfig.developer.links.instagramPersonal,
    },
  ];

  return (
    <Container size="narrow" className="py-12 sm:py-16">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.about },
        ]}
      />

      <div className="mb-5">
        <Badge variant="terracotta">{dict.common.phaseBadge}</Badge>
      </div>

      <SectionHeading
        as="h1"
        eyebrow={dict.about.eyebrow}
        title={dict.about.title}
        subtitle={dict.about.subtitle}
        bordered
      />

      {/* Behind the Project */}
      <section className="mt-12" aria-labelledby="developer-heading">
        <h2
          id="developer-heading"
          className="font-display text-2xl font-medium text-espresso"
        >
          {dict.about.developerHeading}
        </h2>
        <div className="editorial-card mt-5 rounded-sm p-6 sm:p-8">
          <p className="font-display text-xl font-medium text-espresso">
            {siteConfig.developer.name}
          </p>
          <p className="mt-1 text-xs font-semibold tracking-wider uppercase text-terracotta">
            {devRole}
          </p>
          <div className="mt-4 space-y-3.5 text-sm leading-relaxed text-ink-secondary sm:text-base">
            {devBio.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
          <div className="mt-6 flex flex-wrap gap-2.5 border-t editorial-rule pt-5">
            {devLinks.map((link) => (
              <ButtonLink
                key={link.label}
                href={link.href}
                variant="secondary"
                size="sm"
                external
              >
                {link.label}
                <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
              </ButtonLink>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ Anchor */}
      <section id="faq" className="mt-12 scroll-mt-24" aria-labelledby="faq-heading">
        <h2
          id="faq-heading"
          className="font-display text-2xl font-medium text-espresso"
        >
          {dict.about.faqHeading}
        </h2>
        <div className="editorial-card mt-4 rounded-sm p-6 text-sm leading-relaxed text-ink-muted">
          {dict.about.faqPlaceholder}
        </div>
      </section>

      {/* Community Feedback Anchor */}
      <section
        id="feedback"
        className="mt-12 scroll-mt-24"
        aria-labelledby="feedback-heading"
      >
        <h2
          id="feedback-heading"
          className="font-display text-2xl font-medium text-espresso"
        >
          {dict.about.feedbackHeading}
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
          {dict.about.feedbackDescription}
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <ButtonLink href={siteConfig.feedback.mailtoFeedback} variant="primary" size="md">
            <Mail className="h-4 w-4" aria-hidden="true" />
            {dict.about.feedbackCta}
          </ButtonLink>
          <ButtonLink
            href={siteConfig.feedback.mailtoCorrection}
            variant="secondary"
            size="md"
          >
            {dict.about.correctionCta}
          </ButtonLink>
        </div>
      </section>

      {/* Contact Anchor */}
      <section
        id="contact"
        className="mt-12 scroll-mt-24 border-t editorial-rule pt-8"
        aria-labelledby="contact-heading"
      >
        <h2
          id="contact-heading"
          className="font-display text-xl font-medium text-espresso"
        >
          {dict.about.contactHeading}
        </h2>
        <p className="mt-2 text-sm text-ink-muted">
          Email:{" "}
          <a
            href={`mailto:${siteConfig.developer.links.email}`}
            className="font-medium text-coffee-brown underline underline-offset-4 hover:text-espresso"
          >
            {siteConfig.developer.links.email}
          </a>
        </p>
      </section>
    </Container>
  );
}
