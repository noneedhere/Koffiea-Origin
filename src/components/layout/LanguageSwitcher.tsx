"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  locales,
  localeLabels,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n/config";

interface LanguageSwitcherProps {
  currentLocale: Locale;
  ariaLabel: string;
  inverted?: boolean;
  onSelect?: () => void;
}

export function LanguageSwitcher({
  currentLocale,
  ariaLabel,
  inverted = false,
  onSelect,
}: LanguageSwitcherProps) {
  const pathname = usePathname() || `/${currentLocale}/`;

  const containerClasses = inverted
    ? "border-warm-sand/25 bg-deep-coffee/50"
    : "border-deep-coffee/20 bg-soft-white";

  return (
    <div
      role="group"
      aria-label={ariaLabel}
      className={`inline-flex items-center rounded-sm border p-0.5 text-xs font-medium ${containerClasses}`}
    >
      {locales.map((targetLocale) => {
        const isActive = targetLocale === currentLocale;
        const targetHref = switchLocalePath(pathname, targetLocale);

        const activeClasses = inverted
          ? "bg-warm-sand text-espresso"
          : "bg-espresso text-soft-white";
        const idleClasses = inverted
          ? "text-warm-sand/80 hover:text-parchment"
          : "text-ink-muted hover:text-espresso";

        return (
          <Link
            key={targetLocale}
            href={targetHref}
            hrefLang={targetLocale}
            aria-current={isActive ? "true" : undefined}
            title={localeLabels[targetLocale].full}
            onClick={onSelect}
            className={`rounded-[2px] px-2.5 py-1 tracking-wider transition-colors ${
              isActive ? activeClasses : idleClasses
            }`}
          >
            {localeLabels[targetLocale].short}
          </Link>
        );
      })}
    </div>
  );
}
