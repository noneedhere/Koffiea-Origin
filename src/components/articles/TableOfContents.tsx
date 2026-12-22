import { List } from "lucide-react";
import type { ArticleHeading } from "@/types";

interface TableOfContentsProps {
  headings: ArticleHeading[];
  title: string;
}

export function TableOfContents({ headings, title }: TableOfContentsProps) {
  if (headings.length < 2) return null;

  const listMarkup = (
    <ol className="space-y-2 text-sm">
      {headings.map((heading) => (
        <li
          key={heading.id}
          className={heading.level === 3 ? "pl-4 text-xs" : ""}
        >
          <a
            href={`#${heading.id}`}
            className="block leading-snug text-ink-muted transition-colors hover:text-espresso hover:underline underline-offset-4"
          >
            {heading.text}
          </a>
        </li>
      ))}
    </ol>
  );

  return (
    <>
      {/* Mobile / Tablet Collapsible TOC */}
      <details className="editorial-card mb-8 rounded-sm p-4 lg:hidden">
        <summary className="flex cursor-pointer items-center gap-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-coffee-brown">
          <List className="h-4 w-4 text-terracotta" aria-hidden="true" />
          {title}
        </summary>
        <nav aria-label={title} className="mt-4 border-t editorial-rule pt-3.5">
          {listMarkup}
        </nav>
      </details>

      {/* Desktop Sticky Sidebar TOC */}
      <aside className="hidden lg:block">
        <div className="sticky top-24 rounded-sm border editorial-rule bg-soft-white p-5">
          <p className="mb-4 flex items-center gap-2 font-sans text-xs font-semibold tracking-[0.14em] uppercase text-coffee-brown">
            <List className="h-4 w-4 text-terracotta" aria-hidden="true" />
            {title}
          </p>
          <nav aria-label={title}>{listMarkup}</nav>
        </div>
      </aside>
    </>
  );
}
