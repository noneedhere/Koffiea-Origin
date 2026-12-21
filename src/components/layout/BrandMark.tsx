import { siteConfig } from "@/config/site";

interface BrandMarkProps {
  inverted?: boolean;
  showSubtitle?: boolean;
  subtitle?: string;
}

export function BrandMark({
  inverted = false,
  showSubtitle = false,
  subtitle,
}: BrandMarkProps) {
  const primaryText = inverted ? "text-parchment" : "text-espresso";
  const secondaryText = inverted ? "text-warm-sand/80" : "text-ink-muted";
  const accentColor = inverted ? "text-warm-sand" : "text-terracotta";

  return (
    <span className="inline-flex items-center gap-3">
      {/* Minimalist Cartographic Compass + Coffee Bean Emblem */}
      <svg
        width="34"
        height="34"
        viewBox="0 0 36 36"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        aria-hidden="true"
        className={`shrink-0 ${accentColor}`}
      >
        <circle
          cx="18"
          cy="18"
          r="15.5"
          stroke="currentColor"
          strokeWidth="1.25"
        />
        <path
          d="M18 2.5V6M18 30V33.5M2.5 18H6M30 18H33.5"
          stroke="currentColor"
          strokeWidth="1.25"
          strokeLinecap="round"
        />
        <ellipse
          cx="18"
          cy="18"
          rx="6.25"
          ry="8.75"
          transform="rotate(-24 18 18)"
          stroke="currentColor"
          strokeWidth="1.4"
        />
        <path
          d="M14.7 10.6C16.9 14.5 19.1 21.5 21.3 25.4"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
        />
      </svg>

      <span className="flex flex-col leading-none">
        <span
          className={`font-display text-lg font-semibold tracking-tight sm:text-[1.2rem] ${primaryText}`}
        >
          {siteConfig.brandName}
        </span>
        {showSubtitle && subtitle ? (
          <span
            className={`mt-1 text-[0.68rem] tracking-[0.12em] uppercase ${secondaryText}`}
          >
            {subtitle}
          </span>
        ) : null}
      </span>
    </span>
  );
}
