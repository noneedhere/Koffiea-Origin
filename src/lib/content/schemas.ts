import { z } from "zod";

const isoDateRegex = /^\d{4}-\d{2}-\d{2}$/;
const slugRegex = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;

export const localizedTextSchema = z.object({
  id: z.string().min(1),
  en: z.string().min(1),
});

export const verificationStatusSchema = z.enum([
  "VERIFIED",
  "NEEDS_REVIEW",
  "NOT_FOUND",
]);

export const referenceCategorySchema = z.enum([
  "botany",
  "government",
  "history_culture",
  "health",
  "assets_maps",
]);

export const coffeeSpeciesSchema = z.enum([
  "arabica",
  "robusta",
  "liberica",
  "excelsa",
]);

export const articleCategorySchema = z.enum([
  "fundamentals",
  "seed-to-cup",
  "health",
  "types-brewing",
  "history-culture",
  "glossary-insights",
]);

export const sourceReferenceSchema = z.object({
  id: z.string().min(2),
  title: z.string().min(3),
  organization: z.string().min(2),
  publicationYear: z.number().int().min(1800).max(2030).nullable(),
  url: z.string().url(),
  doi: z.string().min(3).optional(),
  category: referenceCategorySchema,
  sourceType: z.string().min(2),
  accessedAt: z.string().regex(isoDateRegex, "Expected YYYY-MM-DD"),
  license: z.string().min(2),
  licenseUrl: z.string().url().optional(),
  reuseRestrictions: localizedTextSchema,
  limitations: localizedTextSchema.nullable().optional(),
  verificationStatus: verificationStatusSchema,
});

export const imageAssetSchema = z.object({
  id: z.string().min(2),
  src: z.string().startsWith("/").nullable(),
  alt: localizedTextSchema,
  caption: localizedTextSchema.nullable().optional(),
  subjectType: z.enum(["documentary", "illustrative", "botanical", "map"]),
  creator: z.string().min(1),
  sourceName: z.string().min(1),
  sourceUrl: z.string().url().optional(),
  license: z.string().min(1),
  licenseUrl: z.string().url().optional(),
  attributionText: z.string().min(1),
  modificationNotes: z.string().optional(),
  accessedAt: z.string().regex(isoDateRegex, "Expected YYYY-MM-DD"),
  clearanceStatus: z.enum([
    "CLEARED",
    "NEEDS_LICENSE_REVIEW",
    "PENDING_CURATION",
  ]),
  isIndonesianOriginDocumentary: z.boolean(),
});

// Indonesia geographic bounding box check: lon [94.5..141.5], lat [-11.5..6.5]
export const indonesiaLongitudeSchema = z.number().min(94.5).max(141.5);
export const indonesiaLatitudeSchema = z.number().min(-11.5).max(6.5);

export const regionSchema = z.object({
  id: z.string().regex(slugRegex),
  name: localizedTextSchema,
  description: localizedTextSchema,
  geoBoundsHint: z.object({
    center: z.tuple([indonesiaLongitudeSchema, indonesiaLatitudeSchema]),
    zoom: z.number().min(4).max(12),
  }),
});

export const geographicalIndicationSchema = z.object({
  officialName: z.string().min(3),
  registrationNumber: z.string().min(3),
  registrationDate: z.string().regex(isoDateRegex, "Expected YYYY-MM-DD"),
  status: z.literal("REGISTERED"),
  notes: localizedTextSchema.optional(),
});

export const coffeeOriginSchema = z
  .object({
    id: z.string().min(3),
    slug: z.string().regex(slugRegex),
    name: localizedTextSchema,
    alternativeNames: z.array(z.string().min(1)),
    regionId: z.string().regex(slugRegex),
    province: localizedTextSchema,
    regencies: z.array(z.string().min(1)).min(1),
    coordinates: z.object({
      lon: indonesiaLongitudeSchema,
      lat: indonesiaLatitudeSchema,
      precisionNote: localizedTextSchema,
    }),
    species: z.array(coffeeSpeciesSchema).min(1),
    cultivars: z.array(z.string().min(1)).nullable(),
    altitudeMeters: z
      .object({
        min: z.number().int().min(0).max(3500),
        max: z.number().int().min(0).max(3500),
        note: localizedTextSchema.optional(),
      })
      .refine((v) => v.max >= v.min, {
        message: "altitudeMeters.max must be >= altitudeMeters.min",
      })
      .nullable(),
    processingMethods: z.array(z.string().min(1)).min(1),
    summary: localizedTextSchema,
    geography: localizedTextSchema,
    historyAndCulture: localizedTextSchema,
    sensoryProfile: z.object({
      description: localizedTextSchema,
      disclaimer: localizedTextSchema,
    }),
    cultivationAndProcessing: localizedTextSchema,
    geographicalIndication: geographicalIndicationSchema.nullable(),
    coverAssetId: z.string().min(2).nullable(),
    tags: z.array(z.string().min(1)).min(1),
    sourceIds: z.array(z.string().min(2)).min(1),
    relatedOriginSlugs: z.array(z.string().regex(slugRegex)),
    featured: z.boolean(),
    updatedAt: z.string().regex(isoDateRegex, "Expected YYYY-MM-DD"),
  });

export const faqItemSchema = z.object({
  id: z.string().regex(slugRegex),
  category: z.enum(["platform", "origins", "sources", "contribution"]),
  question: localizedTextSchema,
  answer: localizedTextSchema,
});

export const articleFrontmatterSchema = z.object({
  id: z.string().min(2),
  slug: z.string().regex(slugRegex),
  locale: z.enum(["id", "en"]),
  title: z.string().min(5),
  excerpt: z.string().min(20),
  category: articleCategorySchema,
  tags: z.array(z.string().min(1)).min(1),
  coverAssetId: z.string().min(2).nullable(),
  sourceIds: z.array(z.string().min(2)).min(1),
  relatedOriginSlugs: z.array(z.string().regex(slugRegex)),
  featured: z.boolean(),
  publishedAt: z.string().regex(isoDateRegex, "Expected YYYY-MM-DD"),
  updatedAt: z.string().regex(isoDateRegex, "Expected YYYY-MM-DD"),
  reviewedAt: z.string().regex(isoDateRegex, "Expected YYYY-MM-DD").nullable().optional(),
});

export const regionsFileSchema = z.array(regionSchema).min(1);
export const referencesFileSchema = z.array(sourceReferenceSchema).min(1);
export const assetsFileSchema = z.array(imageAssetSchema);
export const originsFileSchema = z.array(coffeeOriginSchema).min(1);
export const faqFileSchema = z.array(faqItemSchema).min(1);
