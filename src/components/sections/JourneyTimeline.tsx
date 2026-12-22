import { ArrowRight } from "lucide-react";
import { ButtonLink } from "@/components/ui/Button";
import { SectionHeading } from "@/components/ui/SectionHeading";

interface JourneyStep {
  number: string;
  title: string;
  description: string;
}

interface JourneyTimelineProps {
  eyebrow: string;
  title: string;
  subtitle: string;
  steps: JourneyStep[];
  ctaLabel: string;
  ctaHref: string;
}

export function JourneyTimeline({
  eyebrow,
  title,
  subtitle,
  steps,
  ctaLabel,
  ctaHref,
}: JourneyTimelineProps) {
  return (
    <div>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading eyebrow={eyebrow} title={title} subtitle={subtitle} />
        <div className="shrink-0">
          <ButtonLink href={ctaHref} variant="secondary" size="md">
            {ctaLabel}
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </ButtonLink>
        </div>
      </div>

      <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {steps.map((step) => (
          <li
            key={step.number}
            className="editorial-card relative rounded-sm p-6"
          >
            <div className="flex items-center gap-3">
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-sm bg-bg-subtle font-mono text-xs font-semibold text-coffee-brown">
                {step.number}
              </span>
              <span
                aria-hidden="true"
                className="h-px flex-1 bg-deep-coffee/15"
              />
            </div>
            <h3 className="mt-4 font-display text-lg font-medium text-espresso">
              {step.title}
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {step.description}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
