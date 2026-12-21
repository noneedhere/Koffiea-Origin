import type { Locale } from "@/lib/i18n/config";

export type LocalizedText = Record<Locale, string>;

export type VerificationStatus = "VERIFIED" | "NEEDS_REVIEW" | "NOT_FOUND";

export type ReferenceCategory =
  | "botany"
  | "government"
  | "history_culture"
  | "health"
  | "assets_maps";

export type CoffeeSpecies = "arabica" | "robusta" | "liberica" | "excelsa";

export type ArticleCategory =
  | "fundamentals"
  | "seed-to-cup"
  | "health"
  | "types-brewing"
  | "history-culture"
  | "glossary-insights";

export interface SourceReference {
  id: string;
  title: string;
  organization: string;
  publicationYear: number | null;
  url: string;
  doi?: string;
  category: ReferenceCategory;
  sourceType: string;
  accessedAt: string;
  license: string;
  licenseUrl?: string;
  reuseRestrictions: LocalizedText;
  limitations?: LocalizedText | null;
  verificationStatus: VerificationStatus;
}

export interface ImageAsset {
  id: string;
  src: string | null;
  alt: LocalizedText;
  caption?: LocalizedText | null;
  subjectType: "documentary" | "illustrative" | "botanical" | "map";
  creator: string;
  sourceName: string;
  sourceUrl?: string;
  license: string;
  licenseUrl?: string;
  attributionText: string;
  modificationNotes?: string;
  accessedAt: string;
  clearanceStatus: "CLEARED" | "NEEDS_LICENSE_REVIEW" | "PENDING_CURATION";
  isIndonesianOriginDocumentary: boolean;
}

export interface Region {
  id: string;
  name: LocalizedText;
  description: LocalizedText;
  geoBoundsHint: {
    center: [number, number]; // [longitude, latitude]
    zoom: number;
  };
}

export interface GeographicalIndication {
  officialName: string;
  registrationNumber: string;
  registrationDate: string;
  status: "REGISTERED";
  notes?: LocalizedText;
}

export interface CoffeeOrigin {
  id: string;
  slug: string;
  name: LocalizedText;
  alternativeNames: string[];
  regionId: string;
  province: LocalizedText;
  regencies: string[];
  coordinates: {
    lon: number;
    lat: number;
    precisionNote: LocalizedText;
  };
  species: CoffeeSpecies[];
  cultivars: string[] | null;
  altitudeMeters: {
    min: number;
    max: number;
    note?: LocalizedText;
  } | null;
  processingMethods: string[];
  summary: LocalizedText;
  geography: LocalizedText;
  historyAndCulture: LocalizedText;
  sensoryProfile: {
    description: LocalizedText;
    disclaimer: LocalizedText;
  };
  cultivationAndProcessing: LocalizedText;
  geographicalIndication: GeographicalIndication | null;
  coverAssetId: string | null;
  tags: string[];
  sourceIds: string[];
  relatedOriginSlugs: string[];
  featured: boolean;
  updatedAt: string;
}

export interface FAQItem {
  id: string;
  category: "platform" | "origins" | "sources" | "contribution";
  question: LocalizedText;
  answer: LocalizedText;
}

export interface ArticleHeading {
  id: string;
  text: string;
  level: 2 | 3;
}

export interface ArticleFrontmatter {
  id: string;
  slug: string;
  locale: Locale;
  title: string;
  excerpt: string;
  category: ArticleCategory;
  tags: string[];
  coverAssetId: string | null;
  sourceIds: string[];
  relatedOriginSlugs: string[];
  featured: boolean;
  publishedAt: string;
  updatedAt: string;
  reviewedAt?: string | null;
}

export interface ArticleSummary extends ArticleFrontmatter {
  readingTimeMinutes: number;
}

export interface ArticleRecord extends ArticleSummary {
  content: string;
  headings: ArticleHeading[];
}
