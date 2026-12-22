import Link from "next/link";
import { ExternalLink } from "lucide-react";
import { localizePath, type Locale } from "@/lib/i18n/config";
import type { SourceReference } from "@/types";

interface SourceCitationProps {
  source: SourceReference;
  locale: Locale;
  anchorId?: string;
}

export function SourceCitation({
  source,
  locale,
  anchorId,
}: SourceCitationProps) {
  return (
    <li
      id={anchorId}
      className="editorial-card scroll-mt-24 rounded-sm p-4 sm:p-5"
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        <div className="min-w-0 flex-1">
          <div className="flex flex-wrap items-center gap-2">
            <Link
              href={localizePath(locale, `/references#${source.id}`)}
              className="rounded-sm bg-bg-subtle px-2 py-0.5 font-mono text-[0.7rem] font-semibold text-coffee-brown transition-colors hover:bg-warm-sand/60 hover:text-espresso"
            >
              {source.id}
            </Link>
            <span className="text-xs text-ink-muted">{source.sourceType}</span>
            {source.publicationYear ? (
              <span className="text-xs text-ink-muted">
                · {source.publicationYear}
              </span>
            ) : null}
          </div>

          <p className="mt-2 font-medium text-espresso">{source.title}</p>
          <p className="mt-1 text-xs text-ink-muted">{source.organization}</p>
        </div>

        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-sm border border-deep-coffee/20 bg-bg-page px-3 py-1.5 text-xs font-medium text-coffee-brown transition-colors hover:border-deep-coffee/45 hover:text-espresso"
        >
          <span>{locale === "id" ? "Sumber Asli" : "Original Source"}</span>
          <ExternalLink className="h-3 w-3" aria-hidden="true" />
        </a>
      </div>

      <p className="mt-2.5 text-xs leading-relaxed text-ink-muted">
        {source.reuseRestrictions[locale]}
      </p>
    </li>
  );
}
