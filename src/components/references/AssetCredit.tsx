import type { Locale } from "@/lib/i18n/config";
import type { ImageAsset } from "@/types";

interface AssetCreditProps {
  asset: ImageAsset;
  locale: Locale;
  compact?: boolean;
  className?: string;
}

export function AssetCredit({
  asset,
  locale,
  compact = false,
  className = "",
}: AssetCreditProps) {
  const caption = asset.caption?.[locale];

  return (
    <figcaption
      className={`text-xs leading-relaxed text-ink-muted ${className}`.trim()}
    >
      {!compact && caption ? (
        <span className="mr-1.5 text-ink-secondary">{caption}</span>
      ) : null}
      <span>
        {locale === "id" ? "Kredit:" : "Credit:"}{" "}
        {asset.sourceUrl ? (
          <a
            href={asset.sourceUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-deep-coffee/30 underline-offset-2 transition-colors hover:text-espresso"
          >
            {asset.creator}
          </a>
        ) : (
          asset.creator
        )}{" "}
        ({asset.sourceName},{" "}
        {asset.licenseUrl ? (
          <a
            href={asset.licenseUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="underline decoration-deep-coffee/30 underline-offset-2 transition-colors hover:text-espresso"
          >
            {asset.license}
          </a>
        ) : (
          asset.license
        )}
        )
      </span>
    </figcaption>
  );
}
