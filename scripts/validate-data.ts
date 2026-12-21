import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import {
  articleFrontmatterSchema,
  assetsFileSchema,
  faqFileSchema,
  originsFileSchema,
  referencesFileSchema,
  regionsFileSchema,
} from "../src/lib/content/schemas";

const ROOT = process.cwd();
const DATA_DIR = path.join(ROOT, "src", "data");
const ARTICLES_DIR = path.join(ROOT, "src", "content", "articles");
const MESSAGES_DIR = path.join(ROOT, "src", "messages");
const PUBLIC_DIR = path.join(ROOT, "public");

const errors: string[] = [];
const warnings: string[] = [];

function readJson(filePath: string): unknown {
  return JSON.parse(fs.readFileSync(filePath, "utf8"));
}

function collectKeyPaths(obj: unknown, prefix = ""): string[] {
  if (typeof obj !== "object" || obj === null || Array.isArray(obj)) {
    return [prefix];
  }
  const keys: string[] = [];
  for (const [key, value] of Object.entries(obj)) {
    const nextPrefix = prefix ? `${prefix}.${key}` : key;
    if (typeof value === "object" && value !== null && !Array.isArray(value)) {
      keys.push(...collectKeyPaths(value, nextPrefix));
    } else {
      keys.push(nextPrefix);
    }
  }
  return keys.sort();
}

function assertUnique(items: string[], label: string) {
  const seen = new Set<string>();
  for (const item of items) {
    if (seen.has(item)) {
      errors.push(`Duplicate ${label}: "${item}"`);
    }
    seen.add(item);
  }
}

