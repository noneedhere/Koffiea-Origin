import { ExternalLink, Mail, MessageSquarePlus } from "lucide-react";
import { siteConfig } from "@/config/site";
import { ButtonLink } from "@/components/ui/Button";

interface FeedbackCTAProps {
  heading: string;
  description: string;
  note: string;
  feedbackCtaLabel: string;
  correctionCtaLabel: string;
}

export function FeedbackCTA({
  heading,
  description,
  note,
  feedbackCtaLabel,
  correctionCtaLabel,
}: FeedbackCTAProps) {
  return (
    <section
      id="feedback"
      aria-labelledby="feedback-heading"
      className="scroll-mt-24 rounded-sm border border-deep-coffee/20 border-l-4 border-l-terracotta bg-soft-white p-6 sm:p-8"
    >
      <div className="flex items-center gap-2 text-xs font-semibold tracking-[0.14em] uppercase text-terracotta">
        <MessageSquarePlus className="h-4 w-4" aria-hidden="true" />
        <span>Feedback &amp; Corrections</span>
      </div>
      <h2
        id="feedback-heading"
        className="mt-2.5 font-display text-2xl font-medium text-espresso"
      >
        {heading}
      </h2>
      <p className="mt-3 text-sm leading-relaxed text-ink-secondary sm:text-base">
        {description}
      </p>

      <div className="mt-6 flex flex-wrap items-center gap-3">
        {siteConfig.feedback.externalFormUrl ? (
          <ButtonLink
            href={siteConfig.feedback.externalFormUrl}
            variant="primary"
            size="md"
            external
          >
            {feedbackCtaLabel}
            <ExternalLink className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        ) : (
          <ButtonLink
            href={siteConfig.feedback.mailtoFeedback}
            variant="primary"
            size="md"
          >
            <Mail className="h-4 w-4" aria-hidden="true" />
            {feedbackCtaLabel}
          </ButtonLink>
        )}

        <ButtonLink
          href={siteConfig.feedback.mailtoCorrection}
          variant="secondary"
          size="md"
        >
          {correctionCtaLabel}
        </ButtonLink>
      </div>

      <p className="mt-5 border-t editorial-rule pt-4 text-xs leading-relaxed text-ink-muted">
        {note}
      </p>
    </section>
  );
}
