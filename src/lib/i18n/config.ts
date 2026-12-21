export const locales = ["id", "en"] as const;

export type Locale = (typeof locales)[number];

export const defaultLocale: Locale = "id";

export const localeLabels: Record<Locale, { short: string; full: string }> = {
  id: { short: "ID", full: "Bahasa Indonesia" },
  en: { short: "EN", full: "English" },
};

export function isValidLocale(value: string): value is Locale {
  return locales.includes(value as Locale);
}

/**
 * Build a trailing-slash-consistent localized path compatible with static export.
 * Supports hashes such as "/about#faq".
 */
export function localizePath(locale: Locale, path = "/"): string {
  const [rawPath = "/", hash] = path.split("#");
  const normalized = rawPath.startsWith("/") ? rawPath : `/${rawPath}`;
  const trimmed =
    normalized === "/" ? "" : normalized.replace(/\/+$/, "");
  const fullPath = `/${locale}${trimmed}/`;
  return hash ? `${fullPath}#${hash}` : fullPath;
}

/**
 * Switch the leading locale segment of a pathname while preserving the current route.
 */
export function switchLocalePath(pathname: string, targetLocale: Locale): string {
  const cleanPath = pathname.startsWith("/") ? pathname : `/${pathname}`;
  const segments = cleanPath.split("/").filter(Boolean);

  if (segments.length > 0 && isValidLocale(segments[0]!)) {
    const rest = segments.slice(1).join("/");
    return rest ? `/${targetLocale}/${rest}/` : `/${targetLocale}/`;
  }

  return `/${targetLocale}/`;
}
