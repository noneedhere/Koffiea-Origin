import type { Locale } from "@/lib/i18n/config";

export const siteConfig = {
  brandName: "Koffiea Origin",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://koffiea-origin.pages.dev"
  ).replace(/\/+$/, ""),
  tagline: {
    id: "Ensiklopedia & Atlas Kopi Indonesia",
    en: "Indonesian Coffee Encyclopedia & Atlas",
  },
  description: {
    id: "Platform edukasi publik dan atlas digital dwibahasa yang memperkenalkan pengetahuan umum kopi, kekayaan origin kopi Indonesia, serta wawasan kesehatan berbasis bukti ilmiah.",
    en: "A bilingual public educational platform and digital atlas exploring coffee fundamentals, Indonesia's diverse coffee origins, and evidence-based health insights.",
  },
  hostingPlatform: "Cloudflare Pages",
  developer: {
    name: "Zidane Rosyidi",
    role: {
      id: "Fullstack Web Developer (BNSP Junior Web Developer)",
      en: "Fullstack Web Developer (BNSP-Certified Junior Web Developer)",
    },
    education: "SMK Telkom Malang — Rekayasa Perangkat Lunak",
    bio: {
      id: [
        "Saya Zidane, Fullstack Web Developer bersertifikasi BNSP Junior Web Developer dan lulusan Rekayasa Perangkat Lunak SMK Telkom Malang. Saya membangun aplikasi web end-to-end, dari antarmuka yang responsif hingga REST API dan basis data, dengan fokus pada kode yang rapi, mudah dikembangkan, dan praktis untuk dipakai.",
        "Website ini adalah proyek pribadi saya untuk mengenalkan kopi Indonesia kepada lebih banyak orang, sekaligus menjadi bukti bagaimana saya merancang, membangun, dan merilis produk web dari nol.",
      ],
      en: [
        "I'm Zidane, a BNSP-certified Fullstack Web Developer and Software Engineering graduate from SMK Telkom Malang. I build end-to-end web applications, from responsive interfaces to REST APIs and databases, with a focus on clean, maintainable, and practical code.",
        "This website is a personal project to introduce Indonesian coffee to a wider audience, and a showcase of how I design, build, and ship web products from scratch.",
      ],
    },
    links: {
      github: "https://github.com/noneedhere",
      linkedin: "https://www.linkedin.com/in/zidane-rosyidi-6b438333b/",
      email: "zidanerosyidi@gmail.com",
      instagramCareer: "https://www.instagram.com/zidane_rosyidi",
      instagramPersonal: "https://www.instagram.com/zidanerosyidi/",
    },
  },
  feedback: {
    /**
     * Recommended Rp0 feedback channels:
     * 1. Direct email with structured subject (works immediately for general public without accounts)
     * 2. Optional external free form URL (e.g., Tally.so / Google Forms) when configured
     */
    emailAddress: "zidanerosyidi@gmail.com",
    mailtoFeedback:
      "mailto:zidanerosyidi@gmail.com?subject=%5BKoffiea%20Origin%5D%20Feedback%20%2F%20Saran",
    mailtoCorrection:
      "mailto:zidanerosyidi@gmail.com?subject=%5BKoffiea%20Origin%5D%20Koreksi%20Data%20%2F%20Sumber",
    externalFormUrl: null as string | null,
  },
} as const;

export function getLocalizedValue<T extends Record<Locale, unknown>>(
  map: T,
  locale: Locale
): T[Locale] {
  return map[locale];
}
