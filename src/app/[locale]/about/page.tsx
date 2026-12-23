import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, ExternalLink, GraduationCap, Mail, ShieldCheck } from "lucide-react";
import { siteConfig, getLocalizedValue } from "@/config/site";
import { isValidLocale, localizePath } from "@/lib/i18n/config";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { getAssetById, getFAQs } from "@/lib/content/data";
import { Container } from "@/components/ui/Container";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Breadcrumb } from "@/components/layout/Breadcrumb";
import { FAQAccordion } from "@/components/ui/FAQAccordion";
import { FeedbackCTA } from "@/components/sections/FeedbackCTA";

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
  const a = dict.about;
  const faqs = getFAQs();
  const developerAsset = getAssetById("ASSET-ABOUT-DEVELOPER");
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
    <Container size="narrow" className="py-10 sm:py-14">
      <Breadcrumb
        ariaLabel={dict.a11y.breadcrumb}
        items={[
          { label: dict.nav.home, href: localizePath(locale, "/") },
          { label: dict.nav.about },
        ]}
      />

      <SectionHeading
        as="h1"
        eyebrow={a.eyebrow}
        title={a.title}
        subtitle={a.subtitle}
        bordered
      />

      {/* Compact In-Page Section Jump Links */}
      <nav
        aria-label={a.quickNavLabel}
        className="mt-5 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-ink-muted"
      >
        <span className="font-semibold uppercase tracking-wider text-coffee-brown">
          {a.quickNavLabel}
        </span>
        <a
          href="#behind-the-project"
          className="underline decoration-deep-coffee/30 underline-offset-4 transition-colors hover:text-espresso"
        >
          {a.developerHeading}
        </a>
        <a
          href="#editorial-principles"
          className="underline decoration-deep-coffee/30 underline-offset-4 transition-colors hover:text-espresso"
        >
          {a.principlesHeading}
        </a>
        <a
          href="#faq"
          className="underline decoration-deep-coffee/30 underline-offset-4 transition-colors hover:text-espresso"
        >
          FAQ
        </a>
        <a
          href="#feedback"
          className="underline decoration-deep-coffee/30 underline-offset-4 transition-colors hover:text-espresso"
        >
          {a.feedbackHeading}
        </a>
        <a
          href="#contact"
          className="underline decoration-deep-coffee/30 underline-offset-4 transition-colors hover:text-espresso"
        >
          {a.contactHeading}
        </a>
      </nav>

      <div className="mt-12 space-y-14">
        {/* 1. About the Project */}
        <section aria-labelledby="about-project-heading">
          <h2
            id="about-project-heading"
            className="font-display text-2xl font-medium text-espresso sm:text-3xl"
          >
            {a.projectHeading}
          </h2>
          <div className="mt-4 space-y-4 text-base leading-[1.8] text-ink-secondary">
            <p>{a.projectBody1}</p>
            <p>{a.projectBody2}</p>
          </div>
        </section>

        {/* 2. Mission & Vision */}
        <section
          aria-labelledby="mission-heading"
          className="border-t editorial-rule pt-10"
        >
          <h2
            id="mission-heading"
            className="font-display text-2xl font-medium text-espresso sm:text-3xl"
          >
            {a.missionHeading}
          </h2>
          <ol className="mt-6 grid gap-5 sm:grid-cols-3">
            {a.missionItems.map((item, index) => (
              <li
                key={item.title}
                className="editorial-card rounded-sm p-5 sm:p-6"
              >
                <span className="font-mono text-xs font-semibold text-terracotta">
                  0{index + 1}
                </span>
                <h3 className="mt-2.5 font-display text-lg font-medium leading-snug text-espresso">
                  {item.title}
                </h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </li>
            ))}
          </ol>
        </section>

        {/* 3. Behind the Project (Developer Profile) */}
        <section
          id="behind-the-project"
          aria-labelledby="developer-heading"
          className="scroll-mt-24 border-t editorial-rule pt-10"
        >
          <h2
            id="developer-heading"
            className="font-display text-2xl font-medium text-espresso sm:text-3xl"
          >
            {a.developerHeading}
          </h2>

          <div className="editorial-card mt-6 rounded-sm p-6 sm:p-8">
            <div className="flex flex-col gap-6 sm:flex-row sm:items-start">
              {developerAsset?.src ? (
                <div className="w-32 shrink-0 overflow-hidden rounded-sm border border-deep-coffee/20 bg-bg-subtle sm:w-40">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={developerAsset.src}
                    alt={developerAsset.alt[locale]}
                    width={640}
                    height={853}
                    loading="lazy"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                </div>
              ) : null}

              <div className="min-w-0 flex-1">
                <p className="font-display text-2xl font-medium text-espresso">
                  {siteConfig.developer.name}
                </p>
                <p className="mt-1 text-xs font-semibold tracking-wider uppercase text-terracotta">
                  {devRole}
                </p>
                <p className="mt-2 inline-flex items-center gap-1.5 text-xs text-ink-muted">
                  <GraduationCap
                    className="h-3.5 w-3.5 text-coffee-brown"
                    aria-hidden="true"
                  />
                  <span>
                    {a.educationLabel}: {siteConfig.developer.education}
                  </span>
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
            </div>
          </div>
        </section>

        {/* 4. Editorial Principles */}
        <section
          id="editorial-principles"
          aria-labelledby="principles-heading"
          className="scroll-mt-24 border-t editorial-rule pt-10"
        >
          <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-muted-olive">
            <ShieldCheck className="h-4 w-4" aria-hidden="true" />
            <span>Editorial Standards</span>
          </div>
          <h2
            id="principles-heading"
            className="mt-2 font-display text-2xl font-medium text-espresso sm:text-3xl"
          >
            {a.principlesHeading}
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
            {a.principlesIntro}
          </p>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            {a.principlesItems.map((item) => (
              <article
                key={item.title}
                className="editorial-card rounded-sm p-5"
              >
                <h3 className="font-display text-base font-medium text-espresso sm:text-lg">
                  {item.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">
                  {item.body}
                </p>
              </article>
            ))}
          </div>

          <div className="mt-6">
            <ButtonLink
              href={localizePath(locale, "/references")}
              variant="secondary"
              size="md"
            >
              {a.principlesCta}
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </ButtonLink>
          </div>
        </section>

        {/* 5. FAQ Accordion (#faq) */}
        <section
          id="faq"
          aria-labelledby="faq-heading"
          className="scroll-mt-24 border-t editorial-rule pt-10"
        >
          <h2
            id="faq-heading"
            className="font-display text-2xl font-medium text-espresso sm:text-3xl"
          >
            {a.faqHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            {a.faqSubtitle}
          </p>

          <div className="mt-6">
            <FAQAccordion
              items={faqs}
              locale={locale}
              categoryLabels={a.faqCategoryLabels}
            />
          </div>
        </section>

        {/* 6. Community Feedback (#feedback) */}
        <FeedbackCTA
          heading={a.feedbackHeading}
          description={a.feedbackDescription}
          note={a.feedbackNote}
          feedbackCtaLabel={a.feedbackCta}
          correctionCtaLabel={a.correctionCta}
        />

        {/* 7. Contact / Collaboration (#contact) */}
        <section
          id="contact"
          aria-labelledby="contact-heading"
          className="scroll-mt-24 border-t editorial-rule pt-10"
        >
          <h2
            id="contact-heading"
            className="font-display text-2xl font-medium text-espresso"
          >
            {a.contactHeading}
          </h2>
          <p className="mt-2.5 text-sm leading-relaxed text-ink-muted sm:text-base">
            {a.contactDescription}
          </p>

          <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm">
            <a
              href={`mailto:${siteConfig.developer.links.email}`}
              className="inline-flex items-center gap-2 font-medium text-coffee-brown underline decoration-coffee-brown/40 underline-offset-4 transition-colors hover:text-espresso"
            >
              <Mail className="h-4 w-4 text-terracotta" aria-hidden="true" />
              {siteConfig.developer.links.email}
            </a>
            <a
              href={siteConfig.developer.links.github}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-coffee-brown underline decoration-coffee-brown/40 underline-offset-4 transition-colors hover:text-espresso"
            >
              GitHub
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
            <a
              href={siteConfig.developer.links.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-medium text-coffee-brown underline decoration-coffee-brown/40 underline-offset-4 transition-colors hover:text-espresso"
            >
              LinkedIn
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </section>
      </div>
    </Container>
  );
}