function main() {
  console.log("Running Koffiea Origin data integrity validation...\n");

  // 1. Validate core JSON datasets against Zod schemas
  const regions = regionsFileSchema.parse(
    readJson(path.join(DATA_DIR, "regions.json"))
  );
  const references = referencesFileSchema.parse(
    readJson(path.join(DATA_DIR, "references.json"))
  );
  const assets = assetsFileSchema.parse(
    readJson(path.join(DATA_DIR, "assets.json"))
  );
  const origins = originsFileSchema.parse(
    readJson(path.join(DATA_DIR, "origins.json"))
  );
  const faqs = faqFileSchema.parse(readJson(path.join(DATA_DIR, "faq.json")));

  // 2. Uniqueness checks
  assertUnique(regions.map((r) => r.id), "region id");
  assertUnique(references.map((r) => r.id), "reference id");
  assertUnique(assets.map((a) => a.id), "asset id");
  assertUnique(origins.map((o) => o.id), "origin id");
  assertUnique(origins.map((o) => o.slug), "origin slug");
  assertUnique(faqs.map((f) => f.id), "faq id");

  const regionIds = new Set(regions.map((r) => r.id));
  const referenceIds = new Set(references.map((r) => r.id));
  const assetMap = new Map(assets.map((a) => [a.id, a]));
  const originSlugs = new Set(origins.map((o) => o.slug));

  // 3. Cross-reference validation for origins
  for (const origin of origins) {
    if (!regionIds.has(origin.regionId)) {
      errors.push(
        `Origin "${origin.slug}" references unknown regionId "${origin.regionId}".`
      );
    }

    for (const sourceId of origin.sourceIds) {
      if (!referenceIds.has(sourceId)) {
        errors.push(
          `Origin "${origin.slug}" references unknown sourceId "${sourceId}".`
        );
      }
    }

    for (const relatedSlug of origin.relatedOriginSlugs) {
      if (relatedSlug === origin.slug) {
        errors.push(`Origin "${origin.slug}" lists itself in relatedOriginSlugs.`);
      } else if (!originSlugs.has(relatedSlug)) {
        errors.push(
          `Origin "${origin.slug}" references unknown relatedOriginSlug "${relatedSlug}".`
        );
      }
    }

    if (origin.coverAssetId) {
      const asset = assetMap.get(origin.coverAssetId);
      if (!asset) {
        errors.push(
          `Origin "${origin.slug}" references unknown coverAssetId "${origin.coverAssetId}".`
        );
      } else if (asset.clearanceStatus !== "CLEARED") {
        warnings.push(
          `Origin "${origin.slug}" uses coverAssetId "${origin.coverAssetId}" with status ${asset.clearanceStatus}.`
        );
      }
    }
  }

  // 4. Verify registered asset files exist on disk when src is set
  for (const asset of assets) {
    if (asset.src) {
      const diskPath = path.join(PUBLIC_DIR, asset.src.replace(/^\/+/, ""));
      if (!fs.existsSync(diskPath)) {
        errors.push(
          `Asset "${asset.id}" points to missing public file "${asset.src}".`
        );
      }
    }
  }

  // 5. Validate Indonesia GeoJSON basemap
  const geoPath = path.join(PUBLIC_DIR, "maps", "indonesia-provinces.geojson");
  if (!fs.existsSync(geoPath)) {
    errors.push(`Missing GeoJSON basemap at "${geoPath}".`);
  } else {
    const sizeKb = fs.statSync(geoPath).size / 1024;
    if (sizeKb > 300) {
      errors.push(
        `GeoJSON basemap is ${sizeKb.toFixed(1)} KB (exceeds 300 KB web budget).`
      );
    }
    const geo = readJson(geoPath) as {
      type?: string;
      features?: Array<{
        type?: string;
        properties?: { name?: string };
        geometry?: { type?: string; coordinates?: unknown };
      }>;
    };
    if (geo.type !== "FeatureCollection" || !Array.isArray(geo.features)) {
      errors.push("GeoJSON basemap must be a valid FeatureCollection.");
    } else if (geo.features.length < 30) {
      errors.push(
        `GeoJSON basemap has too few province features (${geo.features.length}).`
      );
    }
  }

  // 6. Validate MDX articles (if present)
  let articleCount = 0;
  for (const locale of ["id", "en"] as const) {
    const dir = path.join(ARTICLES_DIR, locale);
    if (!fs.existsSync(dir)) continue;

    const files = fs
      .readdirSync(dir)
      .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

    const slugs = new Set<string>();
    for (const file of files) {
      articleCount++;
      const fullPath = path.join(dir, file);
      const { data } = matter(fs.readFileSync(fullPath, "utf8"));
      const parsed = articleFrontmatterSchema.parse(data);

      if (parsed.locale !== locale) {
        errors.push(
          `Article "${file}" in "${locale}/" declares locale "${parsed.locale}".`
        );
      }
      if (slugs.has(parsed.slug)) {
        errors.push(`Duplicate article slug "${parsed.slug}" in "${locale}/".`);
      }
      slugs.add(parsed.slug);

      for (const sourceId of parsed.sourceIds) {
        if (!referenceIds.has(sourceId)) {
          errors.push(
            `Article "${locale}/${parsed.slug}" references unknown sourceId "${sourceId}".`
          );
        }
      }

      for (const relatedOriginSlug of parsed.relatedOriginSlugs) {
        if (!originSlugs.has(relatedOriginSlug)) {
          errors.push(
            `Article "${locale}/${parsed.slug}" references unknown relatedOriginSlug "${relatedOriginSlug}".`
          );
        }
      }

      if (parsed.coverAssetId && !assetMap.has(parsed.coverAssetId)) {
        errors.push(
          `Article "${locale}/${parsed.slug}" references unknown coverAssetId "${parsed.coverAssetId}".`
        );
      }
    }
  }

  // 7. Validate i18n message key parity between id.json and en.json
  const idKeys = collectKeyPaths(readJson(path.join(MESSAGES_DIR, "id.json")));
  const enKeys = collectKeyPaths(readJson(path.join(MESSAGES_DIR, "en.json")));
  const idSet = new Set(idKeys);
  const enSet = new Set(enKeys);

  for (const key of idKeys) {
    if (!enSet.has(key)) {
      errors.push(`Missing English translation key in en.json: "${key}"`);
    }
  }
  for (const key of enKeys) {
    if (!idSet.has(key)) {
      errors.push(`Missing Indonesian translation key in id.json: "${key}"`);
    }
  }

  // Summary output
  console.log(`Checked datasets:`);
  console.log(`  - Regions:    ${regions.length}`);
  console.log(`  - Origins:    ${origins.length}`);
  console.log(`  - References: ${references.length}`);
  console.log(`  - Assets:     ${assets.length}`);
  console.log(`  - FAQs:       ${faqs.length}`);
  console.log(`  - Articles:   ${articleCount}`);
  console.log(`  - i18n Keys:  ${idKeys.length} (ID) / ${enKeys.length} (EN)`);

  if (warnings.length > 0) {
    console.log(`\nWarnings (${warnings.length}):`);
    for (const warning of warnings) {
      console.warn(`  [WARN] ${warning}`);
    }
  }

  if (errors.length > 0) {
    console.error(`\nValidation FAILED with ${errors.length} error(s):`);
    for (const error of errors) {
      console.error(`  [ERROR] ${error}`);
    }
    process.exit(1);
  }

  console.log("\nAll data integrity checks PASSED.");
}

main();
