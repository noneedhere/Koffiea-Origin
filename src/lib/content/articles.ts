import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";
import type { Locale } from "@/lib/i18n/config";
import type { ArticleHeading, ArticleRecord, ArticleSummary } from "@/types";
import { articleFrontmatterSchema } from "./schemas";

const ARTICLES_ROOT = path.join(process.cwd(), "src", "content", "articles");

export function slugifyHeading(text: string): string {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/[\u0300-\u036f]/g, "")
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .replace(/-+/g, "-");
}

export function estimateReadingTimeMinutes(markdown: string): number {
  const plainText = markdown
    .replace(/```[\s\S]*?```/g, " ")
    .replace(/<[^>]+>/g, " ")
    .replace(/[#*_`~>\[\]()]/g, " ")
    .replace(/\s+/g, " ")
    .trim();

  if (!plainText) return 1;
  const wordCount = plainText.split(" ").length;
  return Math.max(1, Math.ceil(wordCount / 200));
}

export function extractArticleHeadings(markdown: string): ArticleHeading[] {
  const headings: ArticleHeading[] = [];
  const usedIds = new Map<string, number>();

  for (const line of markdown.split(/\r?\n/)) {
    const match = /^(#{2,3})\s+(.+?)\s*$/.exec(line);
    if (!match) continue;

    const level = match[1]!.length as 2 | 3;
    const text = match[2]!.replace(/[*_`]/g, "").trim();
    const baseId = slugifyHeading(text);
    const count = usedIds.get(baseId) ?? 0;
    usedIds.set(baseId, count + 1);

    headings.push({
      id: count === 0 ? baseId : `${baseId}-${count + 1}`,
      text,
      level,
    });
  }

  return headings;
}

function getLocaleArticlesDir(locale: Locale): string {
  return path.join(ARTICLES_ROOT, locale);
}

function parseArticleFile(filePath: string, expectedLocale: Locale): ArticleRecord {
  const raw = fs.readFileSync(filePath, "utf8");
  const { data, content } = matter(raw);
  const parsed = articleFrontmatterSchema.parse(data);

  if (parsed.locale !== expectedLocale) {
    throw new Error(
      `Article locale mismatch in ${filePath}: expected "${expectedLocale}", got "${parsed.locale}".`
    );
  }

  return {
    ...parsed,
    content: content.trim(),
    readingTimeMinutes: estimateReadingTimeMinutes(content),
    headings: extractArticleHeadings(content),
  };
}

export function getArticlesByLocale(locale: Locale): ArticleSummary[] {
  const dir = getLocaleArticlesDir(locale);
  if (!fs.existsSync(dir)) return [];

  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  return files
    .map((file) => {
      const record = parseArticleFile(path.join(dir, file), locale);
      const { content: _content, headings: _headings, ...summary } = record;
      void _content;
      void _headings;
      return summary;
    })
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt));
}

export function getFeaturedArticles(locale: Locale, limit = 3): ArticleSummary[] {
  return getArticlesByLocale(locale)
    .filter((article) => article.featured)
    .slice(0, limit);
}

export function getArticleBySlug(
  locale: Locale,
  slug: string
): ArticleRecord | undefined {
  const dir = getLocaleArticlesDir(locale);
  if (!fs.existsSync(dir)) return undefined;

  for (const ext of [".mdx", ".md"]) {
    const candidate = path.join(dir, `${slug}${ext}`);
    if (fs.existsSync(candidate)) {
      return parseArticleFile(candidate, locale);
    }
  }

  // Fallback scan by frontmatter slug if filename differs
  const files = fs
    .readdirSync(dir)
    .filter((file) => file.endsWith(".mdx") || file.endsWith(".md"));

  for (const file of files) {
    const record = parseArticleFile(path.join(dir, file), locale);
    if (record.slug === slug) {
      return record;
    }
  }

  return undefined;
}

export function getAllArticleSlugs(locale: Locale): string[] {
  return getArticlesByLocale(locale).map((article) => article.slug);
}

export function getRelatedArticles(
  locale: Locale,
  currentSlug: string,
  limit = 3
): ArticleSummary[] {
  const all = getArticlesByLocale(locale);
  const current = all.find((item) => item.slug === currentSlug);
  if (!current) return [];

  return all
    .filter((item) => item.slug !== currentSlug)
    .sort((a, b) => {
      const aScore =
        (a.category === current.category ? 2 : 0) +
        a.tags.filter((tag) => current.tags.includes(tag)).length;
      const bScore =
        (b.category === current.category ? 2 : 0) +
        b.tags.filter((tag) => current.tags.includes(tag)).length;
      return bScore - aScore;
    })
    .slice(0, limit);
}
